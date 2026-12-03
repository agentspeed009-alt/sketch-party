create table if not exists public.drawing_rooms (
  id uuid primary key default gen_random_uuid(),
  code text not null unique check (code ~ '^[0-9]{6}$'),
  host_id uuid not null references auth.users(id) on delete cascade,
  status text not null default 'waiting' check (status in ('waiting', 'playing', 'finished')),
  challenge text not null default '' check (char_length(challenge) <= 160),
  difficulty smallint not null default 1 check (difficulty between 1 and 3),
  round_started_at timestamptz,
  round_ends_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists public.drawing_room_players (
  room_id uuid not null references public.drawing_rooms(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  nickname text not null check (nickname ~ '^[A-Za-zА-Яа-яЁё0-9 _-]{2,18}$'),
  xp integer not null default 0 check (xp >= 0),
  coins integer not null default 0 check (coins >= 0),
  joined_at timestamptz not null default now(),
  primary key (room_id, user_id)
);

create table if not exists public.drawing_room_submissions (
  room_id uuid not null references public.drawing_rooms(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  image_data text not null check (
    char_length(image_data) <= 500000
    and image_data ~ '^data:image/png;base64,[A-Za-z0-9+/]+={0,2}$'
  ),
  xp_awarded integer not null check (xp_awarded >= 0),
  coins_awarded integer not null check (coins_awarded >= 0),
  submitted_at timestamptz not null default now(),
  primary key (room_id, user_id)
);

create table if not exists public.drawing_room_join_attempts (
  user_id uuid not null references auth.users(id) on delete cascade,
  attempted_at timestamptz not null default now()
);

create index if not exists drawing_room_join_attempts_recent_idx
  on public.drawing_room_join_attempts (user_id, attempted_at desc);
create index if not exists drawing_room_join_attempts_cleanup_idx
  on public.drawing_room_join_attempts (attempted_at);

alter table public.drawing_rooms enable row level security;
alter table public.drawing_room_players enable row level security;
alter table public.drawing_room_submissions enable row level security;
alter table public.drawing_room_join_attempts enable row level security;

create or replace function public.is_drawing_room_member(p_room_id uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.drawing_room_players as player
    where player.room_id = p_room_id
      and player.user_id = (select auth.uid())
  );
$$;

revoke all on function public.is_drawing_room_member(uuid) from public, anon;
grant execute on function public.is_drawing_room_member(uuid) to authenticated;

drop policy if exists "room members can read their rooms" on public.drawing_rooms;
create policy "room members can read their rooms"
  on public.drawing_rooms for select to authenticated
  using (public.is_drawing_room_member(id));

drop policy if exists "room members can read players" on public.drawing_room_players;
create policy "room members can read players"
  on public.drawing_room_players for select to authenticated
  using (public.is_drawing_room_member(room_id));

drop policy if exists "room members can read submissions" on public.drawing_room_submissions;
create policy "room members can read submissions"
  on public.drawing_room_submissions for select to authenticated
  using (public.is_drawing_room_member(room_id));

revoke all on public.drawing_rooms, public.drawing_room_players, public.drawing_room_submissions,
  public.drawing_room_join_attempts from anon, authenticated;
grant select on public.drawing_rooms, public.drawing_room_players, public.drawing_room_submissions to authenticated;

create or replace function public.create_drawing_room(p_nickname text)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user_id uuid := auth.uid();
  v_room_id uuid;
  v_code text;
begin
  if v_user_id is null then
    raise exception 'Sign in is required';
  end if;
  if p_nickname is null or p_nickname !~ '^[A-Za-zА-Яа-яЁё0-9 _-]{2,18}$' then
    raise exception 'Nickname must be 2-18 letters or numbers';
  end if;
  perform 1 from auth.users where id = v_user_id for update;
  delete from public.drawing_rooms where created_at < now() - interval '24 hours';
  delete from public.drawing_room_join_attempts
  where attempted_at < now() - interval '10 minutes';
  if (
    select count(*)
    from public.drawing_rooms as room
    where room.host_id = v_user_id
      and room.created_at > now() - interval '1 hour'
  ) >= 5 then
    raise exception 'Room creation limit reached; try again later';
  end if;

  loop
    v_code := lpad(floor(random() * 1000000)::integer::text, 6, '0');
    begin
      insert into public.drawing_rooms (code, host_id)
      values (v_code, v_user_id)
      returning id into v_room_id;
      exit;
    exception when unique_violation then
      continue;
    end;
  end loop;

  insert into public.drawing_room_players (room_id, user_id, nickname)
  values (v_room_id, v_user_id, btrim(p_nickname));

  return jsonb_build_object('id', v_room_id, 'code', v_code, 'host_id', v_user_id, 'status', 'waiting');
end;
$$;

create or replace function public.join_drawing_room(p_code text, p_nickname text)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user_id uuid := auth.uid();
  v_room public.drawing_rooms%rowtype;
  v_player_count integer;
begin
  if v_user_id is null then
    raise exception 'Sign in is required';
  end if;
  if p_nickname is null or p_nickname !~ '^[A-Za-zА-Яа-яЁё0-9 _-]{2,18}$' then
    raise exception 'Nickname must be 2-18 letters or numbers';
  end if;
  if p_code is null or p_code !~ '^[0-9]{6}$' then
    raise exception 'Room code must contain six digits';
  end if;
  perform 1 from auth.users where id = v_user_id for update;
  delete from public.drawing_room_join_attempts
  where attempted_at < now() - interval '10 minutes';
  if (
    select count(*)
    from public.drawing_room_join_attempts as attempt
    where attempt.user_id = v_user_id
      and attempt.attempted_at > now() - interval '10 minutes'
  ) >= 10 then
    raise exception 'Too many room-code attempts; try again in 10 minutes';
  end if;
  insert into public.drawing_room_join_attempts (user_id) values (v_user_id);

  select * into v_room
  from public.drawing_rooms
  where code = p_code
  for update;
  if not found or v_room.status <> 'waiting' then
    return jsonb_build_object('error', 'Room not found or no longer accepting players');
  end if;

  select count(*) into v_player_count
  from public.drawing_room_players
  where room_id = v_room.id;
  if v_player_count >= 8 and not exists (
    select 1 from public.drawing_room_players
    where room_id = v_room.id and user_id = v_user_id
  ) then
    return jsonb_build_object('error', 'Room is full');
  end if;

  insert into public.drawing_room_players (room_id, user_id, nickname)
  values (v_room.id, v_user_id, btrim(p_nickname))
  on conflict (room_id, user_id) do update set nickname = excluded.nickname;

  return jsonb_build_object(
    'id', v_room.id,
    'code', v_room.code,
    'host_id', v_room.host_id,
    'status', v_room.status
  );
end;
$$;

create or replace function public.start_drawing_room(p_code text, p_challenge text, p_difficulty smallint)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user_id uuid := auth.uid();
  v_room public.drawing_rooms%rowtype;
  v_player_count integer;
begin
  if v_user_id is null then
    raise exception 'Sign in is required';
  end if;
  select * into v_room from public.drawing_rooms where code = p_code for update;
  if not found or v_room.host_id <> v_user_id or v_room.status <> 'waiting' then
    raise exception 'Only the room host can start a waiting room';
  end if;
  if p_challenge is null or char_length(p_challenge) < 1 or char_length(p_challenge) > 160 then
    raise exception 'Invalid challenge';
  end if;
  if p_difficulty not between 1 and 3 then
    raise exception 'Invalid difficulty';
  end if;
  select count(*) into v_player_count from public.drawing_room_players where room_id = v_room.id;
  if v_player_count < 2 then
    raise exception 'At least two players are required';
  end if;

  update public.drawing_rooms
  set status = 'playing',
      challenge = p_challenge,
      difficulty = p_difficulty,
      round_started_at = now(),
      round_ends_at = now() + interval '60 seconds'
  where id = v_room.id;

  return jsonb_build_object(
    'id', v_room.id,
    'code', v_room.code,
    'host_id', v_room.host_id,
    'status', 'playing',
    'challenge', p_challenge,
    'difficulty', p_difficulty,
    'round_started_at', now(),
    'round_ends_at', now() + interval '60 seconds'
  );
end;
$$;

create or replace function public.submit_drawing_room_art(p_code text, p_image_data text)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user_id uuid := auth.uid();
  v_room public.drawing_rooms%rowtype;
  v_xp integer;
  v_coins integer;
begin
  if v_user_id is null then
    raise exception 'Sign in is required';
  end if;
  if p_image_data is null
    or char_length(p_image_data) > 500000
    or p_image_data !~ '^data:image/png;base64,[A-Za-z0-9+/]+={0,2}$' then
    raise exception 'Invalid or oversized drawing';
  end if;

  select room.* into v_room
  from public.drawing_rooms as room
  join public.drawing_room_players as player on player.room_id = room.id
  where room.code = p_code and player.user_id = v_user_id
  for update of room;
  if not found or v_room.status <> 'playing'
    or now() > v_room.round_ends_at + interval '60 seconds' then
    raise exception 'This room is not accepting drawings';
  end if;

  v_xp := 0;
  v_coins := 0;

  insert into public.drawing_room_submissions (room_id, user_id, image_data, xp_awarded, coins_awarded)
  values (v_room.id, v_user_id, p_image_data, v_xp, v_coins);

  return jsonb_build_object('xp_awarded', v_xp, 'coins_awarded', v_coins);
end;
$$;

create or replace function public.finish_drawing_room(p_code text)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_room public.drawing_rooms%rowtype;
begin
  if auth.uid() is null then
    raise exception 'Sign in is required';
  end if;
  select * into v_room from public.drawing_rooms where code = p_code for update;
  if not found or v_room.host_id <> auth.uid() or v_room.status <> 'playing' then
    raise exception 'Only the host can finish a running room';
  end if;
  if now() < v_room.round_ends_at then
    raise exception 'The round timer has not finished';
  end if;
  update public.drawing_rooms set status = 'finished' where id = v_room.id;
end;
$$;

create or replace function public.leave_drawing_room(p_code text)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user_id uuid := auth.uid();
  v_room public.drawing_rooms%rowtype;
  v_next_host uuid;
begin
  if v_user_id is null then
    raise exception 'Sign in is required';
  end if;
  select * into v_room from public.drawing_rooms where code = p_code for update;
  if not found then return; end if;

  delete from public.drawing_room_players
  where room_id = v_room.id and user_id = v_user_id;
  delete from public.drawing_room_submissions
  where room_id = v_room.id and user_id = v_user_id;

  if v_room.host_id = v_user_id then
    select user_id into v_next_host
    from public.drawing_room_players
    where room_id = v_room.id
    order by joined_at
    limit 1;
    if v_next_host is null then
      delete from public.drawing_rooms where id = v_room.id;
    else
      update public.drawing_rooms set host_id = v_next_host where id = v_room.id;
    end if;
  end if;
end;
$$;

revoke all on function public.create_drawing_room(text) from public, anon;
revoke all on function public.join_drawing_room(text, text) from public, anon;
revoke all on function public.start_drawing_room(text, text, smallint) from public, anon;
revoke all on function public.submit_drawing_room_art(text, text) from public, anon;
revoke all on function public.finish_drawing_room(text) from public, anon;
revoke all on function public.leave_drawing_room(text) from public, anon;
grant execute on function public.create_drawing_room(text) to authenticated;
grant execute on function public.join_drawing_room(text, text) to authenticated;
grant execute on function public.start_drawing_room(text, text, smallint) to authenticated;
grant execute on function public.submit_drawing_room_art(text, text) to authenticated;
grant execute on function public.finish_drawing_room(text) to authenticated;
grant execute on function public.leave_drawing_room(text) to authenticated;

do $$
begin
  if not exists (
    select 1 from pg_publication_tables
    where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'drawing_rooms'
  ) then
    alter publication supabase_realtime add table public.drawing_rooms;
  end if;
  if not exists (
    select 1 from pg_publication_tables
    where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'drawing_room_players'
  ) then
    alter publication supabase_realtime add table public.drawing_room_players;
  end if;
  if not exists (
    select 1 from pg_publication_tables
    where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'drawing_room_submissions'
  ) then
    alter publication supabase_realtime add table public.drawing_room_submissions;
  end if;
end;
$$;
