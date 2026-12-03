const canvas = document.getElementById("drawingCanvas");
const ctx = canvas.getContext("2d");
const undoBtn = document.getElementById("undoBtn");
const redoBtn = document.getElementById("redoBtn");
const clearBtn = document.getElementById("clearBtn");
const downloadBtn = document.getElementById("downloadBtn");
const openBtn = document.getElementById("openBtn");
const imageInput = document.getElementById("imageInput");
const titleInput = document.getElementById("documentTitle");
const savedIndicator = document.querySelector(".saved-dot");
const sizeSlider = document.getElementById("sizeSlider");
const sizeOutput = document.getElementById("sizeOutput");
const opacitySlider = document.getElementById("opacitySlider");
const opacityOutput = document.getElementById("opacityOutput");
const customColor = document.getElementById("customColor");
const newRoundBtn = document.getElementById("newRoundBtn");
const finishRoundBtn = document.getElementById("finishRoundBtn");
const timerDisplay = document.getElementById("timerDisplay");
const timerCard = document.getElementById("timerCard");
const promptEmoji = document.getElementById("promptEmoji");
const promptTitle = document.getElementById("promptTitle");
const promptHint = document.getElementById("promptHint");
const difficultySelect = document.getElementById("difficultySelect");
const referenceBtn = document.getElementById("referenceBtn");
const referenceOverlay = document.getElementById("referenceOverlay");
const closeReferenceBtn = document.getElementById("closeReferenceBtn");
const referenceImage = document.getElementById("referenceImage");
const referenceTitle = document.getElementById("referenceTitle");
const referenceCredit = document.getElementById("referenceCredit");
const referenceSource = document.getElementById("referenceSource");
const referenceLicense = document.getElementById("referenceLicense");
const referenceLevel = document.getElementById("referenceLevel");
const bonusGoalsList = document.getElementById("bonusGoalsList");
const bonusGoalsHeading = document.getElementById("bonusGoalsHeading");
const roundOverlay = document.getElementById("roundOverlay");
const reviewTitle = document.getElementById("reviewTitle");
const reviewPrompt = document.getElementById("reviewPrompt");
const reviewHint = document.getElementById("reviewHint");
const claimScoreBtn = document.getElementById("claimScoreBtn");
const shopBtn = document.getElementById("shopBtn");
const shopOverlay = document.getElementById("shopOverlay");
const shopGrid = document.getElementById("shopGrid");
const shopCoins = document.getElementById("shopCoins");
const headerCoins = document.getElementById("headerCoins");
const coinDisplay = document.getElementById("coinDisplay");
const closeShopBtn = document.getElementById("closeShopBtn");
const colorGrid = document.getElementById("colorGrid");
const stampToolBtn = document.getElementById("stampToolBtn");
const drawingCursor = document.getElementById("drawingCursor");
const cursorRing = drawingCursor.querySelector(".drawing-cursor-ring");
const cursorTool = drawingCursor.querySelector(".drawing-cursor-tool");
const cursorIcon = drawingCursor.querySelector(".drawing-cursor-icon");
const cursorLabel = drawingCursor.querySelector(".drawing-cursor-label");
const openOnlineBtn = document.getElementById("openOnlineBtn");
const supportBtn = document.getElementById("supportBtn");
const donationOverlay = document.getElementById("donationOverlay");
const closeDonationBtn = document.getElementById("closeDonationBtn");
const donationAmount = document.getElementById("donationAmount");
const donationStatus = document.getElementById("donationStatus");
const donationSetupHint = document.getElementById("donationSetupHint");
const donationSubmitBtn = document.getElementById("donationSubmitBtn");
const galleryBtn = document.getElementById("galleryBtn");
const galleryOverlay = document.getElementById("galleryOverlay");
const closeGalleryBtn = document.getElementById("closeGalleryBtn");
const galleryStatus = document.getElementById("galleryStatus");
const galleryGrid = document.getElementById("galleryGrid");
const galleryEmpty = document.getElementById("galleryEmpty");
const saveGalleryBtn = document.getElementById("saveGalleryBtn");
const onlineOverlay = document.getElementById("onlineOverlay");
const closeOnlineBtn = document.getElementById("closeOnlineBtn");
const onlineNickname = document.getElementById("onlineNickname");
const roomCodeInput = document.getElementById("roomCodeInput");
const onlineRoomActions = document.getElementById("onlineRoomActions");
const onlineStatus = document.getElementById("onlineStatus");
const globalPlayerCountWidget = document.querySelector(".global-player-count");
const onlineLobby = document.getElementById("onlineLobby");
const activeRoomCode = document.getElementById("activeRoomCode");
const onlineRoomHint = document.getElementById("onlineRoomHint");
const onlinePlayerCount = document.getElementById("onlinePlayerCount");
const onlinePlayerList = document.getElementById("onlinePlayerList");
const onlineGallery = document.getElementById("onlineGallery");
const createRoomBtn = document.getElementById("createRoomBtn");
const joinRoomBtn = document.getElementById("joinRoomBtn");
const startRoomBtn = document.getElementById("startRoomBtn");
const leaveRoomBtn = document.getElementById("leaveRoomBtn");
const globalPlayerCount = document.getElementById("globalPlayerCount");

const CHALLENGES = [
  { emoji: "🚀", title: "Нарисуй космического кота", hint: "Добавь шлем, звёзды и что-нибудь неожиданное", difficulty: 3, judgeLabel: "a hand-drawn picture of a cat wearing a space helmet among stars" },
  { emoji: "🏝️", title: "Придумай остров мечты", hint: "Что прячется среди пальм и волн?", difficulty: 2, judgeLabel: "a hand-drawn tropical island with palm trees and ocean waves" },
  { emoji: "🤖", title: "Создай робота-помощника", hint: "Покажи его суперспособность", difficulty: 2, judgeLabel: "a hand-drawn friendly helper robot" },
  { emoji: "🐉", title: "Нарисуй доброго дракона", hint: "Придумай ему необычное хобби", difficulty: 2, judgeLabel: "a hand-drawn friendly dragon doing a fun hobby" },
  { emoji: "🍰", title: "Изобрази торт из будущего", hint: "Сделай его таким, какого ещё не видел никто", difficulty: 1, judgeLabel: "a hand-drawn futuristic decorated cake" },
  { emoji: "🏰", title: "Построй дом на облаке", hint: "Добавь лестницу, флаг или тайную комнату", difficulty: 2, judgeLabel: "a hand-drawn house on a cloud with a ladder or flag" },
  { emoji: "🐙", title: "Нарисуй осьминога-музыканта", hint: "Сколько инструментов он сможет держать?", difficulty: 2, judgeLabel: "a hand-drawn octopus playing musical instruments" },
  { emoji: "🌙", title: "Придумай сонную луну", hint: "Кто или что помогает ей уснуть?", difficulty: 1, judgeLabel: "a hand-drawn sleepy crescent moon in a night sky" },
  { emoji: "🛸", title: "Нарисуй транспорт для марсиан", hint: "Покажи, как он летает или ездит", difficulty: 2, judgeLabel: "a hand-drawn alien spaceship or vehicle for Mars" },
  { emoji: "🦕", title: "Изобрази динозавра в городе", hint: "Чем он занят среди небоскрёбов?", difficulty: 3, judgeLabel: "a hand-drawn dinosaur among city skyscrapers" },
  { emoji: "🌱", title: "Создай волшебное растение", hint: "Нарисуй его цветы, плоды или секрет", difficulty: 2, judgeLabel: "a hand-drawn magical plant with unusual flowers or fruit" },
  { emoji: "🎸", title: "Нарисуй концерт мечты", hint: "Кто выступает и какая там атмосфера?", difficulty: 3, judgeLabel: "a hand-drawn live music concert with performers and an audience" },
  { emoji: "🧁", title: "Укрась самое смешное печенье", hint: "Добавь ему лицо и яркий характер", difficulty: 1, judgeLabel: "a hand-drawn funny decorated cookie with a face" },
  { emoji: "🐳", title: "Придумай летающего кита", hint: "Кто путешествует у него на спине?", difficulty: 2, judgeLabel: "a hand-drawn whale flying through the sky with a rider" },
  { emoji: "🧙", title: "Нарисуй волшебника-новичка", hint: "Как выглядит его первая магия?", difficulty: 2, judgeLabel: "a hand-drawn beginner wizard casting a first spell" },
  { emoji: "🌋", title: "Покажи безопасный вулкан", hint: "Что необычного извергается из кратера?", difficulty: 3, judgeLabel: "a hand-drawn safe volcano erupting unusual harmless things" },
  { emoji: "🐸", title: "Создай лягушку-супергероя", hint: "Придумай костюм и знак героя", difficulty: 2, judgeLabel: "a hand-drawn frog superhero wearing a costume" },
  { emoji: "🚂", title: "Нарисуй поезд сквозь джунгли", hint: "Куда он везёт своих пассажиров?", difficulty: 3, judgeLabel: "a hand-drawn train traveling through a jungle" },
  { emoji: "🪼", title: "Придумай подводный город", hint: "Какие морские жители там живут?", difficulty: 3, judgeLabel: "a hand-drawn underwater city with sea creatures" },
  { emoji: "🍕", title: "Создай пиццу-монстрика", hint: "Пусть она будет немного страшной и очень смешной", difficulty: 1, judgeLabel: "a hand-drawn funny pizza monster" },
  { emoji: "🐻", title: "Устрой пикник лесным зверятам", hint: "Нарисуй угощение и место для друзей", difficulty: 1, judgeLabel: "a hand-drawn woodland animal picnic with food" },
  { emoji: "🏄", title: "Нарисуй пляжное приключение", hint: "Добавь волны, доску или солнечный зонт", difficulty: 1, judgeLabel: "a hand-drawn beach scene with surfing and waves" },
  { emoji: "🧚", title: "Создай сад крошечных фей", hint: "Покажи их домики и необычные цветы", difficulty: 2, judgeLabel: "a hand-drawn garden of tiny fairies and tiny houses" },
  { emoji: "👻", title: "Придумай дружелюбное привидение", hint: "Пусть оно помогает кому-нибудь в старом замке", difficulty: 2, judgeLabel: "a hand-drawn friendly ghost helping someone in a castle" },
  { emoji: "🏕️", title: "Нарисуй уютный лагерь", hint: "Добавь палатку, костёр и звёздное небо", difficulty: 1, judgeLabel: "a hand-drawn cozy campsite with a tent and stars" },
  { emoji: "🦜", title: "Открой лавку чудесного изобретателя", hint: "Какие необычные вещи стоят на полках?", difficulty: 2, judgeLabel: "a hand-drawn whimsical inventor workshop filled with inventions" },
  { emoji: "🎭", title: "Поставь спектакль на Луне", hint: "Придумай сцену, костюмы и зрителей", difficulty: 3, judgeLabel: "a hand-drawn theater performance on the moon with costumes" },
  { emoji: "🛶", title: "Прокатись по реке в джунглях", hint: "Кто плывёт в лодке и что видно вокруг?", difficulty: 2, judgeLabel: "a hand-drawn canoe journey on a jungle river" },
  { emoji: "🏙️", title: "Спроектируй город будущего", hint: "Добавь необычный транспорт и зелёные крыши", difficulty: 3, judgeLabel: "a hand-drawn futuristic city with unusual transport and green rooftops" },
  { emoji: "🎈", title: "Подари воздушному шару дом", hint: "Нарисуй его путешествие над горами", difficulty: 1, judgeLabel: "a hand-drawn house carried by a hot air balloon over mountains" }
];

const DRAWING_LEVELS = [
  {
    id: 1,
    name: "Начинающий",
    requiredXp: 0,
    reference: {
      title: "Кот из простых форм",
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/Cat_Murka_silhouette.svg/250px-Cat_Murka_silhouette.svg.png",
      source: "https://commons.wikimedia.org/wiki/File:Cat_Murka_silhouette.svg",
      license: "https://creativecommons.org/licenses/by-sa/3.0/",
      licenseName: "CC BY-SA 3.0",
      credit: "AVRS — «Cat Murka silhouette», лицензия CC BY-SA 3.0."
    }
  },
  {
    id: 2,
    name: "Уверенный",
    requiredXp: 100,
    reference: {
      title: "Кошачья мордочка шаг за шагом",
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/Howtodraw-cartoon-cat-face_nevit_080.svg/250px-Howtodraw-cartoon-cat-face_nevit_080.svg.png",
      source: "https://commons.wikimedia.org/wiki/File:Howtodraw-cartoon-cat-face_nevit_080.svg",
      license: "https://creativecommons.org/licenses/by-sa/3.0/",
      licenseName: "CC BY-SA 3.0",
      credit: "Nevit Dilmen — «Howtodraw-cartoon-cat-face», лицензия CC BY-SA 3.0."
    }
  },
  {
    id: 3,
    name: "Мастер",
    requiredXp: 300,
    reference: {
      title: "Строение кошки — подсказка для сложной позы",
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/37/Cat_skeleton.svg/250px-Cat_skeleton.svg.png",
      source: "https://commons.wikimedia.org/wiki/File:Cat_skeleton.svg",
      license: "https://creativecommons.org/licenses/by-sa/4.0/",
      licenseName: "CC BY-SA 4.0",
      credit: "Munket143 — «Cat skeleton», лицензия CC BY-SA 4.0."
    }
  }
];

const BONUS_GOALS = [
  { icon: "🎨", text: "Добавь 3 цвета" },
  { icon: "✨", text: "Нарисуй детали" },
  { icon: "🌈", text: "Добавь фон" },
  { icon: "😄", text: "Придумай смешинку" },
  { icon: "💖", text: "Добавь доброе сердце" },
  { icon: "⭐", text: "Поставь звёздочку" },
  { icon: "🌀", text: "Добавь узор" },
  { icon: "🎁", text: "Спрячь секрет" }
];

const STORAGE_KEY = "sketch-app-document-v1";
const GALLERY_DATABASE = "sketch-party-gallery-v1";
let galleryDatabasePromise = null;
const MAX_HISTORY = 30;
const ROUND_SECONDS = 60;
const GAME_STORAGE_KEY = "sketch-party-progress-v1";
const ART_MASTERY_PROMPTS = [
  { quality: "basic", label: "a simple hand-drawn picture with basic shapes, a few colors, and very few details" },
  { quality: "good", label: "a neat hand-drawn illustration with clear shapes, several colors, visible details, and a balanced layout" },
  { quality: "excellent", label: "a highly crafted hand-drawn illustration with intricate details, harmonious colors, careful linework, shading, and balanced composition" }
];
const BASE_PALETTE = [
  { color: "#202124", name: "Чёрный" },
  { color: "#ef4444", name: "Красный" },
  { color: "#f97316", name: "Оранжевый" },
  { color: "#facc15", name: "Жёлтый" },
  { color: "#22c55e", name: "Зелёный" },
  { color: "#14b8a6", name: "Бирюзовый" },
  { color: "#3b82f6", name: "Синий" },
  { color: "#8b5cf6", name: "Фиолетовый" },
  { color: "#ec4899", name: "Розовый" }
];
const SHOP_ITEMS = [
  { id: "palette-candy", category: "palette", name: "Сладкая палитра", description: "Конфетные оттенки для ярких рисунков.", price: 45, icon: "🍬", colors: ["#5b315f", "#ff6b9d", "#ff9f68", "#ffd166", "#a8e06c", "#54c6be", "#7b9cff", "#be8cff", "#ff84d1"] },
  { id: "palette-ocean", category: "palette", name: "Океанская палитра", description: "Глубокие морские и солнечные цвета.", price: 60, icon: "🌊", colors: ["#102a43", "#ef476f", "#f78c6b", "#ffd166", "#55a630", "#2ec4b6", "#168aad", "#4361ee", "#b5179e"] },
  { id: "palette-galaxy", category: "palette", name: "Галактическая палитра", description: "Космические неоны и звёздная пыль.", price: 85, icon: "🌌", colors: ["#1d1b3a", "#ff4d6d", "#ff7b00", "#ffe66d", "#80ed99", "#00f5d4", "#00bbf9", "#9b5de5", "#f15bb5"] },
  { id: "palette-forest", category: "palette", name: "Лесная палитра", description: "Мягкие оттенки листьев, земли и ягод.", price: 70, icon: "🌿", colors: ["#263628", "#b23a48", "#d27d2d", "#e9c46a", "#588157", "#6a994e", "#386641", "#6c5b7b", "#bc6c8c"] },
  { id: "brush-neon", category: "brush", name: "Неоновая кисть", description: "Добавляет мягкое свечение к мазкам.", price: 100, icon: "💫" },
  { id: "brush-marker", category: "brush", name: "Мягкий маркер", description: "Полупрозрачные мазки для слоёв цвета.", price: 65, icon: "🖍️" },
  { id: "brush-rainbow", category: "brush", name: "Радужный след", description: "Каждый мазок переливается семью цветами.", price: 90, currency: "premium", icon: "🌈", badge: "ПРЕМИУМ" },
  { id: "brush-stardust", category: "brush", name: "Звёздная пыль", description: "Золотое сияние для волшебных контуров.", price: 75, currency: "premium", icon: "✨", badge: "ПРЕМИУМ" },
  { id: "brush-frost", category: "brush", name: "Ледяной неон", description: "Холодное голубое свечение вокруг линии.", price: 75, currency: "premium", icon: "❄️", badge: "ПРЕМИУМ" },
  { id: "skin-aurora", category: "skin", name: "Скин «Аврора»", description: "Мятно-фиолетовый перелив на всех инструментах.", price: 70, icon: "🌈", badge: "ПЕРЕЛИВАЕТСЯ" },
  { id: "skin-prism", category: "skin", name: "Скин «Призма»", description: "Радужный блик скользит по панели инструментов.", price: 100, icon: "💎", badge: "ПЕРЕЛИВАЕТСЯ" },
  { id: "skin-sunset", category: "skin", name: "Скин «Закат»", description: "Золотисто-розовое мерцание для творческого настроя.", price: 85, icon: "🌅", badge: "ПЕРЕЛИВАЕТСЯ" },
  { id: "skin-cosmic-cat", category: "skin", name: "Скин «Космокот»", description: "Звёздный градиент, искры и маленький космический кот.", price: 120, icon: "🐱", badge: "НОВИНКА" },
  { id: "skin-sakura", category: "skin", name: "Скин «Сакура»", description: "Розовый шёлк, лепестки и нежное сияние на инструментах.", price: 110, currency: "premium", icon: "🌸", badge: "ЭКСКЛЮЗИВ" },
  { id: "skin-ice-dragon", category: "skin", name: "Скин «Ледяной дракон»", description: "Сине-бирюзовый лёд и морозный блеск курсора.", price: 130, currency: "premium", icon: "🐉", badge: "ЭКСКЛЮЗИВ" },
  { id: "skin-solar-flare", category: "skin", name: "Скин «Солнечная вспышка»", description: "Золотое сияние, будто инструмент заряжен солнцем.", price: 120, currency: "premium", icon: "☀️", badge: "ЭКСКЛЮЗИВ" },
  { id: "skin-deep-ocean", category: "skin", name: "Скин «Глубокий океан»", description: "Морской градиент с бирюзовыми бликами.", price: 100, currency: "premium", icon: "🪼", badge: "ЭКСКЛЮЗИВ" },
  { id: "skin-candy-pop", category: "skin", name: "Скин «Кэнди-поп»", description: "Конфетные оттенки и яркий глянцевый перелив.", price: 95, currency: "premium", icon: "🍭", badge: "ЭКСКЛЮЗИВ" },
  { id: "stamp-sparkle", category: "stamp", name: "Искры", description: "Добавляй блеск и маленькие звёздочки.", price: 25, icon: "✨", stamp: "✨", badge: "БЕСТСЕЛЛЕР" },
  { id: "stamp-heart", category: "stamp", name: "Сердечки", description: "Для самых добрых и милых рисунков.", price: 30, icon: "💖", stamp: "💖" },
  { id: "stamp-paw", category: "stamp", name: "Лапки", description: "Оставляй пушистые следы где угодно.", price: 35, icon: "🐾", stamp: "🐾" },
  { id: "stamp-flower", category: "stamp", name: "Цветы", description: "Расцвети уголки своей картины.", price: 40, icon: "🌼", stamp: "🌼" },
  { id: "stamp-crown", category: "stamp", name: "Корона", description: "Королевский штамп для главных героев.", price: 45, icon: "👑", stamp: "👑" },
  { id: "scene-sunset", category: "scene", name: "Закатная мастерская", description: "Тёплый коралловый свет и вечерняя сетка.", price: 45, icon: "🌇", badge: "НОВИНКА" },
  { id: "scene-ocean", category: "scene", name: "Морская мастерская", description: "Бирюзовая сцена с мягкими волнами.", price: 55, icon: "🌊" },
  { id: "scene-galaxy", category: "scene", name: "Космическая мастерская", description: "Звёздная ночь вокруг твоего холста.", price: 75, icon: "🌌" },
  { id: "frame-mint", category: "frame", name: "Мятная рамка", description: "Свежая бирюзовая окантовка холста.", price: 40, icon: "🫧" },
  { id: "frame-rose", category: "frame", name: "Розовая рамка", description: "Тёплое сияние вокруг твоей работы.", price: 40, icon: "🌸" },
  { id: "frame-night", category: "frame", name: "Ночная рамка", description: "Фиолетовая рамка с космическим сиянием.", price: 75, icon: "🌙" }
];
let drawing = false;
let tool = "brush";
let color = "#202124";
let size = Number(sizeSlider.value);
let opacity = Number(opacitySlider.value) / 100;
let undoStack = [];
let redoStack = [];
let lastPoint = null;
let restoreSequence = 0;
let resizeTimer;
let toastTimer;
let currentChallenge = CHALLENGES[0];
let currentBonusGoals = [];
let lastChallengeIndex = -1;
let roundDeadline = 0;
let reviewSecondsLeft = 0;
let roundTimer = null;
let roundActive = false;
let roundHasDrawing = false;
let roundEvaluationScore = null;
let roundQuality = null;
let roundPenaltyApplied = false;
let aiClassifierPromise = null;
const AI_SCORE_THRESHOLD = 20;
let selectedDifficulty = 1;
let gameProgress = { score: 0, xp: 0, streak: 0, coins: 0, premiumCoins: 0, ownedItems: [], equippedPalette: "basic", equippedBrush: "classic", equippedFrame: "plain", equippedStamp: "none", equippedScene: "default", equippedToolSkin: "default" };
let shopCategory = "all";
let supabaseClient = null;
let onlineUserId = null;
let onlineRoom = null;
let onlineChannel = null;
let globalPresenceChannel = null;
let onlineTimer = null;
let onlineRoundEndsAt = 0;
let onlineRoundSubmitted = false;
let onlineStatusNote = "";
let onlineBusy = false;
let onlinePlayers = [];
let onlineSubmissions = [];

function showMessage(message) {
  let toast = document.getElementById("appToast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "appToast";
    toast.setAttribute("role", "status");
    Object.assign(toast.style, {
      position: "fixed",
      left: "50%",
      bottom: "20px",
      zIndex: "20",
      maxWidth: "calc(100vw - 32px)",
      padding: "10px 16px",
      color: "white",
      background: "#292a2e",
      borderRadius: "9px",
      font: "13px Segoe UI, sans-serif",
      transform: "translateX(-50%)"
    });
    document.body.append(toast);
  }
  toast.textContent = message;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.remove(), 2800);
}

function getPublicConfig() {
  return window.SKETCH_CONFIG && typeof window.SKETCH_CONFIG === "object"
    ? window.SKETCH_CONFIG
    : {};
}

function getPaypalMeProfileUrl(value) {
  try {
    const url = new URL(value);
    const username = url.pathname.replace(/^\/|\/$/g, "");
    if (url.protocol !== "https:" || url.hostname !== "paypal.me" ||
        !/^[A-Za-z0-9._-]{3,30}$/.test(username) || url.search || url.hash) return null;
    return { url, username };
  } catch {
    return null;
  }
}

function openDonationDialog() {
  donationOverlay.hidden = false;
  if (getPaypalMeProfileUrl(getPublicConfig().paypalDonateUrl)) {
    donationSetupHint.textContent = "Ссылка PayPal.Me настроена. Выбери сумму и проверь её перед оплатой на сайте PayPal.";
    donationStatus.textContent = "Минимум $1.00, максимум $1,000.00 за один платёж.";
  } else {
    donationSetupHint.textContent = "Сначала добавь свою ссылку PayPal.Me в config.js — пример показан ниже.";
    donationStatus.textContent = "Ссылка для оплаты ещё не добавлена.";
  }
  donationAmount.focus();
}

function closeDonationDialog() {
  donationOverlay.hidden = true;
  supportBtn.focus();
}

function continueToPaypalDonation() {
  const amount = Number(donationAmount.value);
  if (!Number.isFinite(amount) || amount < 1 || amount > 1000) {
    donationStatus.textContent = "Укажи сумму от $1.00 до $1,000.00 USD.";
    donationAmount.focus();
    return;
  }
  const profile = getPaypalMeProfileUrl(getPublicConfig().paypalDonateUrl);
  if (!profile) {
    donationStatus.textContent = "Чтобы принимать выбранную сумму, добавь в config.js свою базовую ссылку вида https://paypal.me/имя. Обычная ссылка пожертвования может не поддерживать сумму.";
    return;
  }

  const cents = Math.round(amount * 100);
  const formattedAmount = (cents / 100).toFixed(2);
  const paymentUrl = new URL(`/${profile.username}/${formattedAmount}USD`, "https://paypal.me");
  const link = document.createElement("a");
  link.href = paymentUrl.toString();
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.click();
  donationStatus.textContent = `Открываем PayPal для платежа $${formattedAmount} USD.`;
}

function loadSupabaseLibrary() {
  if (window.supabase && typeof window.supabase.createClient === "function") return Promise.resolve();
  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2";
    script.async = true;
    script.onload = () => {
      if (window.supabase && typeof window.supabase.createClient === "function") resolve();
      else reject(new Error("Библиотека Supabase не загрузилась."));
    };
    script.onerror = () => reject(new Error("Не удалось загрузить библиотеку Supabase. Проверьте интернет."));
    document.head.append(script);
  });
}

async function ensureOnlineReady({ silent = false } = {}) {
  if (supabaseClient && onlineUserId) {
    if (!silent) {
      onlineStatus.textContent = "Подключено. Создайте комнату или введите код друга.";
      createRoomBtn.disabled = false;
      joinRoomBtn.disabled = false;
    }
    return true;
  }
  const config = getPublicConfig();
  if (typeof config.supabaseUrl !== "string" || !config.supabaseUrl.trim() ||
      typeof config.supabaseAnonKey !== "string" || !config.supabaseAnonKey.trim()) {
    if (!silent) {
      onlineStatus.textContent = "Онлайн ещё не настроен: добавьте URL проекта и публичный anon key в config.js, затем примените supabase-schema.sql.";
      createRoomBtn.disabled = true;
      joinRoomBtn.disabled = true;
    }
    return false;
  }

  let projectUrl;
  try {
    projectUrl = new URL(config.supabaseUrl);
  } catch {
    if (!silent) onlineStatus.textContent = "В config.js указан некорректный URL Supabase.";
    return false;
  }
  if (projectUrl.protocol !== "https:" &&
      !(projectUrl.protocol === "http:" && ["localhost", "127.0.0.1"].includes(projectUrl.hostname))) {
    if (!silent) onlineStatus.textContent = "URL Supabase должен использовать HTTPS (кроме локального тестирования).";
    return false;
  }

  if (!silent) {
    onlineStatus.textContent = "Подключаемся к онлайн-комнатам…";
    createRoomBtn.disabled = true;
    joinRoomBtn.disabled = true;
  }
  try {
    await loadSupabaseLibrary();
    supabaseClient = window.supabase.createClient(projectUrl.origin, config.supabaseAnonKey, {
      auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: false }
    });
    const { data: sessionData, error: sessionError } = await supabaseClient.auth.getSession();
    if (sessionError) throw sessionError;
    let user = sessionData.session && sessionData.session.user;
    if (!user) {
      const { data, error } = await supabaseClient.auth.signInAnonymously();
      if (error) throw error;
      user = data.user;
    }
    if (!user || !user.id) throw new Error("Supabase не вернул пользователя.");
    onlineUserId = user.id;
    if (!silent) {
      onlineStatus.textContent = "Подключено. Создайте комнату или введите код друга.";
      createRoomBtn.disabled = false;
      joinRoomBtn.disabled = false;
    }
    return true;
  } catch (error) {
    console.error("Не удалось подключиться к онлайн-комнатам:", error);
    if (!silent) onlineStatus.textContent = `Не удалось подключиться: ${error.message || "проверьте настройки Supabase и анонимный вход"}`;
    return false;
  }
}

async function initializeGlobalPlayerCounter() {
  globalPlayerCount.textContent = "—";
  globalPlayerCount.title = "Подключите Supabase, чтобы видеть число игроков онлайн по всему миру.";
  if (!(await ensureOnlineReady({ silent: true }))) return;
  const presenceKey = window.crypto && typeof window.crypto.randomUUID === "function"
    ? window.crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
  globalPresenceChannel = supabaseClient.channel("sketch-party:global-presence", {
    config: { presence: { key: presenceKey } }
  });
  globalPresenceChannel
    .on("presence", { event: "sync" }, () => {
      const state = globalPresenceChannel.presenceState();
      const players = Object.values(state).reduce((total, presences) => total + presences.length, 0);
      globalPlayerCount.textContent = players.toLocaleString("ru-RU");
      globalPlayerCount.title = "Число подключённых игроков по всему миру прямо сейчас.";
      globalPlayerCountWidget.classList.add("connected");
    })
    .subscribe(async (status) => {
      if (status === "SUBSCRIBED") {
        try {
          await globalPresenceChannel.track({ joined_at: new Date().toISOString() });
        } catch (error) {
          console.error("Не удалось отметить игрока в глобальном счётчике:", error);
          globalPlayerCount.textContent = "—";
          globalPlayerCount.title = "Не удалось подключиться к глобальному счётчику игроков.";
          globalPlayerCountWidget.classList.remove("connected");
        }
      } else if (status === "CHANNEL_ERROR" || status === "TIMED_OUT" || status === "CLOSED") {
        globalPlayerCount.textContent = "—";
        globalPlayerCount.title = "Глобальный счётчик игроков временно недоступен.";
        globalPlayerCountWidget.classList.remove("connected");
      }
    });
}

function openOnline() {
  onlineOverlay.hidden = false;
  closeOnlineBtn.focus();
  if (onlineRoom) {
    onlineLobby.hidden = false;
    onlineRoomActions.hidden = true;
    return;
  }
  void ensureOnlineReady();
}

function closeOnline() {
  onlineOverlay.hidden = true;
  openOnlineBtn.focus();
}

function setOnlineBusy(busy) {
  onlineBusy = busy;
  createRoomBtn.disabled = busy || !supabaseClient;
  joinRoomBtn.disabled = busy || !supabaseClient;
  startRoomBtn.disabled = busy;
  leaveRoomBtn.disabled = busy;
}

async function createOnlineRoom() {
  if (onlineBusy || !await ensureOnlineReady()) return;
  const nickname = onlineNickname.value.trim();
  if (!/^[A-Za-zА-Яа-яЁё0-9 _-]{2,18}$/.test(nickname)) {
    onlineStatus.textContent = "Имя должно содержать 2–18 букв, цифр, пробелов, дефисов или подчёркиваний.";
    onlineNickname.focus();
    return;
  }
  setOnlineBusy(true);
  try {
    const { data, error } = await supabaseClient.rpc("create_drawing_room", { p_nickname: nickname });
    if (error) throw error;
    await enterOnlineRoom(data);
  } catch (error) {
    console.error("Не удалось создать комнату:", error);
    onlineStatus.textContent = `Не удалось создать комнату: ${error.message || "ошибка сервера"}`;
  } finally {
    setOnlineBusy(false);
  }
}

async function joinOnlineRoom() {
  if (onlineBusy || !await ensureOnlineReady()) return;
  const nickname = onlineNickname.value.trim();
  const code = roomCodeInput.value.trim();
  if (!/^[A-Za-zА-Яа-яЁё0-9 _-]{2,18}$/.test(nickname)) {
    onlineStatus.textContent = "Имя должно содержать 2–18 букв, цифр, пробелов, дефисов или подчёркиваний.";
    onlineNickname.focus();
    return;
  }
  if (!/^\d{6}$/.test(code)) {
    onlineStatus.textContent = "Введите шестизначный код комнаты.";
    roomCodeInput.focus();
    return;
  }
  setOnlineBusy(true);
  try {
    const { data, error } = await supabaseClient.rpc("join_drawing_room", {
      p_code: code,
      p_nickname: nickname
    });
    if (error) throw error;
    if (data && typeof data.error === "string") throw new Error(data.error);
    await enterOnlineRoom(data);
  } catch (error) {
    console.error("Не удалось присоединиться к комнате:", error);
    onlineStatus.textContent = `Не удалось войти: ${error.message || "проверьте код комнаты"}`;
  } finally {
    setOnlineBusy(false);
  }
}

async function enterOnlineRoom(room) {
  onlineRoom = room;
  onlineRoomActions.hidden = true;
  onlineLobby.hidden = false;
  onlineNickname.disabled = true;
  activeRoomCode.textContent = room.code;
  onlineStatus.textContent = "Вы в комнате. Отправьте друзьям код.";
  roundActive = false;
  clearInterval(roundTimer);
  timerDisplay.textContent = "--:--";
  timerCard.classList.remove("urgent");
  await refreshOnlineRoom();
  await subscribeToOnlineRoom();
}

async function subscribeToOnlineRoom() {
  if (!supabaseClient || !onlineRoom) return;
  if (onlineChannel) await supabaseClient.removeChannel(onlineChannel);
  const roomId = onlineRoom.id;
  onlineChannel = supabaseClient
    .channel(`drawing-room-${roomId}`)
    .on("postgres_changes", {
      event: "*",
      schema: "public",
      table: "drawing_rooms",
      filter: `id=eq.${roomId}`
    }, () => { void refreshOnlineRoom(); })
    .on("postgres_changes", {
      event: "*",
      schema: "public",
      table: "drawing_room_players",
      filter: `room_id=eq.${roomId}`
    }, () => { void refreshOnlineRoom(); })
    .on("postgres_changes", {
      event: "*",
      schema: "public",
      table: "drawing_room_submissions",
      filter: `room_id=eq.${roomId}`
    }, () => { void refreshOnlineRoom(); })
    .subscribe((status) => {
      if (status === "CHANNEL_ERROR" || status === "TIMED_OUT") {
        onlineStatus.textContent = "Связь обновлений прервана. Попробуйте обновить комнату.";
      }
    });
}

async function refreshOnlineRoom() {
  if (!supabaseClient || !onlineRoom) return;
  const roomId = onlineRoom.id;
  try {
    const { data: room, error: roomError } = await supabaseClient
      .from("drawing_rooms")
      .select("id, code, host_id, status, challenge, difficulty, round_started_at, round_ends_at")
      .eq("id", roomId)
      .maybeSingle();
    if (roomError) throw roomError;
    if (!room) {
      onlineStatus.textContent = "Комната закрыта или вы больше не состоите в ней.";
      return;
    }

    const previousStartedAt = onlineRoom.round_started_at;
    onlineRoom = room;
    const [playersResult, submissionsResult] = await Promise.all([
      supabaseClient.from("drawing_room_players")
        .select("user_id, nickname, xp, coins, joined_at")
        .eq("room_id", roomId)
        .order("joined_at", { ascending: true }),
      supabaseClient.from("drawing_room_submissions")
        .select("user_id, image_data, xp_awarded, coins_awarded, submitted_at")
        .eq("room_id", roomId)
        .order("submitted_at", { ascending: true })
    ]);
    if (playersResult.error) throw playersResult.error;
    if (submissionsResult.error) throw submissionsResult.error;
    onlinePlayers = playersResult.data || [];
    onlineSubmissions = submissionsResult.data || [];
    renderOnlineRoom();

    if (room.status === "playing" && previousStartedAt !== room.round_started_at) {
      startOnlineRound(room);
    } else if (room.status !== "playing") {
      stopOnlineTimer();
      onlineRoundEndsAt = 0;
      finishRoundBtn.textContent = "Готово!";
    }
  } catch (error) {
    console.error("Не удалось обновить комнату:", error);
    onlineStatus.textContent = `Не удалось обновить комнату: ${error.message || "проверьте соединение и настройки RLS"}`;
  }
}

function renderOnlineRoom() {
  if (!onlineRoom) return;
  newRoundBtn.disabled = true;
  difficultySelect.disabled = true;
  onlinePlayerCount.textContent = `${onlinePlayers.length}/8`;
  onlinePlayerList.replaceChildren();
  onlinePlayers.forEach((player) => {
    const item = document.createElement("li");
    const name = document.createElement("span");
    name.textContent = player.nickname + (player.user_id === onlineRoom.host_id ? " · ведущий" : "");
    const progress = document.createElement("small");
    progress.textContent = `${player.xp} XP · ${player.coins} 🪙`;
    item.append(name, progress);
    onlinePlayerList.append(item);
  });

  onlineGallery.replaceChildren();
  onlineSubmissions.forEach((submission) => {
    const player = onlinePlayers.find((entry) => entry.user_id === submission.user_id);
    const card = document.createElement("article");
    card.className = "online-art-card";
    const image = document.createElement("img");
    image.alt = `Рисунок игрока ${player ? player.nickname : "участника"}`;
    image.loading = "lazy";
    if (/^data:image\/png;base64,[A-Za-z0-9+/]+={0,2}$/.test(submission.image_data)) {
      image.src = submission.image_data;
    }
    const caption = document.createElement("p");
    caption.textContent = `${player ? player.nickname : "Участник"} · оценка и награды отключены`;
    card.append(image, caption);
    onlineGallery.append(card);
  });

  const isHost = onlineRoom.host_id === onlineUserId;
  const playerName = onlinePlayers.find((player) => player.user_id === onlineUserId);
  if (onlineStatusNote) onlineStatus.textContent = onlineStatusNote;
  else if (playerName) onlineStatus.textContent = `Ты в комнате как «${playerName.nickname}». Код: ${onlineRoom.code}.`;
  if (onlineRoom.status === "waiting") {
    onlineRoomHint.textContent = isHost
      ? "Когда подключится хотя бы один друг, ведущий сможет начать раунд."
      : "Ждём, пока ведущий начнёт общий раунд.";
  } else if (onlineRoom.status === "playing") {
    promptEmoji.textContent = "🎨";
    promptTitle.textContent = onlineRoom.challenge;
    promptHint.textContent = "Общий раунд · нарисуйте задание и отправьте работу до конца времени.";
    onlineRoomHint.textContent = `Общее задание: ${onlineRoom.challenge}`;
  } else {
    onlineRoomHint.textContent = "Раунд завершён. Посмотрите рисунки и награды участников.";
  }

  const canStart = onlineRoom.status === "waiting" && onlinePlayers.length >= 2;
  const canFinish = onlineRoom.status === "playing" &&
    Date.now() >= Date.parse(onlineRoom.round_ends_at);
  startRoomBtn.hidden = !isHost || (!canStart && !canFinish);
  startRoomBtn.disabled = onlineBusy || (!canStart && !canFinish);
  startRoomBtn.textContent = canFinish ? "Завершить общий раунд" : "Начать общий раунд";
  finishRoundBtn.textContent = onlineRoom.status === "playing"
    ? (onlineRoundSubmitted ? "Рисунок отправлен" : "Отправить рисунок")
    : "Готово!";
  finishRoundBtn.disabled = onlineRoom.status !== "playing" || onlineRoundSubmitted || onlineBusy;
}

function startOnlineRound(room) {
  stopOnlineTimer();
  roundActive = false;
  clearInterval(roundTimer);
  onlineRoundEndsAt = Date.parse(room.round_ends_at);
  onlineRoundSubmitted = false;
  onlineStatusNote = "";
  roundHasDrawing = false;
  difficultySelect.disabled = true;
  newRoundBtn.disabled = true;
  clearCanvasForNextRound();
  renderOnlineTimer();
  onlineTimer = setInterval(renderOnlineTimer, 200);
  finishRoundBtn.textContent = "Отправить рисунок";
  finishRoundBtn.disabled = false;
}

function onlineRoundIsActive() {
  return Boolean(onlineRoom && onlineRoom.status === "playing" &&
    onlineRoundEndsAt && Date.now() < onlineRoundEndsAt && !onlineRoundSubmitted);
}

function stopOnlineTimer() {
  clearInterval(onlineTimer);
  onlineTimer = null;
}

function renderOnlineTimer() {
  if (!onlineRoundEndsAt) return;
  const seconds = Math.max(0, Math.ceil((onlineRoundEndsAt - Date.now()) / 1000));
  timerDisplay.textContent = `00:${String(seconds).padStart(2, "0")}`;
  timerCard.classList.toggle("urgent", seconds <= 10 && seconds > 0);
  if (onlineRoom && onlineRoom.status === "playing" && onlineRoom.host_id === onlineUserId) {
    const canFinish = seconds === 0;
    startRoomBtn.hidden = !canFinish;
    startRoomBtn.disabled = onlineBusy || !canFinish;
    startRoomBtn.textContent = "Завершить общий раунд";
  }
}

async function handleRoomAction() {
  if (!onlineRoom || onlineBusy) return;
  setOnlineBusy(true);
  try {
    if (onlineRoom.status === "waiting") {
      if (onlinePlayers.length < 2) return;
      const challenges = CHALLENGES.filter((entry) => entry.difficulty === selectedDifficulty);
      const challenge = challenges[Math.floor(Math.random() * challenges.length)];
      const { error } = await supabaseClient.rpc("start_drawing_room", {
        p_code: onlineRoom.code,
        p_challenge: challenge.title,
        p_difficulty: selectedDifficulty
      });
      if (error) throw error;
      await refreshOnlineRoom();
    } else if (onlineRoom.status === "playing") {
      const { error } = await supabaseClient.rpc("finish_drawing_room", { p_code: onlineRoom.code });
      if (error) throw error;
      await refreshOnlineRoom();
    }
  } catch (error) {
    console.error("Не удалось выполнить действие комнаты:", error);
    onlineStatus.textContent = `Не удалось выполнить действие: ${error.message || "ошибка сервера"}`;
  } finally {
    setOnlineBusy(false);
    if (onlineRoom) renderOnlineRoom();
  }
}

async function submitOnlineDrawing() {
  if (!onlineRoom || onlineRoom.status !== "playing" || onlineBusy || onlineRoundSubmitted) return;
  if (!roundHasDrawing) {
    onlineStatus.textContent = "Сначала нарисуй что-нибудь на холсте.";
    return;
  }
  const imageData = canvas.toDataURL("image/png");
  if (imageData.length > 500000) {
    onlineStatus.textContent = "Рисунок слишком большой для отправки. Упрости его или уменьши размер, затем попробуй снова.";
    return;
  }
  setOnlineBusy(true);
  try {
    const { error } = await supabaseClient.rpc("submit_drawing_room_art", {
      p_code: onlineRoom.code,
      p_image_data: imageData
    });
    if (error) throw error;
    onlineRoundSubmitted = true;
    await refreshOnlineRoom();
    onlineStatusNote = "Работа отправлена. Онлайн-оценка и награды пока не подключены.";
    onlineStatus.textContent = onlineStatusNote;
  } catch (error) {
    console.error("Не удалось отправить рисунок:", error);
    onlineStatus.textContent = `Не удалось отправить рисунок: ${error.message || "проверьте соединение и попробуйте снова"}`;
  } finally {
    setOnlineBusy(false);
    renderOnlineRoom();
  }
}

async function leaveOnlineRoom() {
  if (!onlineRoom || onlineBusy) return;
  setOnlineBusy(true);
  const code = onlineRoom.code;
  try {
    const { error } = await supabaseClient.rpc("leave_drawing_room", { p_code: code });
    if (error) throw error;
    if (onlineChannel) await supabaseClient.removeChannel(onlineChannel);
    onlineChannel = null;
    onlineRoom = null;
    onlinePlayers = [];
    onlineSubmissions = [];
    onlineLobby.hidden = true;
    onlineRoomActions.hidden = false;
    onlineNickname.disabled = false;
    onlineGallery.replaceChildren();
    onlinePlayerList.replaceChildren();
    stopOnlineTimer();
    onlineRoundEndsAt = 0;
    onlineRoundSubmitted = false;
    onlineStatusNote = "";
    roundHasDrawing = false;
    newRoundBtn.disabled = false;
    finishRoundBtn.disabled = false;
    chooseChallenge();
    startRoundTimer();
    onlineStatus.textContent = "Вы вышли из комнаты.";
  } catch (error) {
    console.error("Не удалось выйти из комнаты:", error);
    onlineStatus.textContent = `Не удалось выйти: ${error.message || "ошибка сервера"}`;
  } finally {
    setOnlineBusy(false);
  }
}

function applyCanvasScene() {
  const stage = document.querySelector(".canvas-stage");
  stage.classList.remove("scene-sunset", "scene-ocean", "scene-galaxy");
  if (gameProgress.equippedScene !== "default") stage.classList.add(gameProgress.equippedScene);
}

function updateHistoryButtons() {
  undoBtn.disabled = undoStack.length <= 1;
  redoBtn.disabled = redoStack.length === 0;
}

function updateSavedIndicator(saved) {
  if (savedIndicator) {
    savedIndicator.classList.toggle("unsaved", !saved);
    savedIndicator.title = saved ? "Сохранено в этом браузере" : "Есть несохраненные изменения";
  }
}

function getUnlockedDifficulty(xp = gameProgress.xp) {
  return [...DRAWING_LEVELS].reverse().find((level) => xp >= level.requiredXp).id;
}

function updateDifficultyPicker() {
  const unlocked = getUnlockedDifficulty();
  if (selectedDifficulty > unlocked) selectedDifficulty = unlocked;
  [...difficultySelect.options].forEach((option) => {
    const level = DRAWING_LEVELS.find((entry) => entry.id === Number(option.value));
    option.disabled = level.requiredXp > gameProgress.xp;
    option.textContent = `${level.id} · ${level.name}${option.disabled ? " 🔒" : ""}`;
  });
  difficultySelect.value = String(selectedDifficulty);
}

function updateGameProgress() {
  const scoreDisplay = document.getElementById("scoreDisplay");
  const streakDisplay = document.getElementById("streakDisplay");
  const levelLabel = document.getElementById("levelLabel");
  const xpLabel = document.getElementById("xpLabel");
  const xpBar = document.getElementById("xpBar");
  const premiumCoinBalance = document.getElementById("premiumCoinBalance");
  const level = getUnlockedDifficulty();
  const nextLevel = DRAWING_LEVELS.find((entry) => entry.id === level + 1);
  scoreDisplay.textContent = gameProgress.score.toLocaleString("ru-RU");
  streakDisplay.textContent = String(gameProgress.streak);
  coinDisplay.textContent = gameProgress.coins.toLocaleString("ru-RU");
  shopCoins.textContent = gameProgress.coins.toLocaleString("ru-RU");
  headerCoins.textContent = gameProgress.coins.toLocaleString("ru-RU");
  premiumCoinBalance.textContent = gameProgress.premiumCoins.toLocaleString("ru-RU");
  levelLabel.textContent = `Уровень ${level}: ${DRAWING_LEVELS[level - 1].name}`;
  if (nextLevel) {
    const currentThreshold = DRAWING_LEVELS[level - 1].requiredXp;
    const earnedInLevel = gameProgress.xp - currentThreshold;
    const neededForLevel = nextLevel.requiredXp - currentThreshold;
    xpLabel.textContent = `${earnedInLevel} / ${neededForLevel} XP до следующего`;
    xpBar.style.width = `${Math.min(100, (earnedInLevel / neededForLevel) * 100)}%`;
  } else {
    xpLabel.textContent = "Все уровни сложности открыты";
    xpBar.style.width = "100%";
  }
  updateDifficultyPicker();
}

function getOwnedItem(id) {
  return gameProgress.ownedItems.includes(id);
}

function getEquippedItem(category) {
  if (category === "palette") return gameProgress.equippedPalette;
  if (category === "brush") return gameProgress.equippedBrush;
  if (category === "skin") return gameProgress.equippedToolSkin;
  if (category === "stamp") return gameProgress.equippedStamp;
  if (category === "scene") return gameProgress.equippedScene;
  return gameProgress.equippedFrame;
}

function renderShop() {
  const items = SHOP_ITEMS.filter((item) => shopCategory === "all" || item.category === shopCategory);
  shopGrid.replaceChildren();

  items.forEach((item) => {
    const owned = getOwnedItem(item.id);
    const equipped = getEquippedItem(item.category) === item.id;
    const card = document.createElement("article");
    card.className = "shop-item";
    card.classList.toggle("premium-shop-item", item.currency === "premium");

    const preview = document.createElement("div");
    preview.className = `shop-item-preview${item.colors ? " palette-preview" : ""}`;
    preview.setAttribute("aria-hidden", "true");
    if (item.colors) {
      item.colors.slice(0, 4).forEach((value) => {
        const dot = document.createElement("span");
        dot.style.backgroundColor = value;
        preview.append(dot);
      });
    } else {
      preview.textContent = item.icon;
      if (item.category === "frame" || item.category === "scene") {
        preview.classList.add(`preview-${item.id.split("-")[1]}`);
      }
      if (item.category === "skin") preview.classList.add(`preview-${item.id}`);
      if (item.id === "brush-neon") preview.classList.add("preview-neon");
      if (item.id === "brush-marker") preview.classList.add("preview-marker");
      if (item.id === "brush-rainbow") preview.classList.add("preview-rainbow");
      if (item.id === "brush-stardust") preview.classList.add("preview-stardust");
      if (item.id === "brush-frost") preview.classList.add("preview-frost");
    }

    const info = document.createElement("div");
    info.className = "shop-item-info";
    if (item.badge) {
      const badge = document.createElement("span");
      badge.className = "shop-item-badge";
      if (item.currency === "premium") badge.classList.add("premium-item-badge");
      badge.textContent = item.badge;
      info.append(badge);
    }
    const heading = document.createElement("h3");
    heading.textContent = item.name;
    const description = document.createElement("p");
    description.textContent = item.description;
    info.append(heading, description);

    const action = document.createElement("button");
    action.type = "button";
    action.className = "shop-item-action";
    action.dataset.shopItem = item.id;
    if (item.currency === "premium") {
      action.classList.add("premium-item-action");
      action.textContent = `💎 ${item.price} · Скоро`;
      action.disabled = true;
      action.title = "Премиум-магазин включится после настройки безопасной оплаты.";
    } else if (!owned) {
      action.textContent = `🪙 ${item.price}`;
      action.disabled = gameProgress.coins < item.price;
    } else if (equipped) {
      action.textContent = "Надето";
      action.disabled = true;
    } else {
      action.textContent = "Надеть";
    }
    action.addEventListener("click", () => handleShopItem(item));
    card.append(preview, info, action);
    shopGrid.append(card);
  });
}

function applyPalette() {
  const paletteItem = SHOP_ITEMS.find((item) => item.id === gameProgress.equippedPalette);
  const colors = paletteItem
    ? paletteItem.colors.map((value, index) => ({ color: value, name: `${paletteItem.name}, цвет ${index + 1}` }))
    : BASE_PALETTE;
  if (!colors.some((entry) => entry.color.toLowerCase() === color.toLowerCase())) color = colors[0].color;
  updateDrawingCursor();
  const customPicker = colorGrid.querySelector(".custom-color");
  colorGrid.querySelectorAll(".color-swatch").forEach((swatch) => swatch.remove());

  colors.forEach((entry) => {
    const swatch = document.createElement("button");
    swatch.type = "button";
    swatch.className = "color-swatch";
    swatch.dataset.color = entry.color;
    swatch.style.setProperty("--swatch", entry.color);
    swatch.setAttribute("aria-label", entry.name);
    if (entry.color.toLowerCase() === color.toLowerCase()) swatch.classList.add("active");
    swatch.addEventListener("click", () => {
      colorGrid.querySelectorAll(".color-swatch").forEach((item) => item.classList.remove("active"));
      swatch.classList.add("active");
      color = entry.color;
      updateDrawingCursor();
    });
    colorGrid.insertBefore(swatch, customPicker);
  });
}

function applyCanvasFrame() {
  const canvas = document.getElementById("drawingCanvas");
  canvas.classList.remove("frame-mint", "frame-rose", "frame-night");
  const frame = gameProgress.equippedFrame;
  if (frame !== "plain") canvas.classList.add(frame);
}

function applyToolSkin() {
  const toolbar = document.querySelector(".toolbar");
  SHOP_ITEMS.filter((item) => item.category === "skin").forEach((item) => {
    toolbar.classList.remove(item.id);
    drawingCursor.classList.remove(item.id);
  });
  if (gameProgress.equippedToolSkin !== "default") {
    toolbar.classList.add(gameProgress.equippedToolSkin);
    drawingCursor.classList.add(gameProgress.equippedToolSkin);
  }
  updateDrawingCursor();
}

function equipShopItem(item) {
  if (item.category === "palette") {
    gameProgress.equippedPalette = item.id;
    applyPalette();
  } else if (item.category === "brush") {
    gameProgress.equippedBrush = item.id;
    updateDrawingCursor();
  } else if (item.category === "frame") {
    gameProgress.equippedFrame = item.id;
    applyCanvasFrame();
  } else if (item.category === "stamp") {
    gameProgress.equippedStamp = item.id;
    stampToolBtn.disabled = false;
    setActiveTool("stamp");
  } else if (item.category === "scene") {
    gameProgress.equippedScene = item.id;
    applyCanvasScene();
  } else if (item.category === "skin") {
    gameProgress.equippedToolSkin = item.id;
    applyToolSkin();
  }
}

function setActiveTool(nextTool) {
  if (nextTool === "stamp" && gameProgress.equippedStamp === "none") {
    showMessage("Открой магазин и выбери стикер для штампа.");
    return;
  }
  tool = nextTool;
  document.querySelectorAll(".tool-button[data-tool]").forEach((button) => {
    button.classList.toggle("active", button.dataset.tool === nextTool);
  });
  updateDrawingCursor();
}

function handleShopItem(item) {
  if (item.currency === "premium") {
    showMessage("Премиум-предметы пока недоступны: безопасная оплата ещё не подключена.");
    return;
  }
  if (!getOwnedItem(item.id)) {
    if (gameProgress.coins < item.price) {
      showMessage("Пока не хватает монет. Заверши ещё раунд!");
      return;
    }
    gameProgress.coins -= item.price;
    gameProgress.ownedItems.push(item.id);
    equipShopItem(item);
    saveGameProgress();
    updateGameProgress();
    renderShop();
    showMessage(`${item.name} куплена и уже применена!`);
    return;
  }

  if (getEquippedItem(item.category) !== item.id) {
    equipShopItem(item);
    saveGameProgress();
    renderShop();
    showMessage(`${item.name} применена.`);
  }
}

function openShop() {
  renderShop();
  shopOverlay.hidden = false;
  closeShopBtn.focus();
}

function closeShop() {
  shopOverlay.hidden = true;
  shopBtn.focus();
}

function saveGameProgress() {
  try {
    localStorage.setItem(GAME_STORAGE_KEY, JSON.stringify(gameProgress));
  } catch (error) {
    console.error("Не удалось сохранить игровой прогресс:", error);
    showMessage("Прогресс не сохранился. Проверь настройки хранилища браузера.");
  }
}

function renderTimer() {
  const seconds = Math.max(0, Math.ceil((roundDeadline - Date.now()) / 1000));
  timerDisplay.textContent = `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;
  timerCard.classList.toggle("urgent", seconds <= 10 && seconds > 0);
  if (seconds === 0 && roundActive) openRoundReview();
}

function setChallenge(challenge) {
  currentChallenge = challenge;
  promptEmoji.textContent = challenge.emoji;
  promptTitle.textContent = challenge.title;
  promptHint.textContent = challenge.hint;
  const level = DRAWING_LEVELS.find((entry) => entry.id === selectedDifficulty);
  referenceBtn.setAttribute("aria-label", `Показать образец уровня ${level.name}`);
  const shuffledGoals = [...BONUS_GOALS];
  for (let index = shuffledGoals.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [shuffledGoals[index], shuffledGoals[swapIndex]] = [shuffledGoals[swapIndex], shuffledGoals[index]];
  }
  currentBonusGoals = shuffledGoals.slice(0, 3).map((goal) => ({ ...goal, completed: false }));
  renderBonusGoals();
}

function renderBonusGoals() {
  const completed = currentBonusGoals.filter((goal) => goal.completed).length;
  bonusGoalsHeading.textContent = `Бонусы: ${completed}/3 · +5 🪙 за каждую`;
  bonusGoalsList.replaceChildren();
  currentBonusGoals.forEach((goal, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "bonus-goal";
    button.classList.toggle("completed", goal.completed);
    button.setAttribute("aria-pressed", String(goal.completed));
    button.setAttribute("aria-label", `${goal.text}${goal.completed ? ", выполнено" : ""}`);
    const icon = document.createElement("span");
    icon.setAttribute("aria-hidden", "true");
    icon.textContent = goal.completed ? "✓" : goal.icon;
    button.append(icon, document.createTextNode(goal.text));
    button.disabled = !roundActive || !roundOverlay.hidden;
    button.addEventListener("click", () => {
      if (!roundActive || !roundOverlay.hidden) return;
      currentBonusGoals[index].completed = !currentBonusGoals[index].completed;
      renderBonusGoals();
    });
    bonusGoalsList.append(button);
  });
}

function openReference() {
  const level = DRAWING_LEVELS.find((entry) => entry.id === selectedDifficulty);
  referenceLevel.textContent = String(level.id);
  referenceTitle.textContent = level.reference.title;
  referenceImage.src = level.reference.image;
  referenceImage.alt = level.reference.title;
  referenceCredit.textContent = `${level.reference.credit} Изображение используется как пример для обучения.`;
  referenceSource.href = level.reference.source;
  referenceLicense.href = level.reference.license;
  referenceLicense.textContent = level.reference.licenseName;
  referenceOverlay.hidden = false;
  closeReferenceBtn.focus();
}

referenceImage.addEventListener("error", () => {
  referenceImage.alt = "Не удалось загрузить внешний образец.";
  showMessage("Образец не загрузился. Открой источник по ссылке или проверь подключение к интернету.");
});

function closeReference() {
  referenceOverlay.hidden = true;
  referenceBtn.focus();
}

function chooseChallenge({ clearCanvas = true } = {}) {
  roundHasDrawing = false;
  roundEvaluationScore = null;
  roundQuality = null;
  if (clearCanvas) clearCanvasForNextRound();
  const eligible = CHALLENGES
    .map((challenge, index) => ({ challenge, index }))
    .filter((entry) => entry.challenge.difficulty === selectedDifficulty);
  const options = eligible.length > 1
    ? eligible.filter((entry) => entry.index !== lastChallengeIndex)
    : eligible;
  const selected = options[Math.floor(Math.random() * options.length)];
  lastChallengeIndex = selected.index;
  setChallenge(selected.challenge);
}

function openRoundReview() {
  if (!roundActive) return;
  if (drawing) finishStroke();
  roundActive = false;
  clearInterval(roundTimer);
  renderTimer();
  renderBonusGoals();
  reviewSecondsLeft = Math.max(0, Math.ceil((roundDeadline - Date.now()) / 1000));
  roundEvaluationScore = null;
  roundQuality = null;
  roundPenaltyApplied = false;
  reviewTitle.textContent = roundHasDrawing ? "Проверь рисунок" : "Раунд не выполнен";
  reviewPrompt.textContent = currentChallenge.title;
  claimScoreBtn.disabled = false;
  claimScoreBtn.textContent = roundHasDrawing ? "Проверить рисунок" : "Новое задание";
  if (roundHasDrawing) {
    reviewHint.textContent = "Локальная ИИ-модель проверит, соответствует ли рисунок теме. Первый запуск скачает модель из интернета (до ~300 МБ); рисунок останется в браузере.";
  } else {
    const penalty = applyFailedRoundPenalty();
    reviewHint.textContent = formatRoundPenalty(penalty, "Рисунок не был создан.");
  }
  roundOverlay.hidden = false;
  claimScoreBtn.focus();
  renderBonusGoals();
  difficultySelect.disabled = true;
}

function hasVisibleDrawing() {
  const image = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const stride = 8;
  let sampledPixels = 0;
  let nonWhitePixels = 0;
  for (let y = 0; y < canvas.height; y += stride) {
    for (let x = 0; x < canvas.width; x += stride) {
      const offset = (y * canvas.width + x) * 4;
      sampledPixels += 1;
      if (image.data[offset] < 247 || image.data[offset + 1] < 247 || image.data[offset + 2] < 247) {
        nonWhitePixels += 1;
      }
    }
  }
  return nonWhitePixels >= Math.max(2, Math.floor(sampledPixels * 0.0001));
}

function applyFailedRoundPenalty() {
  if (roundPenaltyApplied) return { lostXp: 0, previousLevel: getUnlockedDifficulty(), level: getUnlockedDifficulty(), streakReset: false };
  roundPenaltyApplied = true;
  const previousLevel = getUnlockedDifficulty();
  const previousXp = gameProgress.xp;
  const currentLevel = DRAWING_LEVELS.find((level) => level.id === previousLevel);
  gameProgress.xp = previousLevel > 1 ? currentLevel.requiredXp - 1 : 0;
  const level = getUnlockedDifficulty();
  const streakReset = gameProgress.streak > 0;
  gameProgress.streak = 0;
  if (selectedDifficulty > level) selectedDifficulty = level;
  saveGameProgress();
  updateGameProgress();
  return { lostXp: previousXp - gameProgress.xp, previousLevel, level, streakReset };
}

function formatRoundPenalty(penalty, reason) {
  const levelMessage = penalty.level < penalty.previousLevel
    ? `Уровень понижен: ${penalty.previousLevel} → ${penalty.level}.`
    : penalty.previousLevel === 1 && penalty.lostXp > 0
      ? "Ты уже на первом уровне, поэтому XP сброшен до 0."
      : "Уровень не изменился: ниже первого уровня опуститься нельзя.";
  const xpMessage = penalty.lostXp > 0 ? ` Потеряно ${penalty.lostXp} XP.` : "";
  const streakMessage = penalty.streakReset ? " Серия и её бонусы сброшены." : " Бонусы раунда не начислены.";
  return `${reason} ${levelMessage}${xpMessage}${streakMessage} Заработанные монеты сохранены.`;
}

async function getDrawingClassifier() {
  if (!aiClassifierPromise) {
    aiClassifierPromise = (async () => {
      const { pipeline } = await import("https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.8.1/+esm");
      return pipeline("zero-shot-image-classification", "Xenova/clip-vit-base-patch32", {
        progress_callback: (progress) => {
          if (!roundOverlay.hidden && progress.status === "progress") {
            reviewHint.textContent = `Скачивается ИИ-модель (${Math.round(progress.progress || 0)}%). Рисунок остаётся в браузере.`;
          } else if (!roundOverlay.hidden && progress.status === "done") {
            reviewHint.textContent = "Модель загружена. Проверяю соответствие рисунка теме…";
          }
        }
      });
    })().catch((error) => {
      aiClassifierPromise = null;
      throw error;
    });
  }
  return aiClassifierPromise;
}

async function evaluateRoundDrawing() {
  claimScoreBtn.disabled = true;
  try {
    if (!roundHasDrawing || !hasVisibleDrawing()) {
      roundHasDrawing = false;
      roundEvaluationScore = null;
      roundQuality = null;
      const penalty = applyFailedRoundPenalty();
      reviewTitle.textContent = "Пустой холст — штраф";
      reviewHint.textContent = formatRoundPenalty(penalty, "На холсте не найден рисунок.");
      claimScoreBtn.textContent = "Новое задание";
      return;
    }

    reviewHint.textContent = "Загружаю локальную ИИ-модель. Первый запуск может занять время; изображение не отправляется с устройства.";
    const classifier = await getDrawingClassifier();
    reviewHint.textContent = "Проверяю соответствие рисунка теме…";
    const results = await classifier(canvas.toDataURL("image/png"), CHALLENGES.map((challenge) => challenge.judgeLabel));
    const targetMatch = results.find((result) => result.label === currentChallenge.judgeLabel);
    if (!targetMatch || !Number.isFinite(targetMatch.score)) {
      throw new Error("Модель не вернула оценку рисунка.");
    }

    roundEvaluationScore = Math.round(targetMatch.score * 100);
    if (results[0].label === currentChallenge.judgeLabel && roundEvaluationScore >= AI_SCORE_THRESHOLD) {
      reviewHint.textContent = "Тема совпала. Теперь оцениваю детали, цвета и композицию…";
      const masteryResults = await classifier(canvas.toDataURL("image/png"), ART_MASTERY_PROMPTS.map((prompt) => prompt.label));
      const masteryMatch = masteryResults[0] && ART_MASTERY_PROMPTS.find((prompt) => prompt.label === masteryResults[0].label);
      if (!masteryMatch) {
        throw new Error("Модель не вернула оценку художественного мастерства.");
      }
      roundQuality = masteryMatch.quality;
      const rewards = getRoundRewards(roundQuality);
      const level = getUnlockedDifficulty();
      const masteryName = roundQuality === "excellent" ? "Превосходное" : roundQuality === "good" ? "Хорошее" : "Начинающее";
      reviewTitle.textContent = `Тема совпала · ${roundEvaluationScore}/100`;
      reviewHint.textContent = `Художественное мастерство: ${masteryName.toLowerCase()}. Модель учитывает детали, цвета и композицию. Награда: +${rewards.points} XP и +${rewards.coins} 🪙${rewards.premiumCoins ? ` и +${rewards.premiumCoins} 💎` : ""}.${rewards.levelUp ? ` Новый уровень ${level + 1}; 80 XP к следующему.` : ""}`;
      claimScoreBtn.textContent = `Забрать ${rewards.points} XP и ${rewards.coins} 🪙${rewards.premiumCoins ? ` + ${rewards.premiumCoins} 💎` : ""}`;
    } else {
      roundEvaluationScore = Math.min(roundEvaluationScore, AI_SCORE_THRESHOLD - 1);
      roundQuality = null;
      const penalty = applyFailedRoundPenalty();
      roundHasDrawing = false;
      reviewTitle.textContent = `Тема не совпала · ${roundEvaluationScore}/100`;
      reviewHint.textContent = formatRoundPenalty(penalty, `Нужно набрать не меньше ${AI_SCORE_THRESHOLD}/100.`);
      claimScoreBtn.textContent = "Новое задание";
    }
  } catch (error) {
    roundEvaluationScore = null;
    roundQuality = null;
    console.error("Не удалось оценить рисунок:", error);
    reviewTitle.textContent = "Не удалось проверить рисунок";
    reviewHint.textContent = "Проверь подключение к интернету и попробуй снова. Награда не будет выдана без успешной оценки.";
    claimScoreBtn.textContent = "Повторить оценку";
  } finally {
    claimScoreBtn.disabled = false;
  }
}

function getRoundRewards(quality = null) {
  const completedGoals = currentBonusGoals.filter((goal) => goal.completed).length;
  const speedBonus = Math.ceil(reviewSecondsLeft / 6);
  const streakBonus = Math.min(gameProgress.streak, 10) * 2;
  const level = getUnlockedDifficulty();
  const multiplier = 1 + (level - 1) * 0.05;
  const basePoints = Math.round((25 + selectedDifficulty * 10 + speedBonus + streakBonus + completedGoals * 5) * multiplier);
  const baseCoins = Math.round((10 + selectedDifficulty * 4 + Math.min(gameProgress.streak, 5) + completedGoals * 5) * multiplier);
  const bonusXp = quality === "excellent" ? 80 : quality === "good" ? 40 : 0;
  const bonusCoins = quality === "excellent" ? 250 : quality === "good" ? 100 : 0;
  const premiumCoins = quality === "excellent" ? 5 : 0;
  const nextLevel = DRAWING_LEVELS.find((entry) => entry.id === level + 1);
  const points = quality === "excellent" && nextLevel
    ? Math.max(basePoints + bonusXp, nextLevel.requiredXp + 80 - gameProgress.xp)
    : basePoints + bonusXp;
  return {
    points,
    coins: baseCoins + bonusCoins,
    premiumCoins,
    completedGoals,
    multiplier,
    levelUp: quality === "excellent" && Boolean(nextLevel)
  };
}

function awardRound() {
  if (!roundHasDrawing) {
    startNewChallenge();
    return;
  }
  if (roundEvaluationScore === null) {
    void evaluateRoundDrawing();
    return;
  }
  if (roundEvaluationScore < AI_SCORE_THRESHOLD) {
    startNewChallenge();
    return;
  }
  const previousUnlockedDifficulty = getUnlockedDifficulty();
  const { points, coins, premiumCoins, completedGoals } = getRoundRewards(roundQuality);
  gameProgress.score += points;
  gameProgress.xp += points;
  gameProgress.coins += coins;
  gameProgress.premiumCoins += premiumCoins;
  gameProgress.streak += 1;
  saveGameProgress();
  if (getUnlockedDifficulty() > previousUnlockedDifficulty) {
    selectedDifficulty = getUnlockedDifficulty();
  }
  updateGameProgress();
  roundActive = false;
  roundHasDrawing = false;
  roundEvaluationScore = null;
  roundQuality = null;
  roundPenaltyApplied = false;
  difficultySelect.disabled = false;
  chooseChallenge();
  startRoundTimer();
  roundOverlay.hidden = true;
  const unlockedMessage = getUnlockedDifficulty() > previousUnlockedDifficulty
    ? ` Открыта сложность «${DRAWING_LEVELS[selectedDifficulty - 1].name}»!`
    : "";
  showMessage(`+${points} XP и ${coins} монет!${premiumCoins ? ` +${premiumCoins} 💎 за превосходный рисунок.` : ""}${completedGoals ? ` Бонусы: ${completedGoals}.` : ""}${unlockedMessage}`);
}

function clearCanvasForNextRound() {
  const rect = canvas.getBoundingClientRect();
  const ratio = window.devicePixelRatio || 1;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, rect.width, rect.height);
  saveState();
}

function startRoundTimer() {
  roundActive = true;
  difficultySelect.disabled = false;
  renderBonusGoals();
  roundDeadline = Date.now() + ROUND_SECONDS * 1000;
  clearInterval(roundTimer);
  renderTimer();
  roundTimer = setInterval(renderTimer, 200);
}

function startNewChallenge() {
  if (onlineRoom) {
    showMessage("Выйдите из онлайн-комнаты, чтобы начать одиночный раунд.");
    return;
  }
  if (roundHasDrawing && !window.confirm("Начать новое задание? Текущий рисунок не попадёт в раунд.")) return;
  gameProgress.streak = 0;
  saveGameProgress();
  updateGameProgress();
  roundActive = false;
  clearInterval(roundTimer);
  roundOverlay.hidden = true;
  difficultySelect.disabled = false;
  roundHasDrawing = false;
  roundEvaluationScore = null;
  roundQuality = null;
  roundPenaltyApplied = false;
  chooseChallenge();
  startRoundTimer();
}

function persistDocument() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      title: titleInput.value.trim() || "Без названия",
      image: canvas.toDataURL("image/png"),
      hasDrawing: roundHasDrawing
    }));
    updateSavedIndicator(true);
    return true;
  } catch (error) {
    updateSavedIndicator(false);
    console.error("Не удалось сохранить рисунок в браузере:", error);
    showMessage("Не удалось сохранить рисунок в браузере. Экспортируйте его в PNG.");
    return false;
  }
}

function saveState() {
  const image = canvas.toDataURL("image/png");
  if (undoStack[undoStack.length - 1] !== image) {
    if (undoStack.length >= MAX_HISTORY) undoStack.shift();
    undoStack.push(image);
  }
  redoStack = [];
  updateHistoryButtons();
  persistDocument();
}

function restoreImage(dataUrl, onComplete) {
  const sequence = ++restoreSequence;
  const image = new Image();
  image.onload = () => {
    if (sequence !== restoreSequence) return;
    const ratio = window.devicePixelRatio || 1;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    if (onComplete) onComplete();
  };
  image.onerror = () => {
    if (sequence === restoreSequence) showMessage("Не удалось открыть изображение.");
  };
  image.src = dataUrl;
}

function resizeCanvas() {
  const rect = canvas.getBoundingClientRect();
  if (!rect.width || !rect.height) return;

  const previous = canvas.width && canvas.height ? document.createElement("canvas") : null;
  if (previous) {
    previous.width = canvas.width;
    previous.height = canvas.height;
    previous.getContext("2d").drawImage(canvas, 0, 0);
  }

  const ratio = window.devicePixelRatio || 1;
  canvas.width = Math.round(rect.width * ratio);
  canvas.height = Math.round(rect.height * ratio);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  if (previous) {
    ctx.drawImage(previous, 0, 0, previous.width, previous.height, 0, 0, canvas.width, canvas.height);
    if (undoStack.length) {
      undoStack[undoStack.length - 1] = canvas.toDataURL("image/png");
      persistDocument();
    }
  }
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
}

function getPoint(event) {
  const rect = canvas.getBoundingClientRect();
  return { x: event.clientX - rect.left, y: event.clientY - rect.top };
}

function drawDot(point) {
  if (tool === "stamp") {
    const sticker = SHOP_ITEMS.find((item) => item.id === gameProgress.equippedStamp);
    if (!sticker || !sticker.stamp) return;
    ctx.globalAlpha = opacity;
    ctx.font = `${Math.max(28, size * 3)}px "Segoe UI Emoji", "Apple Color Emoji", sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(sticker.stamp, point.x, point.y);
    ctx.globalAlpha = 1;
    return;
  }
  const style = getToolStyle();
  ctx.globalAlpha = style.opacity;
  ctx.fillStyle = style.rainbow
    ? createRainbowGradient(point.x - style.width / 2, point.y, point.x + style.width / 2, point.y)
    : style.color;
  ctx.shadowColor = style.shadowColor || style.color;
  ctx.shadowBlur = style.shadowBlur;
  ctx.beginPath();
  ctx.arc(point.x, point.y, style.width / 2, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 1;
  ctx.shadowBlur = 0;
}

function getToolStyle() {
  const style = { width: size, opacity, color: tool === "eraser" ? "#ffffff" : color, shadowColor: "", shadowBlur: 0 };
  if (tool === "pencil") {
    style.width = Math.max(1, size * 0.32);
    style.opacity *= 0.78;
  } else if (tool === "highlighter") {
    style.width = Math.max(8, size * 1.7);
    style.opacity *= 0.28;
  } else if (tool === "brush" && gameProgress.equippedBrush === "brush-marker") {
    style.opacity *= 0.58;
  } else if (tool === "brush" && gameProgress.equippedBrush === "brush-neon") {
    style.shadowBlur = 16;
  } else if (tool === "brush" && gameProgress.equippedBrush === "brush-rainbow") {
    style.rainbow = true;
    style.width = Math.max(4, size * 1.15);
  } else if (tool === "brush" && gameProgress.equippedBrush === "brush-stardust") {
    style.shadowColor = "#ffd76a";
    style.shadowBlur = 12;
    style.opacity *= 0.9;
  } else if (tool === "brush" && gameProgress.equippedBrush === "brush-frost") {
    style.shadowColor = "#80eaff";
    style.shadowBlur = 13;
  }
  return style;
}

function createRainbowGradient(x1, y1, x2, y2) {
  if (x1 === x2 && y1 === y2) x2 += 0.1;
  const gradient = ctx.createLinearGradient(x1, y1, x2, y2);
  gradient.addColorStop(0, "#ff4f8b");
  gradient.addColorStop(0.2, "#ff9d42");
  gradient.addColorStop(0.4, "#ffe45e");
  gradient.addColorStop(0.6, "#55d68b");
  gradient.addColorStop(0.8, "#45a9ff");
  gradient.addColorStop(1, "#b46aff");
  return gradient;
}

function updateDrawingCursor() {
  const toolButton = document.querySelector(`.tool-button[data-tool="${tool}"]`);
  const toolNames = { brush: "Кисть", pencil: "Карандаш", highlighter: "Маркер", eraser: "Ластик", stamp: "Штамп" };
  const skinNames = {
    "skin-aurora": "Аврора",
    "skin-prism": "Призма",
    "skin-sunset": "Закат",
    "skin-cosmic-cat": "Космокот",
    "skin-sakura": "Сакура",
    "skin-ice-dragon": "Ледяной дракон",
    "skin-solar-flare": "Солнечная вспышка",
    "skin-deep-ocean": "Глубокий океан",
    "skin-candy-pop": "Кэнди-поп"
  };
  const icon = toolButton && toolButton.querySelector("svg");
  cursorIcon.replaceChildren();
  cursorTool.replaceChildren();
  cursorTool.className = `drawing-cursor-tool tool-${tool}`;
  if (tool === "stamp") {
    const sticker = SHOP_ITEMS.find((item) => item.id === gameProgress.equippedStamp);
    cursorIcon.textContent = sticker ? sticker.stamp : "✦";
    cursorTool.textContent = sticker ? sticker.stamp : "✦";
  } else if (icon) {
    cursorIcon.append(icon.cloneNode(true));
    cursorTool.append(icon.cloneNode(true));
  }
  cursorLabel.textContent = `${toolNames[tool] || "Инструмент"} · ${skinNames[gameProgress.equippedToolSkin] || "Стандарт"}`;

  const style = getToolStyle();
  const diameter = tool === "stamp" ? Math.max(28, size * 3) : style.width;
  cursorRing.style.width = `${diameter}px`;
  cursorRing.style.height = `${diameter}px`;
  cursorRing.style.borderColor = tool === "eraser" ? "#8d879b" : color;
  cursorRing.style.backgroundColor = tool === "eraser" ? "#ffffffb8" : `${color}26`;
  cursorRing.style.opacity = String(Math.max(0.35, style.opacity));
}

function moveDrawingCursor(event) {
  if (event.pointerType === "touch") return;
  const canvasRect = canvas.getBoundingClientRect();
  const stageRect = canvas.parentElement.getBoundingClientRect();
  drawingCursor.style.left = `${event.clientX - stageRect.left}px`;
  drawingCursor.style.top = `${event.clientY - stageRect.top}px`;
  drawingCursor.hidden = !(event.clientX >= canvasRect.left && event.clientX <= canvasRect.right &&
    event.clientY >= canvasRect.top && event.clientY <= canvasRect.bottom);
}

function finishStroke() {
  if (!drawing) return;
  drawing = false;
  ctx.globalAlpha = 1;
  ctx.shadowBlur = 0;
  saveState();
}

function downloadDrawing() {
  const link = document.createElement("a");
  const safeTitle = (titleInput.value.trim() || "sketch")
    .replace(/[<>:"/\\|?*\u0000-\u001f]/g, "-")
    .slice(0, 60);
  link.download = `${safeTitle}.png`;
  link.href = canvas.toDataURL("image/png");
  link.click();
}

function openGalleryDatabase() {
  if (!window.indexedDB) return Promise.reject(new Error("В этом браузере недоступно локальное хранилище галереи."));
  if (!galleryDatabasePromise) {
    galleryDatabasePromise = new Promise((resolve, reject) => {
      const request = window.indexedDB.open(GALLERY_DATABASE, 1);
      request.onupgradeneeded = () => {
        const database = request.result;
        if (!database.objectStoreNames.contains("artworks")) {
          database.createObjectStore("artworks", { keyPath: "id" });
        }
        if (!database.objectStoreNames.contains("gallery-index")) {
          database.createObjectStore("gallery-index", { keyPath: "id" });
        }
      };
      request.onsuccess = () => {
        request.result.onversionchange = () => request.result.close();
        resolve(request.result);
      };
      request.onerror = () => reject(request.error || new Error("Не удалось открыть хранилище галереи."));
      request.onblocked = () => reject(new Error("Хранилище галереи занято другой вкладкой. Закройте её и попробуйте снова."));
    }).catch((error) => {
      galleryDatabasePromise = null;
      throw error;
    });
  }
  return galleryDatabasePromise;
}

function runGalleryTransaction(storeNames, mode, operation) {
  return openGalleryDatabase().then((database) => new Promise((resolve, reject) => {
    const transaction = database.transaction(storeNames, mode);
    let result;
    try {
      operation(transaction, (value) => { result = value; });
    } catch (error) {
      transaction.abort();
      reject(error);
      return;
    }
    transaction.oncomplete = () => resolve(result);
    transaction.onerror = () => reject(transaction.error || new Error("Не удалось выполнить операцию с галереей."));
    transaction.onabort = () => reject(transaction.error || new Error("Операция с галереей была отменена."));
  }));
}

function createGalleryThumbnail(imageData) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onerror = () => reject(new Error("Не удалось подготовить миниатюру рисунка."));
    image.onload = () => {
      const thumbnailCanvas = document.createElement("canvas");
      thumbnailCanvas.width = 360;
      thumbnailCanvas.height = 270;
      const thumbnailContext = thumbnailCanvas.getContext("2d");
      if (!thumbnailContext) {
        reject(new Error("Браузер не смог создать миниатюру рисунка."));
        return;
      }
      thumbnailContext.fillStyle = "#ffffff";
      thumbnailContext.fillRect(0, 0, thumbnailCanvas.width, thumbnailCanvas.height);
      const scale = Math.min(thumbnailCanvas.width / image.width, thumbnailCanvas.height / image.height);
      const width = image.width * scale;
      const height = image.height * scale;
      thumbnailContext.drawImage(image, (thumbnailCanvas.width - width) / 2, (thumbnailCanvas.height - height) / 2, width, height);
      try {
        resolve(thumbnailCanvas.toDataURL("image/jpeg", 0.78));
      } catch (error) {
        reject(error);
      }
    };
    image.src = imageData;
  });
}

function getGalleryEntries() {
  return runGalleryTransaction(["gallery-index"], "readonly", (transaction, setResult) => {
    const request = transaction.objectStore("gallery-index").getAll();
    request.onsuccess = () => setResult(request.result);
  });
}

function getGalleryArtwork(id) {
  return runGalleryTransaction(["artworks"], "readonly", (transaction, setResult) => {
    const request = transaction.objectStore("artworks").get(id);
    request.onsuccess = () => setResult(request.result);
  });
}

function saveGalleryArtworkRecord(artwork, entry) {
  return runGalleryTransaction(["artworks", "gallery-index"], "readwrite", (transaction) => {
    transaction.objectStore("artworks").put(artwork);
    transaction.objectStore("gallery-index").put(entry);
  });
}

function deleteGalleryArtworkRecord(id) {
  return runGalleryTransaction(["artworks", "gallery-index"], "readwrite", (transaction) => {
    transaction.objectStore("artworks").delete(id);
    transaction.objectStore("gallery-index").delete(id);
  });
}

async function renderGallery() {
  try {
    const entries = (await getGalleryEntries()).sort((left, right) => right.savedAt.localeCompare(left.savedAt));
    galleryGrid.replaceChildren();
    galleryEmpty.hidden = entries.length > 0;
    const countCategory = new Intl.PluralRules("ru-RU").select(entries.length);
    const artworkWord = countCategory === "one" ? "рисунок" : countCategory === "few" ? "рисунка" : "рисунков";
    const savedWord = countCategory === "one" ? "сохранён" : "сохранено";
    galleryStatus.textContent = `${entries.length} ${artworkWord} ${savedWord} на этом устройстве.`;
    entries.forEach((entry) => {
      const card = document.createElement("article");
      card.className = "gallery-card";
      card.dataset.artworkId = entry.id;
      const image = document.createElement("img");
      image.className = "gallery-thumbnail";
      image.src = entry.thumbnail;
      image.alt = `Миниатюра рисунка «${entry.title}»`;
      image.loading = "lazy";
      const details = document.createElement("div");
      details.className = "gallery-card-details";
      const title = document.createElement("strong");
      title.textContent = entry.title;
      const metadata = document.createElement("span");
      const savedDate = new Date(entry.savedAt);
      metadata.textContent = `${entry.prompt} · ${savedDate.toLocaleDateString("ru-RU")}`;
      details.append(title, metadata);
      const actions = document.createElement("div");
      actions.className = "gallery-card-actions";
      [
        ["open", "Открыть"],
        ["download", "Скачать PNG"],
        ["delete", "Удалить"]
      ].forEach(([action, label]) => {
        const button = document.createElement("button");
        button.type = "button";
        button.dataset.galleryAction = action;
        button.textContent = label;
        actions.append(button);
      });
      card.append(image, details, actions);
      galleryGrid.append(card);
    });
  } catch (error) {
    console.error("Не удалось загрузить галерею рисунков:", error);
    galleryStatus.textContent = "Не удалось загрузить галерею. Освободите место в браузере или попробуйте перезагрузить страницу.";
    galleryEmpty.hidden = true;
  }
}

async function saveCurrentToGallery() {
  if (!roundHasDrawing) {
    showMessage("Сначала нарисуй или открой изображение.");
    return;
  }
  saveGalleryBtn.disabled = true;
  galleryStatus.textContent = "Сохраняем рисунок на этом устройстве…";
  try {
    const image = canvas.toDataURL("image/png");
    const thumbnail = await createGalleryThumbnail(image);
    const entry = {
      id: window.crypto && typeof window.crypto.randomUUID === "function"
        ? window.crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(36).slice(2)}`,
      title: titleInput.value.trim() || "Без названия",
      prompt: promptTitle.textContent,
      savedAt: new Date().toISOString(),
      thumbnail
    };
    await saveGalleryArtworkRecord({ ...entry, image }, entry);
    await renderGallery();
    showMessage("Рисунок сохранён в галерею этого браузера.");
  } catch (error) {
    console.error("Не удалось сохранить рисунок в галерею:", error);
    galleryStatus.textContent = "Не удалось сохранить рисунок. Проверьте свободное место в браузере и попробуйте снова.";
  } finally {
    saveGalleryBtn.disabled = false;
  }
}

async function handleGalleryAction(event) {
  if (!(event.target instanceof Element)) return;
  const button = event.target.closest("button[data-gallery-action]");
  const card = button && button.closest(".gallery-card");
  if (!button || !card) return;
  const { artworkId } = card.dataset;
  try {
    if (button.dataset.galleryAction === "delete") {
      if (!window.confirm("Удалить этот рисунок из галереи? Это действие нельзя отменить.")) return;
      await deleteGalleryArtworkRecord(artworkId);
      await renderGallery();
      showMessage("Рисунок удалён из галереи.");
      return;
    }
    const artwork = await getGalleryArtwork(artworkId);
    if (!artwork) throw new Error("Сохранённый рисунок не найден.");
    if (button.dataset.galleryAction === "download") {
      const link = document.createElement("a");
      const safeTitle = artwork.title.replace(/[<>:"/\\|?*\u0000-\u001f]/g, "-").slice(0, 60) || "sketch";
      link.download = `${safeTitle}.png`;
      link.href = artwork.image;
      link.click();
      return;
    }
    if (button.dataset.galleryAction === "open") {
      if (roundHasDrawing && !window.confirm("Открыть этот рисунок в редакторе? Текущий рисунок останется сохранённым в галерее, если ты уже добавил его туда.")) return;
      if (roundHasDrawing && !persistDocument()) {
        showMessage("Сначала экспортируй или сохрани текущий рисунок: не удалось создать его копию.");
        return;
      }
      titleInput.value = artwork.title;
      roundHasDrawing = true;
      difficultySelect.disabled = true;
      restoreImage(artwork.image, () => {
        undoStack = [canvas.toDataURL("image/png")];
        redoStack = [];
        updateHistoryButtons();
        persistDocument();
        closeGallery();
        showMessage("Рисунок открыт в редакторе.");
      });
    }
  } catch (error) {
    console.error("Не удалось выполнить действие с рисунком из галереи:", error);
    galleryStatus.textContent = "Не удалось выполнить действие. Проверьте доступное место в браузере и попробуйте снова.";
  }
}

function openGallery() {
  galleryOverlay.hidden = false;
  closeGalleryBtn.focus();
  void renderGallery();
}

function closeGallery() {
  galleryOverlay.hidden = true;
  galleryBtn.focus();
}

function loadImageFile(file) {
  if (!file) return;
  if (!["image/png", "image/jpeg", "image/webp"].includes(file.type)) {
    showMessage("Выберите изображение PNG, JPEG или WebP.");
    return;
  }

  const reader = new FileReader();
  reader.onerror = () => showMessage("Не удалось прочитать выбранный файл.");
  reader.onload = () => {
    const image = new Image();
    image.onerror = () => showMessage("Выбранный файл не удалось открыть как изображение.");
    image.onload = () => {
      const rect = canvas.getBoundingClientRect();
      const ratio = Math.min(rect.width / image.width, rect.height / image.height);
      const width = image.width * ratio;
      const height = image.height * ratio;
      ctx.setTransform(window.devicePixelRatio || 1, 0, 0, window.devicePixelRatio || 1, 0, 0);
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, rect.width, rect.height);
      ctx.drawImage(image, (rect.width - width) / 2, (rect.height - height) / 2, width, height);
      roundHasDrawing = true;
      difficultySelect.disabled = true;
      saveState();
      showMessage("Изображение открыто.");
    };
    image.src = reader.result;
  };
  reader.readAsDataURL(file);
}

canvas.addEventListener("pointerdown", (event) => {
  const allowedToDraw = onlineRoom ? onlineRoundIsActive() : roundActive;
  if (!allowedToDraw || !roundOverlay.hidden) return;
  drawing = true;
  difficultySelect.disabled = true;
  canvas.setPointerCapture(event.pointerId);
  lastPoint = getPoint(event);
  roundHasDrawing = true;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.lineWidth = size;
  drawDot(lastPoint);
  moveDrawingCursor(event);
});

canvas.addEventListener("pointermove", (event) => {
  moveDrawingCursor(event);
  if (!drawing || tool === "stamp") return;
  const point = getPoint(event);
  const style = getToolStyle();
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  if (tool === "highlighter") ctx.lineCap = "butt";
  ctx.lineWidth = style.width;
  ctx.globalAlpha = style.opacity;
  ctx.strokeStyle = style.rainbow
    ? createRainbowGradient(lastPoint.x, lastPoint.y, point.x, point.y)
    : style.color;
  ctx.shadowColor = style.shadowColor || style.color;
  ctx.shadowBlur = style.shadowBlur;
  ctx.beginPath();
  ctx.moveTo(lastPoint.x, lastPoint.y);
  ctx.lineTo(point.x, point.y);
  ctx.stroke();
  ctx.globalAlpha = 1;
  ctx.shadowBlur = 0;
  lastPoint = point;
});

canvas.addEventListener("pointerup", finishStroke);
canvas.addEventListener("pointercancel", finishStroke);
canvas.addEventListener("pointerenter", moveDrawingCursor);
canvas.addEventListener("pointerleave", () => {
  if (!drawing) drawingCursor.hidden = true;
});

document.querySelectorAll(".tool-button[data-tool]").forEach((button) => {
  button.addEventListener("click", () => {
    setActiveTool(button.dataset.tool);
  });
});

document.querySelectorAll(".color-swatch").forEach((swatch) => {
  swatch.addEventListener("click", () => {
    document.querySelectorAll(".color-swatch").forEach((item) => item.classList.remove("active"));
    swatch.classList.add("active");
    color = swatch.dataset.color;
    updateDrawingCursor();
  });
});

customColor.addEventListener("input", (event) => {
  color = event.target.value;
  document.querySelectorAll(".color-swatch").forEach((item) => item.classList.remove("active"));
  updateDrawingCursor();
});

sizeSlider.addEventListener("input", () => {
  size = Number(sizeSlider.value);
  sizeOutput.value = `${size} px`;
  updateDrawingCursor();
});

opacitySlider.addEventListener("input", () => {
  opacity = Number(opacitySlider.value) / 100;
  opacityOutput.value = `${opacitySlider.value}%`;
  updateDrawingCursor();
});

undoBtn.addEventListener("click", () => {
  if (undoStack.length <= 1) return;
  redoStack.push(undoStack.pop());
  updateHistoryButtons();
  restoreImage(undoStack[undoStack.length - 1], persistDocument);
});

redoBtn.addEventListener("click", () => {
  if (!redoStack.length) return;
  undoStack.push(redoStack.pop());
  updateHistoryButtons();
  restoreImage(undoStack[undoStack.length - 1], persistDocument);
});

clearBtn.addEventListener("click", () => {
  if (!window.confirm("Очистить холст? Это действие можно отменить.")) return;
  const rect = canvas.getBoundingClientRect();
  ctx.setTransform(window.devicePixelRatio || 1, 0, 0, window.devicePixelRatio || 1, 0, 0);
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, rect.width, rect.height);
  roundHasDrawing = false;
  difficultySelect.disabled = false;
  saveState();
});

downloadBtn.addEventListener("click", downloadDrawing);
openBtn.addEventListener("click", () => imageInput.click());
imageInput.addEventListener("change", () => {
  loadImageFile(imageInput.files[0]);
  imageInput.value = "";
});

newRoundBtn.addEventListener("click", startNewChallenge);
finishRoundBtn.addEventListener("click", () => {
  if (onlineRoom && onlineRoom.status === "playing") {
    void submitOnlineDrawing();
    return;
  }
  openRoundReview();
});
referenceBtn.addEventListener("click", openReference);
closeReferenceBtn.addEventListener("click", closeReference);
referenceOverlay.addEventListener("click", (event) => {
  if (event.target === referenceOverlay) closeReference();
});
galleryBtn.addEventListener("click", openGallery);
closeGalleryBtn.addEventListener("click", closeGallery);
galleryOverlay.addEventListener("click", (event) => {
  if (event.target === galleryOverlay) closeGallery();
});
saveGalleryBtn.addEventListener("click", () => { void saveCurrentToGallery(); });
galleryGrid.addEventListener("click", (event) => { void handleGalleryAction(event); });
difficultySelect.addEventListener("change", () => {
  if (onlineRoom) return;
  const nextDifficulty = Number(difficultySelect.value);
  if (nextDifficulty === selectedDifficulty || difficultySelect.disabled) return;
  selectedDifficulty = nextDifficulty;
  roundHasDrawing = false;
  chooseChallenge();
  startRoundTimer();
});
shopBtn.addEventListener("click", openShop);
closeShopBtn.addEventListener("click", closeShop);
shopOverlay.addEventListener("click", (event) => {
  if (event.target === shopOverlay) closeShop();
});
document.querySelectorAll(".shop-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    shopCategory = tab.dataset.shopCategory;
    document.querySelectorAll(".shop-tab").forEach((item) => {
      const active = item === tab;
      item.classList.toggle("active", active);
      item.setAttribute("aria-selected", String(active));
    });
    renderShop();
  });
});
claimScoreBtn.addEventListener("click", awardRound);
roundOverlay.addEventListener("click", (event) => {
  if (event.target === roundOverlay && roundActive) roundOverlay.hidden = true;
});
openOnlineBtn.addEventListener("click", openOnline);
closeOnlineBtn.addEventListener("click", closeOnline);
onlineOverlay.addEventListener("click", (event) => {
  if (event.target === onlineOverlay) closeOnline();
});
supportBtn.addEventListener("click", openDonationDialog);
closeDonationBtn.addEventListener("click", closeDonationDialog);
donationOverlay.addEventListener("click", (event) => {
  if (event.target === donationOverlay) closeDonationDialog();
});
donationSubmitBtn.addEventListener("click", continueToPaypalDonation);
donationAmount.addEventListener("input", () => {
  if (donationAmount.validity.valid) {
    donationStatus.textContent = "Минимум $1.00, максимум $1,000.00 за один платёж.";
  }
});
document.querySelectorAll("[data-donation-amount]").forEach((button) => {
  button.addEventListener("click", () => {
    donationAmount.value = button.dataset.donationAmount;
    donationAmount.focus();
    donationStatus.textContent = "Минимум $1.00, максимум $1,000.00 за один платёж.";
  });
});
createRoomBtn.addEventListener("click", () => { void createOnlineRoom(); });
joinRoomBtn.addEventListener("click", () => { void joinOnlineRoom(); });
startRoomBtn.addEventListener("click", () => { void handleRoomAction(); });
leaveRoomBtn.addEventListener("click", () => { void leaveOnlineRoom(); });
roomCodeInput.addEventListener("input", () => {
  roomCodeInput.value = roomCodeInput.value.replace(/\D/g, "").slice(0, 6);
});

titleInput.addEventListener("change", () => {
  titleInput.value = titleInput.value.trim() || "Без названия";
  persistDocument();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    if (!referenceOverlay.hidden) closeReference();
    else if (!galleryOverlay.hidden) closeGallery();
    else if (!shopOverlay.hidden) closeShop();
    else if (!donationOverlay.hidden) closeDonationDialog();
    else if (!onlineOverlay.hidden) closeOnline();
    else if (!roundOverlay.hidden && roundActive) roundOverlay.hidden = true;
    return;
  }
  if (!(event.ctrlKey || event.metaKey)) return;
  const target = event.target;
  if (target instanceof HTMLElement && (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName))) return;
  const key = event.key.toLowerCase();
  if (key === "z") {
    event.preventDefault();
    (event.shiftKey ? redoBtn : undoBtn).click();
  } else if (key === "y") {
    event.preventDefault();
    redoBtn.click();
  } else if (key === "s") {
    event.preventDefault();
    downloadDrawing();
  } else if (key === "o") {
    event.preventDefault();
    imageInput.click();
  }
});

window.addEventListener("resize", () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(resizeCanvas, 120);
});

resizeCanvas();
try {
  const savedProgress = JSON.parse(localStorage.getItem(GAME_STORAGE_KEY) || "null");
  if (savedProgress && Number.isFinite(savedProgress.score) && Number.isFinite(savedProgress.xp) && Number.isFinite(savedProgress.streak)) {
    const ownedItems = Array.isArray(savedProgress.ownedItems)
      ? savedProgress.ownedItems.filter((id) => SHOP_ITEMS.some((item) => item.id === id && item.currency !== "premium"))
      : [];
    gameProgress = {
      score: Math.max(0, Math.floor(savedProgress.score)),
      xp: Math.max(0, Math.floor(savedProgress.xp)),
      streak: Math.max(0, Math.floor(savedProgress.streak)),
      coins: Number.isFinite(savedProgress.coins) ? Math.max(0, Math.floor(savedProgress.coins)) : 0,
      premiumCoins: Number.isFinite(savedProgress.premiumCoins) ? Math.max(0, Math.floor(savedProgress.premiumCoins)) : 0,
      ownedItems,
      equippedPalette: savedProgress.equippedPalette === "basic" ||
        SHOP_ITEMS.some((item) => item.id === savedProgress.equippedPalette && item.category === "palette" && ownedItems.includes(item.id))
        ? savedProgress.equippedPalette
        : "basic",
      equippedBrush: ["classic", ...SHOP_ITEMS.filter((item) => item.category === "brush").map((item) => item.id)]
        .includes(savedProgress.equippedBrush) &&
        (savedProgress.equippedBrush === "classic" || ownedItems.includes(savedProgress.equippedBrush))
        ? savedProgress.equippedBrush
        : "classic",
      equippedFrame: ["plain", ...SHOP_ITEMS.filter((item) => item.category === "frame").map((item) => item.id)]
        .includes(savedProgress.equippedFrame) &&
        (savedProgress.equippedFrame === "plain" || ownedItems.includes(savedProgress.equippedFrame))
        ? savedProgress.equippedFrame
        : "plain",
      equippedStamp: SHOP_ITEMS.some((item) => item.id === savedProgress.equippedStamp && item.category === "stamp" && ownedItems.includes(item.id))
        ? savedProgress.equippedStamp
        : "none",
      equippedScene: savedProgress.equippedScene === "default" ||
        SHOP_ITEMS.some((item) => item.id === savedProgress.equippedScene && item.category === "scene" && ownedItems.includes(item.id))
        ? savedProgress.equippedScene
        : "default",
      equippedToolSkin: savedProgress.equippedToolSkin === "default" ||
        SHOP_ITEMS.some((item) => item.id === savedProgress.equippedToolSkin && item.category === "skin" && ownedItems.includes(item.id))
        ? savedProgress.equippedToolSkin
        : "default"
    };
  }
} catch (error) {
  console.error("Не удалось прочитать игровой прогресс:", error);
}
applyPalette();
applyCanvasFrame();
applyCanvasScene();
applyToolSkin();
stampToolBtn.disabled = gameProgress.equippedStamp === "none";
selectedDifficulty = getUnlockedDifficulty();
updateGameProgress();
chooseChallenge({ clearCanvas: false });
startRoundTimer();
try {
  const savedDocument = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
  if (savedDocument && typeof savedDocument.image === "string") {
    if (typeof savedDocument.title === "string") titleInput.value = savedDocument.title;
    roundHasDrawing = savedDocument.hasDrawing === true;
    difficultySelect.disabled = roundHasDrawing;
    restoreImage(savedDocument.image, () => {
      undoStack = [canvas.toDataURL("image/png")];
      redoStack = [];
      updateHistoryButtons();
    });
  } else {
    saveState();
  }
} catch (error) {
  console.error("Не удалось восстановить рисунок:", error);
  showMessage("Не удалось загрузить сохраненную работу.");
  saveState();
}

updateHistoryButtons();
void initializeGlobalPlayerCounter();
