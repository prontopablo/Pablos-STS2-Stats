const COMBINED_COLUMN_COUNT = 13;
const DEATH_COLUMN_COUNT = 5;
const TABLE_INITIAL_VISIBLE_ROWS = 12;
const TABLE_VISIBLE_ROW_STEP = 25;
const COPY_PATH_DEFAULT_LABEL = "Copy";
const ASSET_MANIFEST_PATH = "assets.manifest.json";
const BOSS_MANIFEST_PATH = "boss.manifest.json";
const MONSTER_MANIFEST_PATH = "monsters.manifest.json";
const MERCHANT_ROOM_PATH = "localization/eng/merchant_room.json";
const SOUNDS_PATH = "sounds/";
const STATUS_TOAST_DURATION_MS = 2600;
const STATUS_TOAST_FADE_MS = 180;
const MERCHANT_DIALOG_DURATION_MS = 1900;
const MERCHANT_DIALOG_FADE_MS = 180;
const POTION_SLOSH_COOLDOWN_MS = 45;
const SOUND_BUTTON_LABEL_OFF = "Sound Off";
const SOUND_BUTTON_LABEL_ON = "Sound On";
const MUSIC_BUTTON_LABEL_OFF = "Music Off";
const MUSIC_BUTTON_LABEL_ON = "Music On";
const SOUND_FILE_NAMES = {
  merchantTheme: "merchant_theme.mp3",
  merchantTalk: ["'merchant'_talk_1.mp3", "'merchant'_talk_2.mp3"],
  potionSlosh: ["potion_slosh_1.mp3", "potion_slosh_2.mp3", "potion_slosh_3.mp3"],
  victory: "victory.mp3",
  megacritIntro: "megacrit_intro.mp3",
  sleepJingle: "sleep_jingle.mp3",
};
const POTION_IMAGE_FILE_NAMES = [
  "ashwater.png",
  "attack_potion.png",
  "beetle_juice.png",
  "blessing_of_the_forge.png",
  "block_potion.png",
  "blood_potion.png",
  "bone_brew.png",
  "bottled_potential.png",
  "clarity.png",
  "colorless_potion.png",
  "cosmic_concoction.png",
  "cunning_potion.png",
  "cure_all.png",
  "dexterity_potion.png",
  "distilled_chaos.png",
  "droplet_of_precognition.png",
  "duplicator.png",
  "energy_potion.png",
  "entropic_brew.png",
  "essence_of_darkness.png",
  "explosive_ampoule.png",
  "fairy_in_a_bottle.png",
  "fire_potion.png",
  "flex_potion.png",
  "focus_potion.png",
  "fortifier.png",
  "foul_potion.png",
  "fruit_juice.png",
  "fysh_oil.png",
  "gamblers_brew.png",
  "ghost_in_a_jar.png",
  "gigantification_potion.png",
  "glowwater_potion.png",
  "heart_of_iron.png",
  "kings_courage.png",
  "liquid_bronze.png",
  "liquid_memories.png",
  "lucky_tonic.png",
  "mazaleths_gift.png",
  "orobic_acid.png",
  "poison_potion.png",
  "potion_of_binding.png",
  "potion_of_capacity.png",
  "potion_of_doom.png",
  "potion_shaped_rock.png",
  "pot_of_ghouls.png",
  "powdered_demise.png",
  "power_potion.png",
  "radiant_tincture.png",
  "regen_potion.png",
  "shackling_potion.png",
  "ship_in_a_bottle.png",
  "skill_potion.png",
  "snecko_oil.png",
  "soldiers_stew.png",
  "speed_potion.png",
  "stable_serum.png",
  "star_potion.png",
  "strength_potion.png",
  "swift_potion.png",
  "touch_of_insanity.png",
  "vulnerable_potion.png",
  "weak_potion.png",
];
const MERCHANT_IDLE_PROMPT = "Click the hand to let the merchant intrude.";
const MERCHANT_ACTIVE_PROMPT = "Click this box to put the hand back.";
const DEFAULT_MERCHANT_LINES = [
  "Support your local business.",
  "Thank you for your patronage.",
  "Enjoy your purchase.",
  "You'll need more coin.",
  "This isn't a charity.",
  "Come back when you're a little richer.",
  "I don't deal in credit.",
  "Seems like you can't do that.",
  "Something the matter?",
  "My potions are too powerful for your inventory!",
  "Sorry, you look like you've got your hands full...",
];
const CHARACTER_CARD_IMAGE_HINTS = {
  defect: "defect",
  ironclad: "ironclad",
  necrobinder: "necrobinder",
  regent: "regent",
  silent: "silent",
};
const CHARACTER_RELIC_IMAGE_HINTS = {
  defect: "defect",
  ironclad: "ironclad",
  necrobinder: "necro",
  regent: "regent",
  silent: "silent",
};
const CARD_IMAGE_ALIASES = {
  mad_science: ["mad_science_attack", "mad_science_skill", "mad_science_power"],
};
const COMBAT_ROOM_TYPES = new Set(["monster", "elite", "boss"]);
const DAMAGE_REPORT_ROOM_TYPES = new Set(["monster", "elite", "boss", "event"]);
const DECK_SHAPING_METRICS = [
  { key: "added", label: "Added" },
  { key: "removed", label: "Removed" },
  { key: "transformed", label: "Transformed" },
  { key: "upgraded", label: "Upgraded" },
  { key: "enchanted", label: "Enchanted" },
];
const ROUTE_COMPOSITION_METRICS = [
  { key: "monster", label: "Monsters" },
  { key: "elite", label: "Elites" },
  { key: "event", label: "Events" },
  { key: "shop", label: "Shops" },
  { key: "rest", label: "Rests" },
];
const CHART_COLORS = {
  reachLine: "#48d1c6",
  reachArea: "rgba(72, 209, 198, 0.18)",
  wins: "#48d1c6",
  losses: "#ff7c78",
  cards: "#48d1c6",
  relics: "#ffd166",
  monster: "#48d1c6",
  elite: "#ff9f68",
  boss: "#ff7c78",
  event: "#7f8cff",
  shop: "#ffd166",
  rest: "#8ddf8a",
};

const state = {
  parsedRuns: [],
  failures: [],
  currentResult: null,
  currentMerchantLine: "",
  merchantHandActive: false,
  soundEffectsEnabled: false,
  musicEnabled: false,
  potionDisplayImages: [],
  sorts: {
    cards: { key: "winRatePct", direction: "desc" },
    relics: { key: "winRatePct", direction: "desc" },
    deaths: { key: "losses", direction: "desc" },
  },
  tableDisplays: {
    floors: createTableDisplayState(),
    cards: createTableDisplayState(),
    relics: createTableDisplayState(),
    deaths: createTableDisplayState(),
  },
};

let copyPathResetTimer = null;
let statusToastResetTimer = null;
let merchantDialogResetTimer = null;
let merchantDialogHideTimer = null;
let merchantHandReactionResetTimer = null;
const potionSlotSloshTimes = new Map();
let hoverTooltipRequestId = 0;

const CHARACTER_PREFIX = "CHARACTER.";
const CARD_PREFIX = "CARD.";
const RELIC_PREFIX = "RELIC.";
const ENCOUNTER_PREFIX = "ENCOUNTER.";
const EVENT_PREFIX = "EVENT.";
const NONE_SENTINEL = "NONE.NONE";
const STARTER_CARD_IDS = new Set([
  "DEFEND_DEFECT",
  "DEFEND_IRONCLAD",
  "DEFEND_NECROBINDER",
  "DEFEND_REGENT",
  "DEFEND_SILENT",
  "STRIKE_DEFECT",
  "STRIKE_IRONCLAD",
  "STRIKE_NECROBINDER",
  "STRIKE_REGENT",
  "STRIKE_SILENT",
  "BODYGUARD",
  "BASH",
  "DUALCAST",
  "FALLING_STAR",
  "NEUTRALIZE",
  "ZAP",
  "VENERATE",
  "SURVIVOR",
  "UNLEASH",
]);
const displayMetadata = {
  cardTitles: Object.create(null),
  cardDescriptions: Object.create(null),
  relicTitles: Object.create(null),
  relicDescriptions: Object.create(null),
  encounterTitles: Object.create(null),
  eventTitles: Object.create(null),
  assetManifest: {
    cards: Object.create(null),
    relics: Object.create(null),
  },
  bossManifest: Object.create(null),
  monsterManifest: Object.create(null),
  merchantLines: [],
  cardImagePathPromises: new Map(),
  relicImagePathPromises: new Map(),
  monsterImagePathPromises: new Map(),
};

const tooltipRegistry = new WeakMap();

const tableConfigs = {
  cards: {
    sortName: "cards",
    columnCount: COMBINED_COLUMN_COUNT,
    columns: [
      { key: "id", renderCell: (row) => createItemCell(row.id, "card", row.imagePathHint) },
      { key: "samples", render: (row) => formatTableValue(row.samples) },
      { key: "wins", render: (row) => formatTableValue(row.wins) },
      { key: "losses", render: (row) => formatTableValue(row.losses) },
      { key: "winRatePct", render: (row) => formatPercent(row.winRatePct) },
      { key: "averageCopies", render: (row) => formatFixed(row.averageCopies) },
      { key: "offered", render: (row) => formatTableValue(row.offered) },
      { key: "offerRatePct", render: (row) => formatPercent(row.offerRatePct) },
      { key: "picked", render: (row) => formatTableValue(row.picked) },
      { key: "skipped", render: (row) => formatTableValue(row.skipped) },
      { key: "pickRatePct", render: (row) => formatPercent(row.pickRatePct) },
      { key: "pickedWinRatePct", render: (row) => formatPercent(row.pickedWinRatePct) },
      { key: "skippedWinRatePct", render: (row) => formatPercent(row.skippedWinRatePct) },
    ],
  },
  relics: {
    sortName: "relics",
    columnCount: COMBINED_COLUMN_COUNT,
    columns: [
      { key: "id", renderCell: (row) => createItemCell(row.id, "relic", row.imagePathHint) },
      { key: "samples", render: (row) => formatTableValue(row.samples) },
      { key: "wins", render: (row) => formatTableValue(row.wins) },
      { key: "losses", render: (row) => formatTableValue(row.losses) },
      { key: "winRatePct", render: (row) => formatPercent(row.winRatePct) },
      { key: "averageCopies", render: (row) => formatFixed(row.averageCopies) },
      { key: "offered", render: (row) => formatTableValue(row.offered) },
      { key: "offerRatePct", render: (row) => formatPercent(row.offerRatePct) },
      { key: "picked", render: (row) => formatTableValue(row.picked) },
      { key: "skipped", render: (row) => formatTableValue(row.skipped) },
      { key: "pickRatePct", render: (row) => formatPercent(row.pickRatePct) },
      { key: "pickedWinRatePct", render: (row) => formatPercent(row.pickedWinRatePct) },
      { key: "skippedWinRatePct", render: (row) => formatPercent(row.skippedWinRatePct) },
    ],
  },
  deaths: {
    sortName: "deaths",
    columnCount: DEATH_COLUMN_COUNT,
    columns: [
      { key: "label", cellClass: "text-cell-column", renderCell: (row) => createRunCauseCell(row) },
      { key: "type", cellClass: "center-cell", render: (row) => row.type },
      { key: "losses", render: (row) => formatTableValue(row.losses) },
      { key: "sharePct", render: (row) => formatPercent(row.sharePct) },
      { key: "averageFloor", render: (row) => formatFixed(row.averageFloor, 1) },
    ],
  },
};

const dom = {
  folderInput: document.getElementById("folderInput"),
  copyPathButton: document.getElementById("copyPathButton"),
  clearButton: document.getElementById("clearButton"),
  dropzone: document.getElementById("dropzone"),
  characterSelect: document.getElementById("characterSelect"),
  partySizeSelect: document.getElementById("partySizeSelect"),
  minSamplesInput: document.getElementById("minSamplesInput"),
  searchInput: document.getElementById("searchInput"),
  includeAbandonedInput: document.getElementById("includeAbandonedInput"),
  includeStarterCardsInput: document.getElementById("includeStarterCardsInput"),
  fileStatus: document.getElementById("fileStatus"),
  privacyStatus: document.getElementById("privacyStatus"),
  summaryGrid: document.getElementById("summaryGrid"),
  uploadSuccessBanner: document.getElementById("uploadSuccessBanner"),
  statusToast: document.getElementById("statusToast"),
  merchantQuote: document.getElementById("merchantQuote"),
  merchantBubble: document.getElementById("merchantBubble"),
  merchantAside: document.getElementById("merchantAside"),
  merchantNoteHint: document.getElementById("merchantNoteHint"),
  merchantRefreshButton: document.getElementById("merchantRefreshButton"),
  soundToggleButton: document.getElementById("soundToggleButton"),
  musicToggleButton: document.getElementById("musicToggleButton"),
  potionSlosherButton: document.getElementById("potionSlosherButton"),
  potionSlosherSlots: Array.from(document.querySelectorAll("[data-potion-slot]")),
  steamLink: document.getElementById("steamLink"),
  merchantTopDialog: document.getElementById("merchantTopDialog"),
  merchantTopDialogText: document.getElementById("merchantTopDialogText"),
  merchantFloatingHand: document.getElementById("merchantFloatingHand"),
  processedFilesValue: document.getElementById("processedFilesValue"),
  samplesValue: document.getElementById("samplesValue"),
  runWinRateValue: document.getElementById("runWinRateValue"),
  parseFailuresValue: document.getElementById("parseFailuresValue"),
  cardOfferScreensValue: document.getElementById("cardOfferScreensValue"),
  relicOfferScreensValue: document.getElementById("relicOfferScreensValue"),
  floorReachChart: document.getElementById("floorReachChart"),
  toggleFloorReachButton: document.getElementById("toggleFloorReachButton"),
  deathCauseChart: document.getElementById("deathCauseChart"),
  deathsPanelBody: document.getElementById("deathsPanelBody"),
  hpTrajectoryChart: document.getElementById("hpTrajectoryChart"),
  encounterEfficiencyChart: document.getElementById("encounterEfficiencyChart"),
  routeCompositionChart: document.getElementById("routeCompositionChart"),
  deckShapingChart: document.getElementById("deckShapingChart"),
  cardPickScatterChart: document.getElementById("cardPickScatterChart"),
  relicPickScatterChart: document.getElementById("relicPickScatterChart"),
  damageSpikeTableBody: document.getElementById("damageSpikeTableBody"),
  cardsTableBody: document.querySelector("#cardsTable tbody"),
  relicsTableBody: document.querySelector("#relicsTable tbody"),
  deathsTableBody: document.querySelector("#deathsTable tbody"),
  cardsTableWrap: document.getElementById("cardsTableWrap"),
  relicsTableWrap: document.getElementById("relicsTableWrap"),
  deathsTableWrap: document.getElementById("deathsTableWrap"),
  cardsTableFooter: document.getElementById("cardsTableFooter"),
  relicsTableFooter: document.getElementById("relicsTableFooter"),
  deathsTableFooter: document.getElementById("deathsTableFooter"),
  cardsTableCount: document.getElementById("cardsTableCount"),
  relicsTableCount: document.getElementById("relicsTableCount"),
  deathsTableCount: document.getElementById("deathsTableCount"),
  toggleCardsTableButton: document.getElementById("toggleCardsTableButton"),
  toggleRelicsTableButton: document.getElementById("toggleRelicsTableButton"),
  toggleDeathsTableButton: document.getElementById("toggleDeathsTableButton"),
  cardsShowMoreButton: document.getElementById("cardsShowMoreButton"),
  relicsShowMoreButton: document.getElementById("relicsShowMoreButton"),
  deathsShowMoreButton: document.getElementById("deathsShowMoreButton"),
  failureBox: document.getElementById("failureBox"),
  failureList: document.getElementById("failureList"),
  hoverTooltip: document.getElementById("hoverTooltip"),
};

const audioState = {
  merchantTheme: null,
  activeEffects: new Set(),
};

async function init() {
  await loadDisplayMetadata();
  bindUploadInputs();
  bindControls();
  bindSorting();
  bindTableDisplayControls();
  bindHelpTooltips();
  bindPointerEffects();
  bindMerchantControls();
  state.potionDisplayImages = pickRandomItems(POTION_IMAGE_FILE_NAMES, 3);
  renderPotionSlosherImages();
  updateAudioUI();
  resetCharacterOptions([]);
  resetPartySizeOptions([]);
  state.currentMerchantLine = pickRandomMerchantLine();
  updateMerchantUI();
  recompute();
}

async function loadDisplayMetadata() {
  const [cardEntries, relicEntries, encounterEntries, eventEntries, merchantEntries, assetManifest, bossManifest, monsterManifest] = await Promise.all([
    fetchLocalizationEntries("localization/eng/cards.json"),
    fetchLocalizationEntries("localization/eng/relics.json"),
    fetchLocalizationEntries("localization/eng/encounters.json"),
    fetchLocalizationEntries("localization/eng/events.json"),
    fetchLocalizationEntries(MERCHANT_ROOM_PATH),
    fetchJson(ASSET_MANIFEST_PATH),
    fetchJson(BOSS_MANIFEST_PATH),
    fetchJson(MONSTER_MANIFEST_PATH),
  ]);

  displayMetadata.cardTitles = extractLocalizedFieldLookup(cardEntries, "title");
  displayMetadata.cardDescriptions = extractLocalizedFieldLookup(cardEntries, "description");
  displayMetadata.relicTitles = extractLocalizedFieldLookup(relicEntries, "title");
  displayMetadata.relicDescriptions = extractLocalizedFieldLookup(relicEntries, "description");
  displayMetadata.encounterTitles = extractLocalizedFieldLookup(encounterEntries, "title");
  displayMetadata.eventTitles = extractLocalizedFieldLookup(eventEntries, "title");
  displayMetadata.merchantLines = extractMerchantLines(merchantEntries);
  displayMetadata.assetManifest = normalizeAssetManifest(assetManifest);
  displayMetadata.bossManifest = normalizeAssetLookup(bossManifest);
  displayMetadata.monsterManifest = normalizeAssetLookup(monsterManifest);
}

async function fetchJson(path) {
  if (window.location.protocol === "file:") {
    return Object.create(null);
  }

  try {
    const response = await fetch(path);
    if (!response.ok) {
      return Object.create(null);
    }

    return await response.json();
  } catch {
    return Object.create(null);
  }
}

async function fetchLocalizationEntries(path) {
  return fetchJson(path);
}

function extractLocalizedFieldLookup(entries, fieldName) {
  const lookup = Object.create(null);
  const suffix = `.${fieldName}`;

  for (const [key, value] of Object.entries(entries || {})) {
    if (!key.endsWith(suffix) || typeof value !== "string") {
      continue;
    }
    lookup[key.slice(0, -suffix.length)] = value;
  }

  return lookup;
}

function bindUploadInputs() {
  dom.folderInput.addEventListener("change", (event) => handleSelectedFiles(event.target.files));
  dom.clearButton.addEventListener("click", clearData);

  ["dragenter", "dragover"].forEach((eventName) => {
    dom.dropzone.addEventListener(eventName, (event) => {
      event.preventDefault();
      dom.dropzone.classList.add("is-dragover");
    });
  });

  ["dragleave", "drop"].forEach((eventName) => {
    dom.dropzone.addEventListener(eventName, (event) => {
      event.preventDefault();
      dom.dropzone.classList.remove("is-dragover");
    });
  });

  dom.dropzone.addEventListener("drop", (event) => handleSelectedFiles(event.dataTransfer.files));
  dom.dropzone.addEventListener("click", () => {
    dom.folderInput.click();
  });
  dom.dropzone.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      dom.folderInput.click();
    }
  });
}

function bindControls() {
  dom.characterSelect.addEventListener("change", recompute);
  dom.partySizeSelect.addEventListener("change", recompute);
  dom.minSamplesInput.addEventListener("input", recompute);
  dom.searchInput.addEventListener("input", recompute);
  dom.includeAbandonedInput.addEventListener("change", recompute);
  dom.includeStarterCardsInput.addEventListener("change", recompute);
  if (dom.copyPathButton) {
    dom.copyPathButton.addEventListener("click", handleCopyPathClick);
  }
  if (dom.soundToggleButton) {
    dom.soundToggleButton.addEventListener("click", toggleSoundEffectsEnabled);
  }
  if (dom.musicToggleButton) {
    dom.musicToggleButton.addEventListener("click", toggleMusicEnabled);
  }
  if (dom.potionSlosherSlots.length > 0) {
    dom.potionSlosherSlots.forEach((slot) => {
      slot.addEventListener("mouseenter", handlePotionSlosherHover);
      slot.addEventListener("focus", handlePotionSlosherHover);
    });
  }
  if (dom.steamLink) {
    dom.steamLink.addEventListener("click", handleSteamLinkClick);
  }
}

function toggleSoundEffectsEnabled() {
  state.soundEffectsEnabled = !state.soundEffectsEnabled;
  updateAudioUI();

  if (state.soundEffectsEnabled) {
    return;
  }

  stopEffectSounds();
}

function toggleMusicEnabled() {
  state.musicEnabled = !state.musicEnabled;
  updateAudioUI();

  if (state.musicEnabled) {
    void ensureMerchantThemePlaying();
    return;
  }

  stopMerchantTheme();
}

function updateAudioUI() {
  if (dom.soundToggleButton) {
    dom.soundToggleButton.textContent = state.soundEffectsEnabled ? SOUND_BUTTON_LABEL_ON : SOUND_BUTTON_LABEL_OFF;
    dom.soundToggleButton.setAttribute("aria-pressed", String(state.soundEffectsEnabled));
    dom.soundToggleButton.setAttribute(
      "aria-label",
      state.soundEffectsEnabled ? "Disable site sound effects" : "Enable site sound effects",
    );
  }

  if (dom.musicToggleButton) {
    dom.musicToggleButton.textContent = state.musicEnabled ? MUSIC_BUTTON_LABEL_ON : MUSIC_BUTTON_LABEL_OFF;
    dom.musicToggleButton.setAttribute("aria-pressed", String(state.musicEnabled));
    dom.musicToggleButton.setAttribute(
      "aria-label",
      state.musicEnabled ? "Disable merchant theme music" : "Enable merchant theme music",
    );
  }
}

function createAudio(fileName, { loop = false, volume = 1 } = {}) {
  const audio = new Audio(`${SOUNDS_PATH}${fileName}`);
  audio.preload = "auto";
  audio.loop = loop;
  audio.volume = volume;
  return audio;
}

async function ensureMerchantThemePlaying() {
  if (!state.musicEnabled) {
    return;
  }

  if (!audioState.merchantTheme) {
    audioState.merchantTheme = createAudio(SOUND_FILE_NAMES.merchantTheme, { loop: true, volume: 0.10 });
  }

  const audio = audioState.merchantTheme;
  if (!audio.paused) {
    return;
  }

  try {
    audio.currentTime = 0;
    await audio.play();
  } catch {
    state.musicEnabled = false;
    updateAudioUI();
  }
}

function stopMerchantTheme() {
  if (audioState.merchantTheme) {
    audioState.merchantTheme.pause();
    audioState.merchantTheme.currentTime = 0;
  }
}

function stopEffectSounds() {
  for (const effectAudio of audioState.activeEffects) {
    effectAudio.pause();
    effectAudio.currentTime = 0;
  }

  audioState.activeEffects.clear();
}

function playEffectSound(fileName, volume = 0.9) {
  if (!state.soundEffectsEnabled) {
    return;
  }

  const effectAudio = createAudio(fileName, { volume });
  audioState.activeEffects.add(effectAudio);

  const cleanup = () => {
    audioState.activeEffects.delete(effectAudio);
    effectAudio.removeEventListener("ended", cleanup);
    effectAudio.removeEventListener("error", cleanup);
  };

  effectAudio.addEventListener("ended", cleanup);
  effectAudio.addEventListener("error", cleanup);
  void effectAudio.play().catch(cleanup);
}

function handleSteamLinkClick() {
  playEffectSound(SOUND_FILE_NAMES.megacritIntro, 0.8);
}

function playRandomMerchantTalkSound() {
  const clips = SOUND_FILE_NAMES.merchantTalk;
  if (!Array.isArray(clips) || clips.length === 0) {
    return;
  }

  const clip = clips[Math.floor(Math.random() * clips.length)] || clips[0];
  playEffectSound(clip, 0.9);
}

function handlePotionSlosherHover(event) {
  const slotKey = event.currentTarget?.dataset?.potionSlot || "shared";
  const now = performance.now();
  const lastPlayedAt = potionSlotSloshTimes.get(slotKey) || 0;
  if (now - lastPlayedAt < POTION_SLOSH_COOLDOWN_MS) {
    return;
  }

  potionSlotSloshTimes.set(slotKey, now);
  playRandomPotionSloshSound();
}

function playRandomPotionSloshSound() {
  const clips = SOUND_FILE_NAMES.potionSlosh;
  if (!Array.isArray(clips) || clips.length === 0) {
    return;
  }

  const clip = clips[Math.floor(Math.random() * clips.length)] || clips[0];
  playEffectSound(clip, 0.82);
}

function renderPotionSlosherImages() {
  dom.potionSlosherSlots.forEach((slot, index) => {
    const fileName = state.potionDisplayImages[index] || "";
    const image = slot.querySelector(".potion-slosher-image");
    if (!image) {
      return;
    }

    if (!fileName) {
      image.removeAttribute("src");
      return;
    }

    image.src = `potions/${fileName}`;
  });
}

function pickRandomItems(items, count) {
  const pool = [...items];
  for (let index = pool.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [pool[index], pool[swapIndex]] = [pool[swapIndex], pool[index]];
  }

  return pool.slice(0, count);
}

function bindHelpTooltips() {
  document.querySelectorAll("[data-help-tooltip]").forEach((element) => {
    attachTooltip(element, { kind: "text", text: element.dataset.helpTooltip || "" });
  });
}

function bindMerchantControls() {
  if (dom.merchantBubble) {
    dom.merchantBubble.addEventListener("click", () => {
      if (state.merchantHandActive) {
        deactivateMerchantHand();
      }
    });
    dom.merchantBubble.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        if (state.merchantHandActive) {
          deactivateMerchantHand();
        }
      }
    });
  }

  if (dom.merchantRefreshButton) {
    dom.merchantRefreshButton.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      toggleMerchantHand();
    });
  }

  document.addEventListener("pointermove", handleMerchantPointerMove, { passive: true });
  document.addEventListener("click", handleMerchantDocumentClick);
}

function refreshMerchantQuote() {
  if (!dom.merchantQuote) {
    return;
  }

  const nextLine = pickRandomMerchantLine(state.currentMerchantLine);
  state.currentMerchantLine = nextLine;
  if (!state.merchantHandActive) {
    dom.merchantQuote.textContent = nextLine;
  }
}

function toggleMerchantHand() {
  if (state.merchantHandActive) {
    deactivateMerchantHand();
    return;
  }

  activateMerchantHand();
}

function activateMerchantHand() {
  state.merchantHandActive = true;
  updateMerchantUI();
}

function deactivateMerchantHand() {
  state.merchantHandActive = false;
  hideMerchantDialog(true);
  updateMerchantUI();
}

function updateMerchantUI() {
  document.body.classList.toggle("is-merchant-hand-active", state.merchantHandActive);

  if (dom.merchantAside) {
    dom.merchantAside.classList.toggle("is-hand-active", state.merchantHandActive);
  }

  if (dom.merchantQuote) {
    dom.merchantQuote.textContent = state.merchantHandActive
      ? MERCHANT_ACTIVE_PROMPT
      : MERCHANT_IDLE_PROMPT;
  }

  if (dom.merchantNoteHint) {
    dom.merchantNoteHint.textContent = state.merchantHandActive
      ? "Click this box to put the hand back."
      : "Click the hand to let it loose.";
  }

  if (dom.merchantRefreshButton) {
    dom.merchantRefreshButton.classList.toggle("is-active", state.merchantHandActive);
    dom.merchantRefreshButton.setAttribute(
      "aria-label",
      state.merchantHandActive ? "Put the merchant hand back" : "Let the merchant hand loose",
    );
  }

  if (dom.merchantFloatingHand) {
    dom.merchantFloatingHand.hidden = !state.merchantHandActive;
    dom.merchantFloatingHand.classList.toggle("is-visible", state.merchantHandActive);
  }

  if (dom.merchantBubble) {
    dom.merchantBubble.setAttribute(
      "aria-label",
      state.merchantHandActive ? "Merchant box. Click to put the hand back." : "Merchant hand holster.",
    );
  }
}

function handleMerchantPointerMove(event) {
  if (!state.merchantHandActive || !dom.merchantFloatingHand) {
    return;
  }

  const verticalProgress = clamp(event.clientY / Math.max(window.innerHeight, 1), 0, 1);
  const reachScale = 1.12 + verticalProgress * 0.38;
  const maxAnchorY = Math.max(96, window.innerHeight * 0.72);

  dom.merchantFloatingHand.style.left = `${event.clientX}px`;
  dom.merchantFloatingHand.style.top = `${Math.min(event.clientY, maxAnchorY)}px`;
  dom.merchantFloatingHand.style.setProperty("--merchant-hand-scale", reachScale.toFixed(3));
  dom.merchantFloatingHand.style.setProperty("--merchant-hand-tilt", `${clamp((event.clientX / window.innerWidth - 0.5) * 20, -10, 10)}deg`);
}

function handleMerchantDocumentClick(event) {
  if (!state.merchantHandActive) {
    return;
  }

  const target = event.target;
  if (!(target instanceof Element)) {
    return;
  }

  if (dom.merchantRefreshButton?.contains(target)) {
    return;
  }

  if (dom.merchantAside?.contains(target)) {
    deactivateMerchantHand();
    return;
  }

  triggerMerchantHandReaction();
  playRandomMerchantTalkSound();
  showMerchantDialog(pickRandomMerchantLine(state.currentMerchantLine));
}

function triggerMerchantHandReaction() {
  if (!dom.merchantFloatingHand || dom.merchantFloatingHand.hidden) {
    return;
  }

  clearTimeout(merchantHandReactionResetTimer);
  dom.merchantFloatingHand.classList.remove("is-reacting");
  void dom.merchantFloatingHand.offsetWidth;
  dom.merchantFloatingHand.classList.add("is-reacting");

  merchantHandReactionResetTimer = window.setTimeout(() => {
    dom.merchantFloatingHand?.classList.remove("is-reacting");
  }, 220);
}

function showMerchantDialog(message) {
  if (!dom.merchantTopDialog || !dom.merchantTopDialogText || !message) {
    return;
  }

  clearTimeout(merchantDialogResetTimer);
  clearTimeout(merchantDialogHideTimer);
  state.currentMerchantLine = message;
  dom.merchantTopDialogText.textContent = message;
  dom.merchantTopDialog.hidden = false;
  setMerchantDialogPosition();
  dom.merchantTopDialog.classList.remove("is-hiding", "is-visible");
  void dom.merchantTopDialog.offsetWidth;
  dom.merchantTopDialog.classList.add("is-visible");

  merchantDialogResetTimer = window.setTimeout(() => {
    hideMerchantDialog();
  }, MERCHANT_DIALOG_DURATION_MS);
}

function setMerchantDialogPosition() {
  if (!dom.merchantTopDialog) {
    return;
  }

  const viewportWidth = Math.max(window.innerWidth || 0, 320);
  const baseShiftLimit = Math.min(Math.max(viewportWidth * 0.09, 18), 360);
  const dialogWidth = Math.max(dom.merchantTopDialog.offsetWidth || 0, 220);
  const safeShiftLimit = Math.max((viewportWidth - dialogWidth) * 0.5 - 16, 0);
  const shiftLimit = Math.min(baseShiftLimit * 2, safeShiftLimit || baseShiftLimit * 2);
  const shift = (Math.random() * 2 - 1) * shiftLimit;
  const tailLeft = clamp(50 - (shift / Math.max(shiftLimit, 1)) * 10 + (Math.random() * 12 - 6), 28, 72);

  dom.merchantTopDialog.style.setProperty("--merchant-dialog-shift", `${shift.toFixed(1)}px`);
  dom.merchantTopDialog.style.setProperty("--merchant-dialog-tail-left", `${tailLeft.toFixed(1)}%`);
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function hideMerchantDialog(immediate = false) {
  if (!dom.merchantTopDialog) {
    return;
  }

  clearTimeout(merchantDialogResetTimer);
  clearTimeout(merchantDialogHideTimer);

  if (immediate) {
    dom.merchantTopDialog.classList.remove("is-visible", "is-hiding");
    dom.merchantTopDialog.hidden = true;
    if (dom.merchantTopDialogText) {
      dom.merchantTopDialogText.textContent = "";
    }
    return;
  }

  dom.merchantTopDialog.classList.remove("is-visible");
  dom.merchantTopDialog.classList.add("is-hiding");

  merchantDialogHideTimer = window.setTimeout(() => {
    if (!dom.merchantTopDialog) {
      return;
    }

    dom.merchantTopDialog.classList.remove("is-hiding");
    dom.merchantTopDialog.hidden = true;
    if (dom.merchantTopDialogText) {
      dom.merchantTopDialogText.textContent = "";
    }
  }, MERCHANT_DIALOG_FADE_MS);
}

function pickRandomMerchantLine(previousLine = "") {
  const lines = displayMetadata.merchantLines || [];
  if (lines.length === 0) {
    const fallbackLines = DEFAULT_MERCHANT_LINES.filter((line) => line !== previousLine);
    return fallbackLines[Math.floor(Math.random() * fallbackLines.length)] || DEFAULT_MERCHANT_LINES[0];
  }

  const candidates = lines.length > 1 ? lines.filter((line) => line !== previousLine) : lines;
  return candidates[Math.floor(Math.random() * candidates.length)] || lines[0];
}

function extractMerchantLines(entries) {
  const lines = [];

  for (const [key, value] of Object.entries(entries || {})) {
    if (!/^MERCHANT\.talk\..+\.line\d+$/i.test(key) || typeof value !== "string") {
      continue;
    }

    const cleaned = sanitizeTooltipText(value);
    if (!cleaned || cleaned.includes("PLACEHOLDER:")) {
      continue;
    }

    lines.push(cleaned);
  }

  return lines;
}

function bindPointerEffects() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  let frameRequested = false;
  let pointerX = window.innerWidth * 0.5;
  let pointerY = window.innerHeight * 0.2;

  const applyPointerPosition = () => {
    frameRequested = false;
    document.documentElement.style.setProperty("--pointer-x", `${pointerX}px`);
    document.documentElement.style.setProperty("--pointer-y", `${pointerY}px`);
  };

  const queuePointerUpdate = (clientX, clientY) => {
    pointerX = clientX;
    pointerY = clientY;
    if (frameRequested) {
      return;
    }

    frameRequested = true;
    window.requestAnimationFrame(applyPointerPosition);
  };

  queuePointerUpdate(pointerX, pointerY);
  window.addEventListener("pointermove", (event) => queuePointerUpdate(event.clientX, event.clientY), { passive: true });
  window.addEventListener("pointerleave", () => queuePointerUpdate(window.innerWidth * 0.5, window.innerHeight * 0.2), { passive: true });
}

async function handleCopyPathClick() {
  if (!dom.copyPathButton) {
    return;
  }

  const textToCopy = dom.copyPathButton.dataset.copyText || "";
  const copied = await copyTextToClipboard(textToCopy);
  setCopyPathButtonLabel(copied ? "Copied" : "Copy failed");
}

async function copyTextToClipboard(text) {
  if (!text) {
    return false;
  }

  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall through to the textarea fallback.
    }
  }

  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  textarea.style.pointerEvents = "none";
  document.body.append(textarea);
  textarea.select();
  textarea.setSelectionRange(0, textarea.value.length);

  try {
    return document.execCommand("copy");
  } catch {
    return false;
  } finally {
    textarea.remove();
  }
}

function setCopyPathButtonLabel(label) {
  if (!dom.copyPathButton) {
    return;
  }

  dom.copyPathButton.textContent = label;
  clearTimeout(copyPathResetTimer);
  copyPathResetTimer = window.setTimeout(() => {
    if (dom.copyPathButton) {
      dom.copyPathButton.textContent = COPY_PATH_DEFAULT_LABEL;
    }
  }, 1800);
}

function bindSorting() {
  bindTableSortHeaders("#cardsTable", "cards");
  bindTableSortHeaders("#relicsTable", "relics");
  bindTableSortHeaders("#deathsTable", "deaths");
}

function bindTableDisplayControls() {
  bindTableDisplayControl("floors", dom.toggleFloorReachButton, null);
  bindTableDisplayControl("cards", dom.toggleCardsTableButton, dom.cardsShowMoreButton);
  bindTableDisplayControl("relics", dom.toggleRelicsTableButton, dom.relicsShowMoreButton);
  bindTableDisplayControl("deaths", dom.toggleDeathsTableButton, dom.deathsShowMoreButton);
}

function bindTableDisplayControl(tableName, toggleButton, showMoreButton) {
  if (toggleButton) {
    toggleButton.addEventListener("click", () => toggleTableCollapsed(tableName));
  }

  if (showMoreButton) {
    showMoreButton.addEventListener("click", () => toggleVisibleRows(tableName));
  }
}

function bindTableSortHeaders(selector, tableName) {
  document.querySelectorAll(`${selector} th`).forEach((header) => {
    header.addEventListener("click", () => updateSort(tableName, header.dataset.key));
  });
}

function updateSort(tableName, key) {
  const currentSort = state.sorts[tableName];
  if (currentSort.key === key) {
    currentSort.direction = currentSort.direction === "asc" ? "desc" : "asc";
  } else {
    currentSort.key = key;
    currentSort.direction = key === "id" ? "asc" : "desc";
  }
  recompute();
}

async function handleSelectedFiles(fileList) {
  const incomingFiles = Array.from(fileList || []).filter((file) => file.name.endsWith(".run"));
  if (incomingFiles.length === 0) {
    dom.fileStatus.textContent = "No .run files found in selection, did you select the \"history\" folder?";
    hideUploadFeedback();
    showStatusToast("No .run files found in the selected files.");
    return;
  }

  const parsedRuns = [];
  const failures = [];

  for (const file of incomingFiles) {
    try {
      const text = await file.text();
      const data = JSON.parse(text);
      parsedRuns.push({ name: file.name, data });
    } catch (error) {
      failures.push({ name: file.name, message: error instanceof Error ? error.message : String(error) });
    }
  }

  state.parsedRuns = parsedRuns;
  state.failures = failures;
  resetTableDisplays();
  dom.folderInput.value = "";
  resetCharacterOptions(getAvailableCharacters(parsedRuns));
  resetPartySizeOptions(getAvailablePartySizes(parsedRuns));
  recompute();

  if (parsedRuns.length > 0) {
    showUploadFeedback(parsedRuns.length, failures.length);
    showStatusToast(`Loaded ${parsedRuns.length} run file${parsedRuns.length === 1 ? "" : "s"}.`);
    playEffectSound(SOUND_FILE_NAMES.victory, 0.82);
    scrollToSummary();
  } else {
    hideUploadFeedback();
    showStatusToast("No valid .run files were parsed.");
  }
}

function clearData() {
  playEffectSound(SOUND_FILE_NAMES.sleepJingle, 0.82);
  state.parsedRuns = [];
  state.failures = [];
  state.currentResult = null;
  resetTableDisplays();
  dom.folderInput.value = "";
  dom.searchInput.value = "";
  dom.minSamplesInput.value = "3";
  dom.includeAbandonedInput.checked = false;
  dom.includeStarterCardsInput.checked = false;
  resetCharacterOptions([]);
  resetPartySizeOptions([]);
  hideUploadFeedback();
  hideStatusToast(true);
  recompute();
}

function showUploadFeedback(parsedCount, failureCount) {
  if (!dom.uploadSuccessBanner) {
    return;
  }

  const parts = [`Loaded ${parsedCount} run file${parsedCount === 1 ? "" : "s"}`];
  if (failureCount > 0) {
    parts.push(`${failureCount} parse failure${failureCount === 1 ? "" : "s"}`);
  }
  parts.push("Updated charts and tables are below.");

  dom.uploadSuccessBanner.textContent = parts.join(" • ");
  dom.uploadSuccessBanner.hidden = false;
}

function hideUploadFeedback() {
  if (!dom.uploadSuccessBanner) {
    return;
  }

  dom.uploadSuccessBanner.hidden = true;
  dom.uploadSuccessBanner.textContent = "";
}

function showStatusToast(message) {
  if (!dom.statusToast || !message) {
    return;
  }

  clearTimeout(statusToastResetTimer);
  dom.statusToast.textContent = message;
  dom.statusToast.hidden = false;
  window.requestAnimationFrame(() => {
    dom.statusToast?.classList.add("is-visible");
  });

  statusToastResetTimer = window.setTimeout(() => {
    hideStatusToast();
  }, STATUS_TOAST_DURATION_MS);
}

function hideStatusToast(immediate = false) {
  if (!dom.statusToast) {
    return;
  }

  clearTimeout(statusToastResetTimer);
  dom.statusToast.classList.remove("is-visible");

  if (immediate) {
    dom.statusToast.hidden = true;
    dom.statusToast.textContent = "";
    return;
  }

  statusToastResetTimer = window.setTimeout(() => {
    if (!dom.statusToast) {
      return;
    }

    dom.statusToast.hidden = true;
    dom.statusToast.textContent = "";
  }, STATUS_TOAST_FADE_MS);
}

function scrollToSummary() {
  if (!dom.summaryGrid) {
    return;
  }

  window.requestAnimationFrame(() => {
    dom.summaryGrid?.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

function resetCharacterOptions(characters) {
  const currentValue = dom.characterSelect.value;
  dom.characterSelect.innerHTML = "";

  const allOption = document.createElement("option");
  allOption.value = "ALL";
  allOption.textContent = "All characters";
  dom.characterSelect.append(allOption);

  for (const character of characters) {
    const option = document.createElement("option");
    option.value = character;
    option.textContent = formatCharacterName(character);
    dom.characterSelect.append(option);
  }

  const fallbackValue = characters.includes(currentValue) ? currentValue : "ALL";
  dom.characterSelect.value = fallbackValue;
}

function getAvailableCharacters(parsedRuns) {
  const characters = new Set();
  for (const run of parsedRuns) {
    for (const player of run.data.players || []) {
      if (player.character) {
        characters.add(player.character);
      }
    }
  }
  return Array.from(characters).sort();
}

function resetPartySizeOptions(playerCounts) {
  const currentValue = dom.partySizeSelect.value;
  dom.partySizeSelect.innerHTML = "";

  appendSelectOption(dom.partySizeSelect, "ALL", "All run types");
  appendSelectOption(dom.partySizeSelect, "SOLO", "Solo only");
  appendSelectOption(dom.partySizeSelect, "MULTIPLAYER", "Multiplayer only");

  for (const playerCount of playerCounts) {
    if (playerCount <= 1) {
      continue;
    }
    appendSelectOption(dom.partySizeSelect, `COUNT:${playerCount}`, `${playerCount} players`);
  }

  const validValues = new Set(["ALL", "SOLO", "MULTIPLAYER", ...playerCounts.filter((count) => count > 1).map((count) => `COUNT:${count}`)]);
  dom.partySizeSelect.value = validValues.has(currentValue) ? currentValue : "ALL";
}

function appendSelectOption(select, value, text) {
  const option = document.createElement("option");
  option.value = value;
  option.textContent = text;
  select.append(option);
}

function getAvailablePartySizes(parsedRuns) {
  const counts = new Set();
  for (const run of parsedRuns) {
    const players = Array.isArray(run.data.players) ? run.data.players : [];
    if (players.length > 0) {
      counts.add(players.length);
    }
  }
  return Array.from(counts).sort((left, right) => left - right);
}

function recompute() {
  const minSamples = Math.max(1, Number.parseInt(dom.minSamplesInput.value, 10) || 1);
  const options = {
    partySize: dom.partySizeSelect.value,
    includeAbandoned: dom.includeAbandonedInput.checked,
    includeStarterCards: dom.includeStarterCardsInput.checked,
    character: dom.characterSelect.value,
    minSamples,
    search: dom.searchInput.value.trim().toLowerCase(),
  };

  const result = analyzeRuns(state.parsedRuns, options);
  state.currentResult = result;
  renderSummary(result);
  renderFailures();
  renderActiveTable("floors");
  renderActiveTable("deaths");
  renderHpTrajectoryChart(result.hpTrajectory);
  renderEncounterEfficiencyChart(result.encounterEfficiency);
  renderRouteCompositionChart(result.routeComposition);
  renderDeckShapingChart(result.deckShaping);
  renderDamageSpikeReport(result.damageSpikes);
  renderPickRateScatter(dom.cardPickScatterChart, result.cardPickScatter, "card");
  renderPickRateScatter(dom.relicPickScatterChart, result.relicPickScatter, "relic");
  renderActiveTable("cards");
  renderActiveTable("relics");
}

function analyzeRuns(parsedRuns, options) {
  const cardStats = new Map();
  const relicStats = new Map();
  const cardOfferStats = new Map();
  const relicOfferStats = new Map();
  const deathCauseStats = new Map();
  const damageSpikeStats = new Map();
  const encounterEfficiencyStats = new Map();
  const floorReachCounts = [];
  const hpTrajectoryStats = createHpTrajectoryAccumulator();
  const deckShapingStats = createDeckShapingAccumulator();
  const routeCompositionStats = createRouteCompositionAccumulator();
  const failures = [...state.failures];

  let totalFiles = parsedRuns.length + state.failures.length;
  let processedFiles = 0;
  let skippedAbandoned = 0;
  let skippedCharacter = 0;
  let wins = 0;
  let losses = 0;
  let samples = 0;
  let cardOfferScreens = 0;
  let relicOfferScreens = 0;

  for (const run of parsedRuns) {
    const data = run.data;
    if (data.was_abandoned && !options.includeAbandoned) {
      skippedAbandoned += 1;
      continue;
    }

    let players = Array.isArray(data.players) ? data.players : [];
    if (players.length === 0) {
      failures.push({ name: run.name, message: "Missing players array" });
      continue;
    }

    if (!matchesPartySizeFilter(players.length, options.partySize)) {
      continue;
    }

    if (options.character !== "ALL") {
      players = players.filter((player) => player.character === options.character);
      if (players.length === 0) {
        skippedCharacter += 1;
        continue;
      }
    }

    const won = Boolean(data.win);
    processedFiles += 1;
    wins += won ? 1 : 0;
    losses += won ? 0 : 1;

    const floorReached = getReachedFloorCount(data);
    recordReachedFloors(floorReachCounts, floorReached);

    if (!won) {
      recordDeathCause(deathCauseStats, data, floorReached);
    }

    const selectedPlayerIds = new Set(players.map((player) => player.id));
    processTimelineAnalytics(
      data,
      selectedPlayerIds,
      won,
      damageSpikeStats,
      hpTrajectoryStats,
      encounterEfficiencyStats,
      deckShapingStats,
    );

    recordRouteComposition(routeCompositionStats, data, won);

    const offerTotals = processRewardOffers(data, selectedPlayerIds, won, cardOfferStats, relicOfferStats);
    cardOfferScreens += offerTotals.cardScreens;
    relicOfferScreens += offerTotals.relicScreens;

    for (const player of players) {
      processPlayerSample(player, won, cardStats, relicStats);
      samples += 1;
    }
  }

  const finalCardRows = finalizeRows(cardStats, options, "card");
  const finalRelicRows = finalizeRows(relicStats, options, "relic");
  const offerCardRows = finalizeOfferRows(cardOfferStats, options, cardOfferScreens, "card");
  const offerRelicRows = finalizeOfferRows(relicOfferStats, options, relicOfferScreens, "relic");
  const mergedCards = mergeItemRows(finalCardRows, offerCardRows, "card");
  const mergedRelics = mergeItemRows(finalRelicRows, offerRelicRows, "relic");

  return {
    totalFiles,
    processedFiles,
    skippedAbandoned,
    skippedCharacter,
    wins,
    losses,
    samples,
    cardOfferScreens,
    relicOfferScreens,
    floorReach: finalizeFloorReachRows(floorReachCounts, processedFiles),
    deathCauses: finalizeDeathCauseRows(deathCauseStats, losses),
    damageSpikes: finalizeDamageSpikeRows(damageSpikeStats, options.minSamples),
    hpTrajectory: finalizeHpTrajectoryRows(hpTrajectoryStats),
    encounterEfficiency: finalizeEncounterEfficiencyRows(encounterEfficiencyStats, options.minSamples),
    deckShaping: finalizeDeckShapingRows(deckShapingStats),
    routeComposition: finalizeRouteCompositionRows(routeCompositionStats),
    cardPickScatter: finalizePickScatterRows(mergedCards),
    relicPickScatter: finalizePickScatterRows(mergedRelics),
    parseFailures: failures,
    cards: mergedCards,
    relics: mergedRelics,
  };
}

function createTableDisplayState() {
  return {
    collapsed: false,
    visibleRows: TABLE_INITIAL_VISIBLE_ROWS,
  };
}

function resetTableDisplays() {
  for (const tableName of Object.keys(state.tableDisplays)) {
    state.tableDisplays[tableName] = createTableDisplayState();
  }
}

function getReachedFloorCount(data) {
  let floorCount = 0;

  for (const act of data.map_point_history || []) {
    floorCount += Array.isArray(act) ? act.length : 0;
  }

  return floorCount;
}

function recordReachedFloors(floorReachCounts, floorReached) {
  for (let floor = 1; floor <= floorReached; floor += 1) {
    floorReachCounts[floor - 1] = (floorReachCounts[floor - 1] || 0) + 1;
  }
}

function finalizeFloorReachRows(floorReachCounts, totalRuns) {
  return floorReachCounts.map((reachedRuns, index) => ({
    floor: index + 1,
    reachedRuns,
    reachedPct: totalRuns === 0 ? 0 : (reachedRuns / totalRuns) * 100,
  }));
}

function recordDeathCause(stats, data, floorReached) {
  const deathCause = getDeathCauseDetails(data);
  const current = stats.get(deathCause.key) || {
    id: deathCause.id,
    key: deathCause.key,
    label: deathCause.label,
    causeKind: deathCause.causeKind,
    type: deathCause.type,
    losses: 0,
    totalFloor: 0,
  };

  current.losses += 1;
  current.totalFloor += floorReached;
  stats.set(deathCause.key, current);
}

function getDeathCauseDetails(data) {
  const encounterId = normalizeRunCauseId(data.killed_by_encounter);
  if (encounterId) {
    return {
      id: encounterId,
      key: `encounter:${encounterId}`,
      label: getRunCauseDisplayName(encounterId, "encounter"),
      causeKind: "encounter",
      type: "Encounter",
      
    };
  }

  const eventId = normalizeRunCauseId(data.killed_by_event);
  if (eventId) {
    return {
      id: eventId,
      key: `event:${eventId}`,
      label: getRunCauseDisplayName(eventId, "event"),
      causeKind: "event",
      type: "Event",
    };
  }

  if (data.was_abandoned) {
    return {
      id: "ABANDONED",
      key: "abandoned",
      label: "Abandoned / Unknown",
      causeKind: "unknown",
      type: "Unknown",
    };
  }

  return {
    id: "UNKNOWN",
    key: "unknown",
    label: "Unknown",
    causeKind: "unknown",
    type: "Unknown",
  };
}

function normalizeRunCauseId(value) {
  const normalized = String(value || "").trim();
  if (!normalized || normalized === NONE_SENTINEL) {
    return null;
  }
  return normalized;
}

function finalizeDeathCauseRows(stats, totalLosses) {
  const rows = [];

  for (const row of stats.values()) {
    const share = totalLosses === 0 ? 0 : row.losses / totalLosses;
    rows.push({
      ...row,
      share,
      sharePct: share * 100,
      averageFloor: row.losses === 0 ? 0 : row.totalFloor / row.losses,
    });
  }

  return rows;
}

function finalizeDamageSpikeRows(stats, minSamples) {
  const rows = [];

  for (const row of stats.values()) {
    if (row.samples < minSamples) {
      continue;
    }

    rows.push({
      ...row,
      label: getRoomDisplayName(row.id, row.roomType),
      type: formatRoomType(row.roomType),
      avgDamage: row.samples === 0 ? 0 : row.totalDamage / row.samples,
      avgDamagePct: row.samples === 0 ? 0 : row.totalDamagePct / row.samples,
      avgFloor: row.samples === 0 ? 0 : row.totalFloor / row.samples,
      winRatePct: row.samples === 0 ? 0 : (row.wins / row.samples) * 100,
    });
  }

  return rows;
}

function finalizeHpTrajectoryRows(stats) {
  const rowCount = Math.max(stats.wins.length, stats.losses.length);
  const rows = [];

  for (let index = 0; index < rowCount; index += 1) {
    const winRow = stats.wins[index];
    const lossRow = stats.losses[index];
    rows.push({
      floor: index + 1,
      winHpPct: winRow ? winRow.totalHpPct / winRow.count : null,
      winCount: winRow?.count || 0,
      lossHpPct: lossRow ? lossRow.totalHpPct / lossRow.count : null,
      lossCount: lossRow?.count || 0,
    });
  }

  return rows;
}

function finalizeEncounterEfficiencyRows(stats, minSamples) {
  const rows = [];

  for (const row of stats.values()) {
    if (row.samples < minSamples) {
      continue;
    }

    const avgTurns = row.samples === 0 ? 0 : row.totalTurns / row.samples;
    const avgDamage = row.samples === 0 ? 0 : row.totalDamage / row.samples;
    rows.push({
      ...row,
      label: getRoomDisplayName(row.id, row.roomType),
      type: formatRoomType(row.roomType),
      avgTurns,
      avgDamage,
      winRatePct: row.samples === 0 ? 0 : (row.wins / row.samples) * 100,
      efficiencyScore: avgTurns * avgDamage,
    });
  }

  return rows;
}

function finalizeDeckShapingRows(stats) {
  return DECK_SHAPING_METRICS.map((metric) => ({
    key: metric.key,
    label: metric.label,
    winAverage: stats.wins.samples === 0 ? 0 : stats.wins[metric.key] / stats.wins.samples,
    lossAverage: stats.losses.samples === 0 ? 0 : stats.losses[metric.key] / stats.losses.samples,
    winSamples: stats.wins.samples,
    lossSamples: stats.losses.samples,
  }));
}

function finalizeRouteCompositionRows(stats) {
  const winTotal = ROUTE_COMPOSITION_METRICS.reduce((total, metric) => total + (stats.wins[metric.key] || 0), 0);
  const lossTotal = ROUTE_COMPOSITION_METRICS.reduce((total, metric) => total + (stats.losses[metric.key] || 0), 0);

  return ROUTE_COMPOSITION_METRICS.map((metric) => ({
    key: metric.key,
    label: metric.label,
    winAverage: winTotal === 0 ? 0 : (stats.wins[metric.key] / winTotal) * 100,
    lossAverage: lossTotal === 0 ? 0 : (stats.losses[metric.key] / lossTotal) * 100,
    winSamples: stats.wins.samples,
    lossSamples: stats.losses.samples,
  }));
}

function finalizePickScatterRows(rows) {
  const points = [];

  for (const row of rows) {
    if (row.offered === null || row.pickedWinRatePct === null || row.skippedWinRatePct === null || row.pickRatePct === null) {
      continue;
    }

    points.push({
      id: row.id,
      itemType: row.itemType,
      imagePathHint: row.imagePathHint,
      label: getDisplayName(row.id, row.itemType),
      offered: row.offered,
      pickRatePct: row.pickRatePct,
      winDeltaPct: row.pickedWinRatePct - row.skippedWinRatePct,
      pickedWinRatePct: row.pickedWinRatePct,
      skippedWinRatePct: row.skippedWinRatePct,
    });
  }

  return points;
}

function matchesPartySizeFilter(playerCount, partySizeFilter) {
  switch (partySizeFilter) {
    case "SOLO":
      return playerCount === 1;
    case "MULTIPLAYER":
      return playerCount > 1;
    default:
      if (partySizeFilter?.startsWith("COUNT:")) {
        return playerCount === Number.parseInt(partySizeFilter.slice(6), 10);
      }
      return true;
  }
}

function processRewardOffers(data, selectedPlayerIds, won, cardOfferStats, relicOfferStats) {
  let cardScreens = 0;
  let relicScreens = 0;
  const acts = Array.isArray(data.map_point_history) ? data.map_point_history : [];
  const allPlayers = Array.isArray(data.players) ? data.players : [];
  const playerCharacterById = new Map(allPlayers.map((player) => [player?.id, player?.character]));

  for (const act of acts) {
    for (const point of act || []) {
      if (isShopPoint(point)) {
        continue;
      }

      const pointPlayerStats = Array.isArray(point.player_stats) ? point.player_stats : [];
      for (let index = 0; index < pointPlayerStats.length; index += 1) {
        const playerStat = pointPlayerStats[index] || {};
        const playerId = playerStat.player_id ?? allPlayers[index]?.id;
        if (!selectedPlayerIds.has(playerId)) {
          continue;
        }

        const playerCharacter = playerCharacterById.get(playerId);

        const cardChoices = extractChoiceEntries(playerStat.card_choices, getCardChoiceId, "was_picked");
        if (cardChoices.length > 0) {
          cardScreens += 1;
          recordChoiceEntries(cardOfferStats, cardChoices, won, getCharacterImageHint(playerCharacter, "card"));
        }

        const relicChoices = [
          ...extractChoiceEntries(playerStat.relic_choices, getRelicChoiceId, "was_picked"),
          ...extractChoiceEntries(playerStat.ancient_choice, getAncientChoiceId, "was_chosen"),
        ];
        if (relicChoices.length > 0) {
          relicScreens += 1;
          recordChoiceEntries(relicOfferStats, relicChoices, won, getCharacterImageHint(playerCharacter, "relic"));
        }
      }
    }
  }

  return { cardScreens, relicScreens };
}

function processTimelineAnalytics(
  data,
  selectedPlayerIds,
  won,
  damageSpikeStats,
  hpTrajectoryStats,
  encounterEfficiencyStats,
  deckShapingStats,
) {
  const acts = Array.isArray(data.map_point_history) ? data.map_point_history : [];
  const allPlayers = Array.isArray(data.players) ? data.players : [];
  const deckSampleByPlayer = new Map(Array.from(selectedPlayerIds, (playerId) => [playerId, createDeckShapingSample()]));
  let floorNumber = 0;

  for (const act of acts) {
    for (const point of act || []) {
      floorNumber += 1;
      const room = getPrimaryRoom(point);
      const roomType = String(room.room_type || point.map_point_type || "unknown");
      const pointPlayerStats = Array.isArray(point.player_stats) ? point.player_stats : [];

      for (let index = 0; index < pointPlayerStats.length; index += 1) {
        const playerStat = pointPlayerStats[index] || {};
        const playerId = playerStat.player_id ?? allPlayers[index]?.id;
        if (!selectedPlayerIds.has(playerId)) {
          continue;
        }

        const currentHp = toFiniteNumber(playerStat.current_hp);
        const maxHp = toFiniteNumber(playerStat.max_hp);
        const damageTaken = toFiniteNumber(playerStat.damage_taken);

        if (maxHp > 0) {
          recordHpTrajectory(hpTrajectoryStats, won, floorNumber, (currentHp / maxHp) * 100);
        }

        updateDeckShapingSample(deckSampleByPlayer.get(playerId), playerStat);

        if (DAMAGE_REPORT_ROOM_TYPES.has(roomType)) {
          recordDamageSpike(damageSpikeStats, room, roomType, damageTaken, maxHp, won, floorNumber);
        }

        if (COMBAT_ROOM_TYPES.has(roomType)) {
          recordEncounterEfficiency(encounterEfficiencyStats, room, roomType, damageTaken, won);
        }
      }
    }
  }

  for (const deckSample of deckSampleByPlayer.values()) {
    recordDeckShapingTotals(deckShapingStats, won, deckSample);
  }
}

function createHpTrajectoryAccumulator() {
  return {
    wins: [],
    losses: [],
  };
}

function createDeckShapingAccumulator() {
  return {
    wins: createDeckOutcomeBucket(),
    losses: createDeckOutcomeBucket(),
  };
}

function createRouteCompositionAccumulator() {
  return {
    wins: createRouteCompositionBucket(),
    losses: createRouteCompositionBucket(),
  };
}

function createDeckOutcomeBucket() {
  return {
    samples: 0,
    added: 0,
    removed: 0,
    transformed: 0,
    upgraded: 0,
    enchanted: 0,
  };
}

function createRouteCompositionBucket() {
  return {
    samples: 0,
    monster: 0,
    elite: 0,
    event: 0,
    shop: 0,
    rest: 0,
  };
}

function createDeckShapingSample() {
  return {
    added: 0,
    removed: 0,
    transformed: 0,
    upgraded: 0,
    enchanted: 0,
  };
}

function getPrimaryRoom(point) {
  return Array.isArray(point?.rooms) ? point.rooms[0] || {} : {};
}

function recordHpTrajectory(stats, won, floorNumber, hpPct) {
  const bucket = won ? stats.wins : stats.losses;
  const index = floorNumber - 1;
  const current = bucket[index] || { floor: floorNumber, totalHpPct: 0, count: 0 };
  current.totalHpPct += hpPct;
  current.count += 1;
  bucket[index] = current;
}

function recordDamageSpike(stats, room, roomType, damageTaken, maxHp, won, floorNumber) {
  const roomId = String(room?.model_id || roomType || "UNKNOWN");
  const key = `${roomType}:${roomId}`;
  const current = stats.get(key) || {
    id: roomId,
    key,
    roomType,
    samples: 0,
    totalDamage: 0,
    maxDamage: 0,
    totalDamagePct: 0,
    wins: 0,
    losses: 0,
    totalFloor: 0,
  };

  current.samples += 1;
  current.totalDamage += damageTaken;
  current.maxDamage = Math.max(current.maxDamage, damageTaken);
  current.totalDamagePct += maxHp > 0 ? (damageTaken / maxHp) * 100 : 0;
  current.totalFloor += floorNumber;
  current.wins += won ? 1 : 0;
  current.losses += won ? 0 : 1;
  stats.set(key, current);
}

function recordEncounterEfficiency(stats, room, roomType, damageTaken, won) {
  const roomId = String(room?.model_id || roomType || "UNKNOWN");
  const key = `${roomType}:${roomId}`;
  const current = stats.get(key) || {
    id: roomId,
    key,
    roomType,
    samples: 0,
    totalDamage: 0,
    totalTurns: 0,
    wins: 0,
    losses: 0,
  };

  current.samples += 1;
  current.totalDamage += damageTaken;
  current.totalTurns += toFiniteNumber(room?.turns_taken);
  current.wins += won ? 1 : 0;
  current.losses += won ? 0 : 1;
  stats.set(key, current);
}

function updateDeckShapingSample(deckSample, playerStat) {
  if (!deckSample) {
    return;
  }

  deckSample.added += countArrayEntries(playerStat.cards_gained);
  deckSample.added += countArrayEntries(playerStat.bought_colorless);
  deckSample.added += countArrayEntries(playerStat.bought_cards);
  deckSample.removed += countArrayEntries(playerStat.cards_removed);
  deckSample.transformed += countArrayEntries(playerStat.cards_transformed);
  deckSample.upgraded += countArrayEntries(playerStat.upgraded_cards);
  deckSample.enchanted += countArrayEntries(playerStat.cards_enchanted);
}

function countArrayEntries(value) {
  return Array.isArray(value) ? value.length : 0;
}

function recordDeckShapingTotals(stats, won, deckSample) {
  const bucket = won ? stats.wins : stats.losses;
  bucket.samples += 1;
  for (const metric of DECK_SHAPING_METRICS) {
    bucket[metric.key] += deckSample[metric.key] || 0;
  }
}

function recordRouteComposition(stats, data, won) {
  const bucket = won ? stats.wins : stats.losses;
  const runCounts = createRouteCompositionBucket();
  const acts = Array.isArray(data.map_point_history) ? data.map_point_history : [];

  for (const act of acts) {
    for (const point of act || []) {
      const routeType = getRouteCompositionType(point);
      if (!routeType) {
        continue;
      }
      runCounts[routeType] += 1;
    }
  }

  bucket.samples += 1;
  for (const metric of ROUTE_COMPOSITION_METRICS) {
    bucket[metric.key] += runCounts[metric.key] || 0;
  }
}

function getRouteCompositionType(point) {
  const room = getPrimaryRoom(point);
  const roomType = String(room?.room_type || point?.map_point_type || "").trim().toLowerCase();

  switch (roomType) {
    case "monster":
      return "monster";
    case "elite":
      return "elite";
    case "event":
      return "event";
    case "shop":
      return "shop";
    case "rest_site":
      return "rest";
    default:
      return null;
  }
}

function isShopPoint(point) {
  return Array.isArray(point.rooms) && point.rooms.some((room) => room.room_type === "shop");
}

function extractChoiceEntries(choices, idGetter, pickedField) {
  const entries = [];
  for (const choice of choices || []) {
    const id = idGetter(choice || {});
    if (!id) {
      continue;
    }
    entries.push({ id, picked: Boolean(choice?.[pickedField]) });
  }
  return entries;
}

function getCardChoiceId(choice) {
  return choice.card?.id || choice.id || null;
}

function getRelicChoiceId(choice) {
  return normalizeRelicId(choice.choice || choice.id || choice.TextKey || choice.title?.key || null);
}

function getAncientChoiceId(choice) {
  return normalizeRelicId(choice.TextKey || choice.choice || choice.id || choice.title?.key || null);
}

function normalizeRelicId(rawId) {
  if (!rawId) {
    return null;
  }

  let normalized = String(rawId).trim();
  if (!normalized) {
    return null;
  }

  if (normalized.endsWith(".title")) {
    normalized = normalized.slice(0, -6);
  }

  if (normalized.startsWith("RELIC.")) {
    return normalized;
  }

  if (normalized.includes(".")) {
    return normalized;
  }

  return `RELIC.${normalized}`;
}

function recordChoiceEntries(stats, entries, won, imageHint = "") {
  for (const entry of entries) {
    const current = stats.get(entry.id) || {
      id: entry.id,
      offered: 0,
      picked: 0,
      skipped: 0,
      offeredWins: 0,
      offeredLosses: 0,
      pickedWins: 0,
      pickedLosses: 0,
      skippedWins: 0,
      skippedLosses: 0,
      imageHintCounts: Object.create(null),
    };

    current.offered += 1;
    current.offeredWins += won ? 1 : 0;
    current.offeredLosses += won ? 0 : 1;

    if (entry.picked) {
      current.picked += 1;
      current.pickedWins += won ? 1 : 0;
      current.pickedLosses += won ? 0 : 1;
    } else {
      current.skipped += 1;
      current.skippedWins += won ? 1 : 0;
      current.skippedLosses += won ? 0 : 1;
    }

    recordImageHint(current, imageHint);

    stats.set(entry.id, current);
  }
}

function processPlayerSample(player, won, cardStats, relicStats) {
  updateItemStats(cardStats, extractIds(player.deck), won, getCharacterImageHint(player.character, "card"));
  updateItemStats(relicStats, extractIds(player.relics), won, getCharacterImageHint(player.character, "relic"));
}

function extractIds(items) {
  const counts = new Map();
  for (const item of items || []) {
    const itemId = item && item.id;
    if (!itemId) {
      continue;
    }
    counts.set(itemId, (counts.get(itemId) || 0) + 1);
  }
  return counts;
}

function updateItemStats(stats, counts, won, imageHint = "") {
  for (const [itemId, copies] of counts.entries()) {
    const current = stats.get(itemId) || {
      id: itemId,
      samples: 0,
      wins: 0,
      losses: 0,
      totalCopies: 0,
      imageHintCounts: Object.create(null),
    };
    current.samples += 1;
    current.totalCopies += copies;
    current.wins += won ? 1 : 0;
    current.losses += won ? 0 : 1;
    recordImageHint(current, imageHint);
    stats.set(itemId, current);
  }
}

function finalizeRows(stats, options, itemType) {
  const rows = [];
  for (const row of stats.values()) {
    if (!shouldIncludeItemRow(row.id, itemType, options)) {
      continue;
    }

    if (row.samples < options.minSamples) {
      continue;
    }

    if (!matchesSearch(row.id, options.search, itemType)) {
      continue;
    }

    const winRate = row.samples === 0 ? 0 : row.wins / row.samples;
    const averageCopies = row.samples === 0 ? 0 : row.totalCopies / row.samples;
    rows.push({
      ...row,
      winRate,
      winRatePct: winRate * 100,
      averageCopies,
      imagePathHint: pickDominantImageHint(row.imageHintCounts),
    });
  }

  return rows;
}

function finalizeOfferRows(stats, options, totalScreens, itemType) {
  const rows = [];
  for (const row of stats.values()) {
    if (!shouldIncludeItemRow(row.id, itemType, options)) {
      continue;
    }

    if (row.offered < options.minSamples) {
      continue;
    }

    if (!matchesSearch(row.id, options.search, itemType)) {
      continue;
    }

    const pickRate = row.offered === 0 ? 0 : row.picked / row.offered;
    const offerRate = totalScreens === 0 ? 0 : row.offered / totalScreens;
    const pickedWinRate = row.picked === 0 ? null : row.pickedWins / row.picked;
    const skippedWinRate = row.skipped === 0 ? null : row.skippedWins / row.skipped;

    rows.push({
      ...row,
      offerRate,
      offerRatePct: offerRate * 100,
      pickRate,
      pickRatePct: pickRate * 100,
      pickedWinRate,
      pickedWinRatePct: pickedWinRate === null ? null : pickedWinRate * 100,
      skippedWinRate,
      skippedWinRatePct: skippedWinRate === null ? null : skippedWinRate * 100,
      imagePathHint: pickDominantImageHint(row.imageHintCounts),
    });
  }

  return rows;
}

function shouldIncludeItemRow(itemId, itemType, options) {
  if (itemType === "card" && !options.includeStarterCards && isStarterCardId(itemId)) {
    return false;
  }

  return true;
}

function isStarterCardId(itemId) {
  return STARTER_CARD_IDS.has(stripKnownPrefix(String(itemId || "")).toUpperCase());
}

function matchesSearch(itemId, search, itemType) {
  if (!search) {
    return true;
  }

  const rawId = String(itemId || "");
  const strippedId = stripKnownPrefix(rawId);
  const displayName = getDisplayName(rawId, itemType);

  return [rawId, strippedId, displayName].some((value) => value.toLowerCase().includes(search));
}

function mergeItemRows(finalRows, offerRows, itemType) {
  const merged = new Map();

  for (const row of finalRows) {
    merged.set(row.id, createMergedRow(row.id, itemType, {
      samples: row.samples,
      wins: row.wins,
      losses: row.losses,
      winRate: row.winRate,
      winRatePct: row.winRatePct,
      totalCopies: row.totalCopies,
      averageCopies: row.averageCopies,
      imagePathHint: row.imagePathHint,
    }));
  }

  for (const row of offerRows) {
    const current = merged.get(row.id) || createMergedRow(row.id, itemType);
    Object.assign(current, {
      offered: row.offered,
      offerRate: row.offerRate,
      offerRatePct: row.offerRatePct,
      picked: row.picked,
      skipped: row.skipped,
      pickRate: row.pickRate,
      pickRatePct: row.pickRatePct,
      pickedWinRate: row.pickedWinRate,
      pickedWinRatePct: row.pickedWinRatePct,
      skippedWinRate: row.skippedWinRate,
      skippedWinRatePct: row.skippedWinRatePct,
      imagePathHint: current.imagePathHint || row.imagePathHint,
    });
    merged.set(row.id, current);
  }

  return Array.from(merged.values());
}

function createMergedRow(itemId, itemType, overrides = {}) {
  return {
    id: itemId,
    itemType,
    samples: null,
    wins: null,
    losses: null,
    winRate: null,
    winRatePct: null,
    totalCopies: null,
    averageCopies: null,
    offered: null,
    offerRate: null,
    offerRatePct: null,
    picked: null,
    skipped: null,
    pickRate: null,
    pickRatePct: null,
    pickedWinRate: null,
    pickedWinRatePct: null,
    skippedWinRate: null,
    skippedWinRatePct: null,
    imagePathHint: null,
    ...overrides,
  };
}

function renderSummary(result) {
  const runWinRate = result.processedFiles === 0 ? 0 : (result.wins / result.processedFiles) * 100;
  dom.processedFilesValue.textContent = `${result.processedFiles}/${result.totalFiles}`;
  dom.samplesValue.textContent = String(result.samples);
  dom.runWinRateValue.textContent = `${runWinRate.toFixed(2)}%`;
  if (dom.parseFailuresValue) {
    dom.parseFailuresValue.textContent = String(result.parseFailures.length);
  }
  dom.cardOfferScreensValue.textContent = String(result.cardOfferScreens);
  dom.relicOfferScreensValue.textContent = String(result.relicOfferScreens);

  if (result.totalFiles === 0) {
    dom.fileStatus.textContent = "No files loaded";
  } else {
    dom.fileStatus.textContent = `${result.totalFiles} files loaded`;
  }

  dom.privacyStatus.textContent = result.processedFiles > 0
    ? `${result.skippedAbandoned} abandoned runs skipped`
    : "Analysis stays in your browser";
}

function renderFailures() {
  const failures = state.currentResult ? state.currentResult.parseFailures : [];
  dom.failureList.innerHTML = "";

  if (failures.length === 0) {
    dom.failureBox.hidden = true;
    return;
  }

  for (const failure of failures.slice(0, 20)) {
    const item = document.createElement("li");
    item.textContent = `${failure.name}: ${failure.message}`;
    dom.failureList.append(item);
  }
  dom.failureBox.hidden = false;
}

function renderFloorReachChart(rows) {
  if (!dom.floorReachChart) {
    return;
  }

  const totalRuns = state.currentResult?.processedFiles || 0;
  renderLineChart(dom.floorReachChart, {
    emptyMessage: "No floor data yet. Load runs or broaden the current filters.",
    minWidth: Math.max(760, rows.length * 20),
    xMax: rows[rows.length - 1]?.floor || 1,
    yMin: 0,
    yMax: 100,
    xTickValues: rows.map((row) => row.floor).filter((floor, index, values) => shouldShowFloorLabel(floor, values[values.length - 1])),
    yTickValues: [0, 25, 50, 75, 100],
    xLabelFormatter: (value) => String(value),
    yLabelFormatter: (value) => `${value}%`,
    axisLabels: {
      x: "Floor reached",
      y: "Runs reaching floor or higher (%)",
    },
    series: [
      {
        name: "Runs reaching floor",
        color: CHART_COLORS.reachLine,
        fill: CHART_COLORS.reachArea,
        points: rows.map((row) => ({
          x: row.floor,
          y: row.reachedPct,
          tooltip: `Floor ${row.floor}\n${row.reachedRuns} of ${totalRuns} runs\n${formatPercent(row.reachedPct)} reached`,
        })),
      },
    ],
  });

  updateTableDisplay("floors", rows.length, rows.length);
}

function shouldShowFloorLabel(floor, lastFloor) {
  return floor === 1 || floor === lastFloor || floor % 5 === 0;
}

function createEmptyState(message) {
  const empty = document.createElement("p");
  empty.className = "panel-empty";
  empty.textContent = message;
  return empty;
}

function renderDeathCauseChart(rows) {
  if (!dom.deathCauseChart) {
    return;
  }

  resetChartContainer(dom.deathCauseChart);

  const sort = state.sorts.deaths;
  const sortedRows = [...rows].sort((left, right) => compareRows(left, right, sort));
  const displayState = state.tableDisplays.deaths;
  const visibleRows = sortedRows.slice(0, displayState.visibleRows);

  updateTableDisplay("deaths", sortedRows.length, visibleRows.length);

  if (sortedRows.length === 0) {
    dom.deathCauseChart.classList.add("is-empty");
    dom.deathCauseChart.append(createEmptyState("No loss causes yet for the current filters."));
    return;
  }

  for (const row of visibleRows) {
    const rowElement = document.createElement("div");
    rowElement.className = "death-bar-row";

    const label = document.createElement("div");
    label.className = "death-bar-label";
    label.append(createRunCauseCell(row));

    const track = document.createElement("div");
    track.className = "death-bar-track";
    attachTooltip(track, `${row.label}\n${row.losses} losses\n${formatPercent(row.sharePct)} of all losses\nAverage floor ${formatFixed(row.averageFloor, 1)}`);

    const fill = document.createElement("div");
    fill.className = "death-bar-fill";
    fill.style.width = `${Math.max(row.sharePct, row.sharePct > 0 ? 2 : 0)}%`;
    track.append(fill);

    const meta = document.createElement("div");
    meta.className = "death-bar-meta";
    meta.textContent = `${row.losses} | ${formatPercent(row.sharePct)}`;

    rowElement.append(label, track, meta);
    dom.deathCauseChart.append(rowElement);
  }
}

function renderHpTrajectoryChart(rows) {
  if (!dom.hpTrajectoryChart) {
    return;
  }

  renderLineChart(dom.hpTrajectoryChart, {
    emptyMessage: "Not enough HP history yet for the current filters.",
    minWidth: Math.max(660, rows.length * 13),
    xMax: rows[rows.length - 1]?.floor || 1,
    yMin: 0,
    yMax: 100,
    xTickValues: rows.map((row) => row.floor).filter((floor, index, values) => shouldShowFloorLabel(floor, values[values.length - 1])),
    yTickValues: [0, 25, 50, 75, 100],
    xLabelFormatter: (value) => String(value),
    yLabelFormatter: (value) => `${value}%`,
    axisLabels: {
      x: "Floor",
      y: "Average current HP (%)",
    },
    legend: [
      { label: "Wins", color: CHART_COLORS.wins },
      { label: "Losses", color: CHART_COLORS.losses },
    ],
    series: [
      {
        name: "Wins",
        color: CHART_COLORS.wins,
        points: rows
          .filter((row) => row.winHpPct !== null)
          .map((row) => ({
            x: row.floor,
            y: row.winHpPct,
            tooltip: `Wins\nFloor ${row.floor}\nAverage HP ${formatPercent(row.winHpPct)}\n${row.winCount} samples`,
          })),
      },
      {
        name: "Losses",
        color: CHART_COLORS.losses,
        points: rows
          .filter((row) => row.lossHpPct !== null)
          .map((row) => ({
            x: row.floor,
            y: row.lossHpPct,
            tooltip: `Losses\nFloor ${row.floor}\nAverage HP ${formatPercent(row.lossHpPct)}\n${row.lossCount} samples`,
          })),
      },
    ],
  });
}

function renderEncounterEfficiencyChart(rows) {
  if (!dom.encounterEfficiencyChart) {
    return;
  }

  const sortedRows = [...rows].sort((left, right) => right.samples - left.samples || right.efficiencyScore - left.efficiencyScore);
  renderScatterChart(dom.encounterEfficiencyChart, {
    emptyMessage: "No combat efficiency data yet for the current filters.",
    minWidth: 640,
    xMin: 0,
    xMax: Math.max(6, ...sortedRows.map((row) => Math.ceil(row.avgTurns))),
    yMin: 0,
    yMax: Math.max(8, ...sortedRows.map((row) => Math.ceil(row.avgDamage))),
    xTickValues: createLinearTicks(0, Math.max(6, ...sortedRows.map((row) => Math.ceil(row.avgTurns))), 5),
    yTickValues: createLinearTicks(0, Math.max(8, ...sortedRows.map((row) => Math.ceil(row.avgDamage))), 5),
    xLabelFormatter: (value) => String(value),
    yLabelFormatter: (value) => String(value),
    axisLabels: {
      x: "Average turns taken",
      y: "Average HP lost",
    },
    legend: [
      { label: "Monster", color: CHART_COLORS.monster },
      { label: "Elite", color: CHART_COLORS.elite },
      { label: "Boss", color: CHART_COLORS.boss },
    ],
    points: sortedRows.map((row) => ({
      x: row.avgTurns,
      y: row.avgDamage,
      r: getScatterRadius(row.samples),
      color: getEncounterScatterColor(row.roomType),
      tooltip: `${row.label}\n${row.type}\n${row.samples} samples\nAverage turns ${formatFixed(row.avgTurns, 2)}\nAverage damage ${formatFixed(row.avgDamage, 2)}\nWin rate ${formatPercent(row.winRatePct)}`,
    })),
  });
}

function renderRouteCompositionChart(rows) {
  if (!dom.routeCompositionChart) {
    return;
  }

  resetChartContainer(dom.routeCompositionChart);
  if (rows.length === 0 || rows.every((row) => row.winSamples === 0 && row.lossSamples === 0)) {
    dom.routeCompositionChart.classList.add("is-empty");
    dom.routeCompositionChart.append(createEmptyState("No route composition data yet for the current filters."));
    return;
  }

  const layout = document.createElement("div");
  layout.className = "route-pie-layout";
  layout.append(
    createRouteCompositionPieCard("Wins", rows, "winAverage", rows[0]?.winSamples || 0, "win"),
    createRouteCompositionPieCard("Losses", rows, "lossAverage", rows[0]?.lossSamples || 0, "loss"),
  );
  dom.routeCompositionChart.append(layout);
}

function createRouteCompositionPieCard(title, rows, valueKey, sampleCount, outcomeTone) {
  const card = document.createElement("section");
  card.className = `route-pie-card route-pie-card--${outcomeTone}`;

  const heading = document.createElement("div");
  heading.className = "route-pie-heading";

  const titleNode = document.createElement("h3");
  titleNode.className = "route-pie-title";
  titleNode.textContent = title;

  const meta = document.createElement("span");
  meta.className = "route-pie-meta";
  meta.textContent = `${sampleCount} runs`;

  heading.append(titleNode, meta);

  const body = document.createElement("div");
  body.className = "route-pie-body";

  const donut = document.createElement("div");
  donut.className = "route-donut";
  donut.style.background = buildRouteCompositionGradient(rows, valueKey);

  const center = document.createElement("div");
  center.className = "route-donut-center";

  const centerTitle = document.createElement("span");
  centerTitle.className = "route-donut-title";
  centerTitle.textContent = title;

  const centerValue = document.createElement("span");
  centerValue.className = "route-donut-value";
  centerValue.textContent = `${sampleCount}`;

  center.append(centerTitle, centerValue);
  donut.append(center);

  const legend = document.createElement("div");
  legend.className = "route-pie-legend";

  for (const row of rows) {
    const percent = row[valueKey] || 0;
    const legendRow = document.createElement("div");
    legendRow.className = "route-pie-legend-row";

    const legendLabel = document.createElement("div");
    legendLabel.className = "route-pie-legend-label";

    const swatch = document.createElement("span");
    swatch.className = "route-pie-swatch";
    swatch.style.background = getRouteCompositionColor(row.key);

    const labelText = document.createElement("span");
    labelText.textContent = row.label;

    legendLabel.append(swatch, labelText);

    const valueText = document.createElement("span");
    valueText.className = "route-pie-legend-value";
    valueText.textContent = formatPercent(percent);

    legendRow.append(legendLabel, valueText);
    legend.append(legendRow);
  }

  body.append(donut, legend);
  card.append(heading, body);
  return card;
}

function buildRouteCompositionGradient(rows, valueKey) {
  let progress = 0;
  const stops = [];

  for (const row of rows) {
    const value = Math.max(0, Number(row[valueKey]) || 0);
    if (value <= 0) {
      continue;
    }

    const start = progress;
    const end = Math.min(100, progress + value);
    const color = getRouteCompositionColor(row.key);
    stops.push(`${color} ${start.toFixed(2)}% ${end.toFixed(2)}%`);
    progress = end;
  }

  if (stops.length === 0) {
    return "conic-gradient(rgba(255, 255, 255, 0.06) 0% 100%)";
  }

  if (progress < 100) {
    stops.push(`rgba(255, 255, 255, 0.06) ${progress.toFixed(2)}% 100%`);
  }

  return `conic-gradient(${stops.join(", ")})`;
}

function getRouteCompositionColor(routeKey) {
  switch (routeKey) {
    case "monster":
      return CHART_COLORS.monster;
    case "elite":
      return CHART_COLORS.elite;
    case "event":
      return CHART_COLORS.event;
    case "shop":
      return CHART_COLORS.shop;
    case "rest":
      return CHART_COLORS.rest;
    default:
      return "rgba(255, 255, 255, 0.2)";
  }
}

function renderDeckShapingChart(rows) {
  if (!dom.deckShapingChart) {
    return;
  }

  resetChartContainer(dom.deckShapingChart);
  if (rows.length === 0) {
    dom.deckShapingChart.classList.add("is-empty");
    dom.deckShapingChart.append(createEmptyState("No deck shaping data yet for the current filters."));
    return;
  }

  const maxValue = Math.max(1, ...rows.flatMap((row) => [row.winAverage, row.lossAverage]));
  for (const row of rows) {
    const wrapper = document.createElement("div");
    wrapper.className = "compare-row";

    const labelRow = document.createElement("div");
    labelRow.className = "compare-label-row";

    const label = document.createElement("span");
    label.className = "compare-label";
    label.textContent = row.label;

    const meta = document.createElement("span");
    meta.className = "compare-meta";
    meta.textContent = `${row.winSamples} win samples | ${row.lossSamples} loss samples`;

    labelRow.append(label, meta);

    const stack = document.createElement("div");
    stack.className = "compare-stack";

    stack.append(createCompareTrackLine("Wins", row.winAverage, maxValue, "compare-fill--win"));
    stack.append(createCompareTrackLine("Losses", row.lossAverage, maxValue, "compare-fill--loss"));

    wrapper.append(labelRow, stack);
    dom.deckShapingChart.append(wrapper);
  }
}

function renderDamageSpikeReport(rows) {
  if (!dom.damageSpikeTableBody) {
    return;
  }

  dom.damageSpikeTableBody.innerHTML = "";
  const sortedRows = [...rows].sort((left, right) => right.avgDamage - left.avgDamage || right.maxDamage - left.maxDamage).slice(0, 12);

  if (sortedRows.length === 0) {
    const row = document.createElement("tr");
    const cell = document.createElement("td");
    cell.colSpan = 6;
    cell.textContent = "No damage spikes match the current filters";
    row.append(cell);
    dom.damageSpikeTableBody.append(row);
    return;
  }

  for (const item of sortedRows) {
    const row = document.createElement("tr");
    row.append(
      createReportCell(item.label, "text-cell-column"),
      createReportCell(item.type, "center-cell"),
      createReportCell(formatTableValue(item.samples)),
      createReportCell(formatFixed(item.avgDamage, 2)),
      createReportCell(formatTableValue(item.maxDamage)),
      createReportCell(formatPercent(item.avgDamagePct)),
    );
    dom.damageSpikeTableBody.append(row);
  }
}

function renderPickRateScatter(container, points, itemType) {
  if (!container) {
    return;
  }

  const sortedPoints = [...points].sort((left, right) => right.offered - left.offered);
  const maxAbsDelta = Math.max(5, ...sortedPoints.map((point) => Math.abs(point.winDeltaPct)));
  renderScatterChart(container, {
    emptyMessage: `No ${itemType} picks have both picked and skipped win rates yet.`,
    minWidth: 520,
    xMin: 0,
    xMax: 100,
    yMin: -maxAbsDelta,
    yMax: maxAbsDelta,
    xTickValues: [0, 25, 50, 75, 100],
    yTickValues: createSymmetricTicks(maxAbsDelta),
    xLabelFormatter: (value) => `${value}%`,
    yLabelFormatter: (value) => `${value}%`,
    axisLabels: {
      x: "Pick rate when offered (%)",
      y: "Picked win rate minus skipped win rate (%)",
    },
    zeroLineY: 0,
    points: sortedPoints.map((point) => ({
      x: point.pickRatePct,
      y: point.winDeltaPct,
      r: getScatterRadius(point.offered),
      color: itemType === "card" ? CHART_COLORS.cards : CHART_COLORS.relics,
      tooltip: {
        kind: "item",
        itemId: point.id,
        itemType,
        imageHint: point.imagePathHint,
        details: [
          `Pick rate ${formatPercent(point.pickRatePct)}`,
          `Win delta ${formatPercent(point.winDeltaPct)}`,
          `${point.offered} offers`,
          `Picked win rate ${formatPercent(point.pickedWinRatePct)}`,
          `Skipped win rate ${formatPercent(point.skippedWinRatePct)}`,
        ],
      },
    })),
  });
}

function createReportCell(value, className = "") {
  const cell = document.createElement("td");
  if (className) {
    cell.classList.add(className);
  }
  cell.textContent = String(value);
  return cell;
}

function createCompareTrackLine(label, value, maxValue, fillClassName, valueFormatter = (numericValue) => formatFixed(numericValue, 2)) {
  const wrapper = document.createElement("div");
  wrapper.className = "compare-track-line";

  const name = document.createElement("span");
  name.className = "compare-name";
  name.textContent = label;

  const track = document.createElement("div");
  track.className = "compare-track";

  const fill = document.createElement("div");
  fill.className = `compare-fill ${fillClassName}`;
  fill.style.width = `${Math.max((value / maxValue) * 100, value > 0 ? 3 : 0)}%`;
  track.append(fill);

  const text = document.createElement("span");
  text.className = "compare-value";
  text.textContent = valueFormatter(value);

  wrapper.append(name, track, text);
  return wrapper;
}

function renderTable(tableName, rows) {
  const body = getTableBody(tableName);
  const config = tableConfigs[tableName];
  body.innerHTML = "";

  const sort = state.sorts[config.sortName];
  const sortedRows = [...rows].sort((left, right) => compareRows(left, right, sort));
  const displayState = state.tableDisplays[tableName];
  const visibleRows = sortedRows.slice(0, displayState.visibleRows);

  updateTableDisplay(tableName, sortedRows.length, visibleRows.length);

  if (sortedRows.length === 0) {
    const row = document.createElement("tr");
    const cell = document.createElement("td");
    cell.colSpan = config.columnCount;
    cell.textContent = "No rows match the current filters";
    row.append(cell);
    body.append(row);
    return;
  }

  for (const item of visibleRows) {
    const row = document.createElement("tr");
    for (const column of config.columns) {
      const cell = document.createElement("td");
      if (column.key === "id") {
        cell.classList.add("item-cell-column");
      }
      if (column.cellClass) {
        cell.classList.add(column.cellClass);
      }

      if (typeof column.renderCell === "function") {
        cell.append(column.renderCell(item));
      } else {
        const value = column.render(item);
        if (value === "-") {
          cell.classList.add("is-empty");
        }
        cell.textContent = String(value);
      }

      row.append(cell);
    }
    body.append(row);
  }
}

function getTableBody(tableName) {
  switch (tableName) {
    case "cards":
      return dom.cardsTableBody;
    case "deaths":
      return dom.deathsTableBody;
    case "relics":
      return dom.relicsTableBody;
    default:
      throw new Error(`Unknown table: ${tableName}`);
  }
}

function updateTableDisplay(tableName, totalRows, visibleRows) {
  const displayState = state.tableDisplays[tableName];
  const wrap = getTableWrap(tableName);
  const footer = getTableFooter(tableName);
  const countLabel = getTableCountLabel(tableName);
  const toggleButton = getTableToggleButton(tableName);
  const showMoreButton = getTableShowMoreButton(tableName);
  const isCollapsed = displayState.collapsed && totalRows > 0;
  const itemLabel = tableName === "deaths" ? "causes" : "rows";

  if (wrap) {
    wrap.hidden = isCollapsed;
  }

  if (footer) {
    footer.hidden = isCollapsed || totalRows === 0;
  }

  if (toggleButton) {
    toggleButton.disabled = totalRows === 0;
    toggleButton.textContent = isCollapsed ? "Expand" : "Collapse";
  }

  if (countLabel) {
    countLabel.textContent = totalRows === 0
      ? ""
      : visibleRows >= totalRows
        ? `Showing all ${totalRows} ${itemLabel}`
        : `Showing ${visibleRows} of ${totalRows} ${itemLabel}`;
  }

  if (showMoreButton) {
    if (totalRows <= TABLE_INITIAL_VISIBLE_ROWS) {
      showMoreButton.hidden = true;
      return;
    }

    showMoreButton.hidden = false;
    showMoreButton.textContent = visibleRows < totalRows
      ? `Show ${Math.min(TABLE_VISIBLE_ROW_STEP, totalRows - visibleRows)} more`
      : "Show less";
  }
}

function getTableWrap(tableName) {
  switch (tableName) {
    case "floors":
      return dom.floorReachChart;
    case "cards":
      return dom.cardsTableWrap;
    case "deaths":
      return dom.deathsPanelBody;
    case "relics":
      return dom.relicsTableWrap;
    default:
      throw new Error(`Unknown table: ${tableName}`);
  }
}

function getTableFooter(tableName) {
  switch (tableName) {
    case "floors":
      return null;
    case "cards":
      return dom.cardsTableFooter;
    case "deaths":
      return dom.deathsTableFooter;
    case "relics":
      return dom.relicsTableFooter;
    default:
      throw new Error(`Unknown table: ${tableName}`);
  }
}

function getTableCountLabel(tableName) {
  switch (tableName) {
    case "floors":
      return null;
    case "cards":
      return dom.cardsTableCount;
    case "deaths":
      return dom.deathsTableCount;
    case "relics":
      return dom.relicsTableCount;
    default:
      throw new Error(`Unknown table: ${tableName}`);
  }
}

function getTableToggleButton(tableName) {
  switch (tableName) {
    case "floors":
      return dom.toggleFloorReachButton;
    case "cards":
      return dom.toggleCardsTableButton;
    case "deaths":
      return dom.toggleDeathsTableButton;
    case "relics":
      return dom.toggleRelicsTableButton;
    default:
      throw new Error(`Unknown table: ${tableName}`);
  }
}

function getTableShowMoreButton(tableName) {
  switch (tableName) {
    case "floors":
      return null;
    case "cards":
      return dom.cardsShowMoreButton;
    case "deaths":
      return dom.deathsShowMoreButton;
    case "relics":
      return dom.relicsShowMoreButton;
    default:
      throw new Error(`Unknown table: ${tableName}`);
  }
}

function toggleTableCollapsed(tableName) {
  state.tableDisplays[tableName].collapsed = !state.tableDisplays[tableName].collapsed;
  renderActiveTable(tableName);
}

function toggleVisibleRows(tableName) {
  if (!state.currentResult) {
    return;
  }

  const displayState = state.tableDisplays[tableName];
  const totalRows = getRowsForTable(tableName, state.currentResult).length;

  if (displayState.visibleRows < totalRows) {
    displayState.visibleRows = Math.min(displayState.visibleRows + TABLE_VISIBLE_ROW_STEP, totalRows);
  } else {
    displayState.visibleRows = TABLE_INITIAL_VISIBLE_ROWS;
  }

  renderActiveTable(tableName);
}

function renderActiveTable(tableName) {
  if (!state.currentResult) {
    return;
  }

  const rows = getRowsForTable(tableName, state.currentResult);

  if (tableName === "floors") {
    renderFloorReachChart(rows);
    return;
  }

  if (tableName === "deaths") {
    renderDeathCauseChart(rows);
    return;
  }

  renderTable(tableName, rows);
}

function getRowsForTable(tableName, result) {
  switch (tableName) {
    case "floors":
      return result.floorReach;
    case "cards":
      return result.cards;
    case "deaths":
      return result.deathCauses;
    case "relics":
      return result.relics;
    default:
      throw new Error(`Unknown table: ${tableName}`);
  }
}

function compareRows(left, right, sort) {
  const direction = sort.direction === "asc" ? 1 : -1;
  const leftValue = getSortValue(left, sort.key);
  const rightValue = getSortValue(right, sort.key);

  if (leftValue === null || rightValue === null) {
    if (leftValue === rightValue) {
      return compareRowFallback(left, right);
    }
    return leftValue === null ? 1 : -1;
  }

  if (typeof leftValue === "number" && typeof rightValue === "number") {
    if (leftValue !== rightValue) {
      return (leftValue - rightValue) * direction;
    }
  } else {
    const compared = String(leftValue).localeCompare(String(rightValue));
    if (compared !== 0) {
      return compared * direction;
    }
  }

  return compareRowFallback(left, right);
}

function compareRowFallback(left, right) {
  const leftBase = left.losses ?? left.samples ?? left.offered ?? 0;
  const rightBase = right.losses ?? right.samples ?? right.offered ?? 0;
  if (leftBase !== rightBase) {
    return (leftBase - rightBase) * -1;
  }
  return getRowLabel(left).localeCompare(getRowLabel(right));
}

function getSortValue(row, key) {
  if (key === "id") {
    return getDisplayName(row.id, row.itemType);
  }
  return row[key];
}

function getRowLabel(row) {
  if (row.label) {
    return row.label;
  }

  if (row.itemType === "card" || row.itemType === "relic") {
    return getDisplayName(row.id, row.itemType);
  }

  return String(row.id || "");
}

function resetChartContainer(container) {
  container.innerHTML = "";
  container.classList.remove("is-empty");
}

function renderLineChart(container, config) {
  resetChartContainer(container);
  const series = (config.series || []).filter((entry) => entry.points.length > 0);

  if (series.length === 0) {
    container.classList.add("is-empty");
    container.append(createEmptyState(config.emptyMessage));
    return;
  }

  const width = config.minWidth || 760;
  const height = 320;
  const padding = { top: 20, right: 18, bottom: 34, left: 46 };
  const chart = createSvgChartShell(width, height, config.legend || [], config.axisLabels || {});
  const { svg } = chart;
  const innerWidth = width - padding.left - padding.right;
  const innerHeight = height - padding.top - padding.bottom;
  const xScale = createLinearScale(1, config.xMax || 1, padding.left, padding.left + innerWidth);
  const yScale = createLinearScale(config.yMin, config.yMax, padding.top + innerHeight, padding.top);

  appendGridLines(svg, {
    width,
    height,
    padding,
    xTickValues: config.xTickValues || [],
    yTickValues: config.yTickValues || [],
    xScale,
    yScale,
    xLabelFormatter: config.xLabelFormatter,
    yLabelFormatter: config.yLabelFormatter,
  });

  for (const entry of series) {
    if (entry.fill && entry.points.length > 1) {
      svg.append(createSvgElement("path", {
        d: buildAreaPath(entry.points, xScale, yScale, padding.top + innerHeight),
        fill: entry.fill,
        stroke: "none",
      }));
    }

    svg.append(createSvgElement("path", {
      d: buildLinePath(entry.points, xScale, yScale),
      fill: "none",
      stroke: entry.color,
      "stroke-width": 3,
      "stroke-linecap": "round",
      "stroke-linejoin": "round",
    }));

    for (const point of entry.points) {
      const dot = createSvgElement("circle", {
        cx: xScale(point.x),
        cy: yScale(point.y),
        r: 4,
        fill: entry.color,
      });
      attachTooltip(dot, point.tooltip || `${point.x}, ${point.y}`);
      svg.append(dot);
    }
  }

  container.append(chart.shell);
}

function renderScatterChart(container, config) {
  resetChartContainer(container);
  const points = config.points || [];

  if (points.length === 0) {
    container.classList.add("is-empty");
    container.append(createEmptyState(config.emptyMessage));
    return;
  }

  const width = config.minWidth || 640;
  const height = 320;
  const padding = { top: 20, right: 18, bottom: 34, left: 46 };
  const chart = createSvgChartShell(width, height, config.legend || [], config.axisLabels || {});
  const { svg } = chart;
  const innerWidth = width - padding.left - padding.right;
  const innerHeight = height - padding.top - padding.bottom;
  const xScale = createLinearScale(config.xMin, config.xMax, padding.left, padding.left + innerWidth);
  const yScale = createLinearScale(config.yMin, config.yMax, padding.top + innerHeight, padding.top);

  appendGridLines(svg, {
    width,
    height,
    padding,
    xTickValues: config.xTickValues || [],
    yTickValues: config.yTickValues || [],
    xScale,
    yScale,
    xLabelFormatter: config.xLabelFormatter,
    yLabelFormatter: config.yLabelFormatter,
    zeroLineY: config.zeroLineY,
  });

  for (const point of points) {
    const dot = createSvgElement("circle", {
      cx: xScale(point.x),
      cy: yScale(point.y),
      r: point.r || 5,
      fill: point.color || CHART_COLORS.cards,
      opacity: 0.85,
    });
    dot.classList.add("scatter-dot");
    dot.style.setProperty("--dot-glow", point.color || CHART_COLORS.cards);
    dot.addEventListener("mouseenter", () => setScatterDotHovered(dot, true));
    dot.addEventListener("mouseleave", () => setScatterDotHovered(dot, false));
    attachTooltip(dot, point.tooltip || `${point.x}, ${point.y}`);
    svg.append(dot);
  }

  container.append(chart.shell);
}

function createSvgChartShell(width, height, legendItems, axisLabels = {}) {
  const shell = document.createElement("div");
  shell.className = "chart-shell";

  if (legendItems.length > 0) {
    const legend = document.createElement("div");
    legend.className = "chart-legend";
    for (const item of legendItems) {
      const legendItem = document.createElement("div");
      legendItem.className = "legend-item";

      const swatch = document.createElement("span");
      swatch.className = "legend-swatch";
      swatch.style.background = item.color;

      const label = document.createElement("span");
      label.textContent = item.label;

      legendItem.append(swatch, label);
      legend.append(legendItem);
    }
    shell.append(legend);
  }

  const scroller = document.createElement("div");
  scroller.className = "chart-scroller";

  const svg = createSvgElement("svg", {
    class: "svg-chart",
    width,
    height,
    viewBox: `0 0 ${width} ${height}`,
    preserveAspectRatio: "xMidYMid meet",
  });
  svg.style.width = "100%";
  svg.style.minWidth = `${width}px`;
  svg.style.height = `${height}px`;

  scroller.append(svg);
  shell.append(scroller);

  if (axisLabels.x || axisLabels.y) {
    const footer = document.createElement("div");
    footer.className = "chart-axis-footer";

    const xLabel = document.createElement("span");
    xLabel.className = "chart-axis-label";
    xLabel.textContent = `X axis: ${axisLabels.x || ""}`;

    const yLabel = document.createElement("span");
    yLabel.className = "chart-axis-label";
    yLabel.textContent = `Y axis: ${axisLabels.y || ""}`;

    footer.append(xLabel, "|",  yLabel);
    shell.append(footer);
  }

  return { shell, svg };
}

function appendGridLines(svg, config) {
  const { width, height, padding, xTickValues, yTickValues, xScale, yScale, xLabelFormatter, yLabelFormatter, zeroLineY } = config;
  const chartRight = width - padding.right;
  const chartBottom = height - padding.bottom;

  for (const tick of yTickValues) {
    const y = yScale(tick);
    svg.append(createSvgElement("line", {
      x1: padding.left,
      y1: y,
      x2: chartRight,
      y2: y,
      stroke: "rgba(154, 179, 214, 0.12)",
      "stroke-width": 1,
    }));
    svg.append(createSvgElement("text", {
      x: padding.left - 10,
      y: y + 4,
      fill: "#98a7bd",
      "font-family": "IBM Plex Mono, monospace",
      "font-size": 10,
      "text-anchor": "end",
    }, yLabelFormatter ? yLabelFormatter(tick) : String(tick)));
  }

  for (const tick of xTickValues) {
    const x = xScale(tick);
    svg.append(createSvgElement("line", {
      x1: x,
      y1: padding.top,
      x2: x,
      y2: chartBottom,
      stroke: "rgba(154, 179, 214, 0.08)",
      "stroke-width": 1,
    }));
    svg.append(createSvgElement("text", {
      x,
      y: chartBottom + 18,
      fill: "#98a7bd",
      "font-family": "IBM Plex Mono, monospace",
      "font-size": 10,
      "text-anchor": "middle",
    }, xLabelFormatter ? xLabelFormatter(tick) : String(tick)));
  }

  if (zeroLineY !== undefined && zeroLineY !== null && zeroLineY >= config.yTickValues[0] && zeroLineY <= config.yTickValues[config.yTickValues.length - 1]) {
    const y = yScale(zeroLineY);
    svg.append(createSvgElement("line", {
      x1: padding.left,
      y1: y,
      x2: chartRight,
      y2: y,
      stroke: "rgba(255, 124, 120, 0.28)",
      "stroke-width": 1.5,
      "stroke-dasharray": "4 4",
    }));
  }
}

function createLinearScale(domainMin, domainMax, rangeMin, rangeMax) {
  const safeMax = domainMax === domainMin ? domainMin + 1 : domainMax;
  return (value) => {
    const ratio = (value - domainMin) / (safeMax - domainMin);
    return rangeMin + ratio * (rangeMax - rangeMin);
  };
}

function buildLinePath(points, xScale, yScale) {
  return points
    .map((point, index) => `${index === 0 ? "M" : "L"}${xScale(point.x).toFixed(2)} ${yScale(point.y).toFixed(2)}`)
    .join(" ");
}

function buildAreaPath(points, xScale, yScale, baselineY) {
  if (points.length === 0) {
    return "";
  }

  const startX = xScale(points[0].x).toFixed(2);
  const endX = xScale(points[points.length - 1].x).toFixed(2);
  const linePath = buildLinePath(points, xScale, yScale);
  return `${linePath} L${endX} ${baselineY.toFixed(2)} L${startX} ${baselineY.toFixed(2)} Z`;
}

function createSvgElement(tagName, attributes, textContent = "") {
  const element = document.createElementNS("http://www.w3.org/2000/svg", tagName);
  for (const [key, value] of Object.entries(attributes || {})) {
    element.setAttribute(key, String(value));
  }
  if (textContent !== undefined && textContent !== null && textContent !== "") {
    element.textContent = textContent;
  }
  return element;
}

function createLinearTicks(minValue, maxValue, count) {
  if (count <= 1) {
    return [minValue, maxValue];
  }

  const ticks = [];
  const step = (maxValue - minValue) / (count - 1);
  for (let index = 0; index < count; index += 1) {
    ticks.push(Number((minValue + step * index).toFixed(2)));
  }
  return ticks;
}

function createSymmetricTicks(maxAbsValue) {
  const roundedMax = Number(maxAbsValue.toFixed(2));
  return [-roundedMax, -(roundedMax / 2), 0, roundedMax / 2, roundedMax].map((value) => Number(value.toFixed(2)));
}

function getScatterRadius(samples) {
  return Math.max(4, Math.min(9, 3 + Math.sqrt(samples || 1)));
}

function getEncounterScatterColor(roomType) {
  switch (roomType) {
    case "elite":
      return CHART_COLORS.elite;
    case "boss":
      return CHART_COLORS.boss;
    default:
      return CHART_COLORS.monster;
  }
}

function getRoomDisplayName(roomId, roomType) {
  if (!roomId) {
    return formatRoomType(roomType);
  }

  if (roomType === "event") {
    return getRunCauseDisplayName(roomId, "event");
  }

  if (COMBAT_ROOM_TYPES.has(roomType)) {
    return getRunCauseDisplayName(roomId, "encounter");
  }

  return formatIdentifierLabel(roomId);
}

function formatRoomType(roomType) {
  switch (roomType) {
    case "monster":
      return "Monster";
    case "elite":
      return "Elite";
    case "boss":
      return "Boss";
    case "event":
      return "Event";
    case "rest_site":
      return "Rest";
    default:
      return formatIdentifierLabel(roomType);
  }
}

function toFiniteNumber(value) {
  const numeric = Number(value);
  return Number.isFinite(numeric) ? numeric : 0;
}

function formatPercent(value) {
  return value === null ? "-" : `${value.toFixed(2)}%`;
}

function formatFixed(value, digits = 2) {
  return value === null ? "-" : value.toFixed(digits);
}

function formatTableValue(value) {
  return value === null ? "-" : String(value);
}

function createItemCell(itemId, itemType, imageHint = "") {
  const wrapper = document.createElement("div");
  wrapper.className = "item-cell";
  attachTooltip(wrapper, { kind: "item", itemId, itemType, imageHint });

  const iconShell = document.createElement("span");
  iconShell.className = `item-icon-shell item-icon-shell--${itemType}`;

  const icon = document.createElement("img");
  icon.className = "item-icon";
  icon.alt = "";
  icon.loading = "lazy";
  icon.decoding = "async";
  icon.hidden = true;

  const label = document.createElement("span");
  label.className = "item-label";
  label.textContent = getDisplayName(itemId, itemType);

  iconShell.append(icon);
  wrapper.append(iconShell, label);
  void applyItemImage(icon, iconShell, itemId, itemType, resolveImageHint(imageHint, itemType));

  return wrapper;
}

function createTextCell(text) {
  const label = document.createElement("span");
  label.className = "text-cell-label";
  label.textContent = text;
  return label;
}

function createRunCauseCell(row) {
  const wrapper = document.createElement("div");
  wrapper.className = "item-cell cause-cell";

  const iconShell = document.createElement("span");
  iconShell.className = `item-icon-shell cause-icon-shell cause-icon-shell--${row.causeKind || "unknown"}`;

  const icon = document.createElement("img");
  icon.className = "item-icon";
  icon.alt = "";
  icon.loading = "lazy";
  icon.decoding = "async";
  icon.hidden = true;

  const label = document.createElement("span");
  label.className = "item-label";
  label.textContent = row.label;

  iconShell.append(icon);
  wrapper.append(iconShell, label);

  if (row.causeKind === "encounter") {
    void applyRunCauseImage(icon, iconShell, row.id);
  } else {
    iconShell.classList.add("is-missing");
  }

  return wrapper;
}

function attachTooltip(element, tooltipContent) {
  const normalized = normalizeTooltipContent(tooltipContent);
  if (!normalized) {
    return;
  }

  tooltipRegistry.set(element, normalized);
  element.addEventListener("mouseenter", showHoverTooltip);
  element.addEventListener("mousemove", moveHoverTooltip);
  element.addEventListener("mouseleave", hideHoverTooltip);
}

async function applyRunCauseImage(icon, iconShell, causeId) {
  const imagePath = await resolveMonsterImagePath(causeId);
  if (!icon.isConnected) {
    return;
  }

  if (!imagePath) {
    iconShell.classList.add("is-missing");
    icon.hidden = true;
    return;
  }

  icon.src = imagePath;
  icon.hidden = false;
}

async function applyItemImage(icon, iconShell, itemId, itemType, imageHint = "") {
  const imagePath = await resolveItemImagePath(itemId, itemType, imageHint);
  if (!icon.isConnected) {
    return;
  }

  if (!imagePath) {
    iconShell.classList.add("is-missing");
    icon.hidden = true;
    return;
  }

  icon.src = imagePath;
  icon.hidden = false;
}

function resolveItemImagePath(itemId, itemType, imageHint = "") {
  const cache = itemType === "card"
    ? displayMetadata.cardImagePathPromises
    : displayMetadata.relicImagePathPromises;
  const cacheKey = `${String(itemId || "")}::${imageHint}`;

  if (cache.has(cacheKey)) {
    return cache.get(cacheKey);
  }

  const promise = Promise.resolve(selectBestAssetPath(itemId, itemType, imageHint));

  cache.set(cacheKey, promise);
  return promise;
}

function selectBestAssetPath(itemId, itemType, imageHint = "") {
  const slug = toAssetSlug(itemId);
  const manifestGroup = itemType === "card"
    ? displayMetadata.assetManifest.cards
    : displayMetadata.assetManifest.relics;

  const candidatePaths = [];
  const candidateKeys = new Set([slug]);

  if (itemType === "card" && CARD_IMAGE_ALIASES[slug]) {
    for (const alias of CARD_IMAGE_ALIASES[slug]) {
      candidateKeys.add(alias);
    }
  }

  for (const key of candidateKeys) {
    for (const path of manifestGroup[key] || []) {
      candidatePaths.push(path);
    }
  }

  if (candidatePaths.length === 0) {
    for (const [key, paths] of Object.entries(manifestGroup)) {
      if (!key.startsWith(`${slug}_`)) {
        continue;
      }
      for (const path of paths) {
        candidatePaths.push(path);
      }
    }
  }

  if (candidatePaths.length === 0) {
    return null;
  }

  const uniquePaths = [...new Set(candidatePaths)];
  uniquePaths.sort((left, right) => compareAssetPaths(left, right, imageHint));
  return uniquePaths[0] || null;
}

function resolveMonsterImagePath(causeId) {
  const cacheKey = String(causeId || "");
  if (displayMetadata.monsterImagePathPromises.has(cacheKey)) {
    return displayMetadata.monsterImagePathPromises.get(cacheKey);
  }

  const promise = Promise.resolve(selectBestMonsterAssetPath(causeId));
  displayMetadata.monsterImagePathPromises.set(cacheKey, promise);
  return promise;
}

function selectBestMonsterAssetPath(causeId) {
  const manifest = displayMetadata.bossManifest || {};
  const candidates = getMonsterManifestCandidates(causeId);

  for (const candidate of candidates) {
    for (const key of [candidate, `${candidate}_boss`]) {
      const directMatch = manifest[key];
      if (Array.isArray(directMatch) && directMatch.length > 0) {
        return directMatch[0];
      }
    }
  }

  const fallbackKey = inferGenericCauseImageKey(causeId);
  return manifest[fallbackKey]?.[0] || null;
}

function getMonsterManifestCandidates(causeId) {
  const rawId = stripPrefix(String(causeId || ""), ENCOUNTER_PREFIX).toLowerCase();
  if (!rawId) {
    return [];
  }

  const genericTokens = new Set(["encounter", "fight", "weak", "hard", "elite", "boss", "bosses", "phase", "room"]);
  const candidates = new Set();
  const normalized = rawId.replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "");
  const tokens = normalized.split("_").filter(Boolean);

  const addCandidate = (value) => {
    const candidate = String(value || "").replace(/_+/g, "_").replace(/^_+|_+$/g, "");
    if (!candidate) {
      return;
    }

    candidates.add(candidate);
    if (candidate.endsWith("ies") && candidate.length > 3) {
      candidates.add(`${candidate.slice(0, -3)}y`);
    }
    if (candidate.endsWith("s") && candidate.length > 3) {
      candidates.add(candidate.slice(0, -1));
    }
  };

  addCandidate(normalized);

  const trimmedTokens = [...tokens];
  while (trimmedTokens.length > 1 && genericTokens.has(trimmedTokens[trimmedTokens.length - 1])) {
    trimmedTokens.pop();
    addCandidate(trimmedTokens.join("_"));
  }

  addCandidate(trimmedTokens.join("_"));

  for (const part of trimmedTokens.join("_").split("_and_")) {
    addCandidate(part);
  }

  for (const token of trimmedTokens) {
    if (!genericTokens.has(token) && token.length > 3) {
      addCandidate(token);
    }
  }

  return [...candidates];
}

function scoreMonsterManifestKey(key, candidates) {
  let bestScore = Number.POSITIVE_INFINITY;

  for (let index = 0; index < candidates.length; index += 1) {
    const candidate = candidates[index];
    if (key === candidate) {
      return index;
    }

    if (key.includes(candidate) || candidate.includes(key)) {
      bestScore = Math.min(bestScore, 25 + Math.abs(key.length - candidate.length) + index);
    }

    const candidateTokens = new Set(candidate.split("_").filter(Boolean));
    const keyTokens = key.split("_").filter(Boolean);
    if (keyTokens.length > 0 && keyTokens.every((token) => candidateTokens.has(token))) {
      bestScore = Math.min(bestScore, 50 + Math.max(0, candidateTokens.size - keyTokens.length) + index);
    }
  }

  return bestScore;
}

function inferGenericCauseImageKey(causeId) {
  const rawId = stripPrefix(String(causeId || ""), ENCOUNTER_PREFIX).toLowerCase();
  return rawId.includes("elite") ? "elite" : "monster";
}

function setScatterDotHovered(dot, isHovered) {
  dot.classList.toggle("is-hovered", isHovered);
}

function compareAssetPaths(left, right, imageHint) {
  const scoreDifference = scoreAssetPath(left, imageHint) - scoreAssetPath(right, imageHint);
  if (scoreDifference !== 0) {
    return scoreDifference;
  }

  if (left.length !== right.length) {
    return left.length - right.length;
  }

  return left.localeCompare(right);
}

function scoreAssetPath(path, imageHint) {
  let score = 0;
  const normalizedPath = String(path || "").toLowerCase();
  if (normalizedPath.includes("/beta/")) {
    score += 10;
  }

  if (imageHint) {
    const normalizedHint = imageHint.toLowerCase();
    if (normalizedPath.includes(`/${normalizedHint}/`) || normalizedPath.endsWith(`_${normalizedHint}.png`)) {
      score -= 20;
    }
  }

  return score;
}

function getDisplayName(itemId, itemType) {
  const rawId = String(itemId || "");
  const strippedId = stripKnownPrefix(rawId);
  const titleLookup = itemType === "card" ? displayMetadata.cardTitles : displayMetadata.relicTitles;
  return titleLookup[strippedId] || strippedId;
}

function getRunCauseDisplayName(causeId, causeKind) {
  const rawId = String(causeId || "");
  const strippedId = causeKind === "event"
    ? stripPrefix(rawId, EVENT_PREFIX)
    : stripPrefix(rawId, ENCOUNTER_PREFIX);
  const titleLookup = causeKind === "event" ? displayMetadata.eventTitles : displayMetadata.encounterTitles;
  return titleLookup[strippedId] || formatIdentifierLabel(strippedId);
}

async function showHoverTooltip(event) {
  if (!dom.hoverTooltip) {
    return;
  }

  const tooltipContent = tooltipRegistry.get(event.currentTarget);
  if (!tooltipContent) {
    return;
  }

  const requestId = ++hoverTooltipRequestId;
  await renderHoverTooltipContent(tooltipContent, requestId);
  if (requestId !== hoverTooltipRequestId) {
    return;
  }

  dom.hoverTooltip.hidden = false;
  dom.hoverTooltip.classList.add("is-visible");
  positionHoverTooltip(event.clientX, event.clientY);
}

function moveHoverTooltip(event) {
  if (!dom.hoverTooltip || dom.hoverTooltip.hidden) {
    return;
  }

  positionHoverTooltip(event.clientX, event.clientY);
}

function hideHoverTooltip() {
  if (!dom.hoverTooltip) {
    return;
  }

  hoverTooltipRequestId += 1;
  dom.hoverTooltip.hidden = true;
  dom.hoverTooltip.classList.remove("is-visible");
  dom.hoverTooltip.replaceChildren();
}

function positionHoverTooltip(clientX, clientY) {
  const offset = 18;
  const viewportPadding = 14;
  const tooltipRect = dom.hoverTooltip.getBoundingClientRect();
  const left = Math.min(clientX + offset, window.innerWidth - tooltipRect.width - viewportPadding);
  const top = Math.min(clientY + offset, window.innerHeight - tooltipRect.height - viewportPadding);

  dom.hoverTooltip.style.left = `${Math.max(viewportPadding, left)}px`;
  dom.hoverTooltip.style.top = `${Math.max(viewportPadding, top)}px`;
}

function normalizeTooltipContent(tooltipContent) {
  if (!tooltipContent) {
    return null;
  }

  if (typeof tooltipContent === "string") {
    return tooltipContent ? { kind: "text", text: tooltipContent } : null;
  }

  if (tooltipContent.kind === "text" && !tooltipContent.text) {
    return null;
  }

  if (tooltipContent.kind === "item" && !tooltipContent.itemId) {
    return null;
  }

  return tooltipContent;
}

async function renderHoverTooltipContent(tooltipContent, requestId) {
  const contentNode = tooltipContent.kind === "item"
    ? await createItemTooltipCard(tooltipContent)
    : createTextTooltipNode(tooltipContent.text || "");

  if (requestId !== hoverTooltipRequestId || !dom.hoverTooltip) {
    return;
  }

  dom.hoverTooltip.replaceChildren(contentNode);
}

async function createItemTooltipCard(tooltipContent) {
  const itemId = tooltipContent.itemId;
  const itemType = tooltipContent.itemType;
  const wrapper = document.createElement("div");
  wrapper.className = "tooltip-card";

  const media = document.createElement("div");
  media.className = "tooltip-media";

  const imagePath = await resolveItemImagePath(itemId, itemType, resolveImageHint(tooltipContent.imageHint, itemType));
  if (imagePath) {
    const image = document.createElement("img");
    image.className = "tooltip-media";
    image.alt = "";
    image.decoding = "async";
    image.src = imagePath;
    wrapper.append(image);
  } else {
    wrapper.append(media);
  }

  const body = document.createElement("div");
  body.className = "tooltip-body";

  const title = document.createElement("strong");
  title.className = "tooltip-title";
  title.textContent = getDisplayName(itemId, itemType);

  const copy = document.createElement("div");
  copy.className = "tooltip-copy";
  copy.textContent = getItemDescription(itemId, itemType) || "No description available.";

  body.append(title, copy);

  if (Array.isArray(tooltipContent.details) && tooltipContent.details.length > 0) {
    const details = document.createElement("div");
    details.className = "tooltip-details";
    for (const line of tooltipContent.details) {
      if (!line) {
        continue;
      }

      const detail = document.createElement("div");
      detail.className = "tooltip-detail-line";
      detail.textContent = line;
      details.append(detail);
    }
    body.append(details);
  }

  wrapper.append(body);
  return wrapper;
}

function createTextTooltipNode(text) {
  const copy = document.createElement("div");
  copy.className = "tooltip-copy";
  copy.textContent = text;
  return copy;
}

function getItemDescription(itemId, itemType) {
  const rawId = String(itemId || "");
  const strippedId = stripKnownPrefix(rawId);
  const descriptionLookup = itemType === "card" ? displayMetadata.cardDescriptions : displayMetadata.relicDescriptions;
  return sanitizeTooltipText(descriptionLookup[strippedId] || "");
}

function recordImageHint(row, imageHint) {
  if (!imageHint) {
    return;
  }

  row.imageHintCounts[imageHint] = (row.imageHintCounts[imageHint] || 0) + 1;
}

function pickDominantImageHint(imageHintCounts) {
  let bestHint = "";
  let bestCount = -1;

  for (const [hint, count] of Object.entries(imageHintCounts || {})) {
    if (count > bestCount) {
      bestHint = hint;
      bestCount = count;
    }
  }

  return bestHint;
}

function getActiveCharacterImageHint(itemType) {
  const selectedCharacter = stripPrefix(String(dom.characterSelect?.value || ""), CHARACTER_PREFIX).toLowerCase();
  if (!selectedCharacter || selectedCharacter === "all") {
    return "";
  }

  const hintLookup = itemType === "card" ? CHARACTER_CARD_IMAGE_HINTS : CHARACTER_RELIC_IMAGE_HINTS;
  return hintLookup[selectedCharacter] || "";
}

function getCharacterImageHint(characterId, itemType) {
  const normalizedCharacter = stripPrefix(String(characterId || ""), CHARACTER_PREFIX).toLowerCase();
  if (!normalizedCharacter) {
    return "";
  }

  const hintLookup = itemType === "card" ? CHARACTER_CARD_IMAGE_HINTS : CHARACTER_RELIC_IMAGE_HINTS;
  return hintLookup[normalizedCharacter] || "";
}

function resolveImageHint(imageHint, itemType) {
  return imageHint || getActiveCharacterImageHint(itemType);
}

function normalizeAssetManifest(assetManifest) {
  return {
    cards: normalizeAssetLookup(assetManifest?.cards),
    relics: normalizeAssetLookup(assetManifest?.relics),
  };
}

function normalizeAssetLookup(assetLookup) {
  const normalized = Object.create(null);

  for (const [key, paths] of Object.entries(assetLookup || {})) {
    normalized[String(key || "").toLowerCase()] = Array.isArray(paths)
      ? paths.map((path) => normalizeAssetPath(path)).filter(Boolean)
      : [];
  }

  return normalized;
}

function normalizeAssetPath(path) {
  const normalized = String(path || "").replaceAll("\\", "/").trim();
  return normalized || null;
}

function sanitizeTooltipText(text) {
  return String(text || "")
    .replace(/\[(?:\/?)[^\]]+\]/g, "")
    .replace(/\r/g, "")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function formatCharacterName(characterId) {
  const strippedId = String(characterId || "").startsWith(CHARACTER_PREFIX)
    ? String(characterId).slice(CHARACTER_PREFIX.length)
    : String(characterId || "");

  return strippedId
    .toLowerCase()
    .split("_")
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

function stripKnownPrefix(itemId) {
  return stripPrefix(stripPrefix(itemId, CARD_PREFIX), RELIC_PREFIX);
}

function stripPrefix(value, prefix) {
  return value.startsWith(prefix) ? value.slice(prefix.length) : value;
}

function formatIdentifierLabel(value) {
  return String(value || "")
    .replaceAll(".", "_")
    .toLowerCase()
    .split("_")
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

function toAssetSlug(itemId) {
  return stripKnownPrefix(String(itemId || "")).toLowerCase();
}

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function downloadCurrentCsv(kind) {
  if (!state.currentResult) {
    return;
  }

  const csvConfig = getCsvConfig(kind, state.currentResult);
  const rows = csvConfig.rows;
  const sort = state.sorts[csvConfig.sortName];
  const sortedRows = [...rows].sort((left, right) => compareRows(left, right, sort));
  const csvRows = [csvConfig.headers, ...sortedRows.map(csvConfig.mapRow)];

  const csvText = csvRows.map((row) => row.map(csvEscape).join(",")).join("\n");
  const blob = new Blob([csvText], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = csvConfig.filename;
  document.body.append(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function getCsvConfig(kind, result) {
  switch (kind) {
    case "cards":
      return {
        rows: result.cards,
        sortName: "cards",
        filename: "cards_analysis.csv",
        headers: ["id", "display_name", "samples", "wins", "losses", "win_rate", "win_rate_pct", "total_copies", "average_copies", "offered", "offer_rate_pct", "picked", "skipped", "pick_rate_pct", "picked_win_rate_pct", "skipped_win_rate_pct"],
        mapRow: (row) => [
          row.id,
          getDisplayName(row.id, row.itemType),
          row.samples ?? "",
          row.wins ?? "",
          row.losses ?? "",
          row.winRate === null ? "" : row.winRate.toFixed(4),
          row.winRatePct === null ? "" : row.winRatePct.toFixed(2),
          row.totalCopies ?? "",
          row.averageCopies === null ? "" : row.averageCopies.toFixed(2),
          row.offered ?? "",
          row.offerRatePct === null ? "" : row.offerRatePct.toFixed(2),
          row.picked ?? "",
          row.skipped ?? "",
          row.pickRatePct === null ? "" : row.pickRatePct.toFixed(2),
          row.pickedWinRatePct === null ? "" : row.pickedWinRatePct.toFixed(2),
          row.skippedWinRatePct === null ? "" : row.skippedWinRatePct.toFixed(2),
        ],
      };
    case "relics":
      return {
        rows: result.relics,
        sortName: "relics",
        filename: "relics_analysis.csv",
        headers: ["id", "display_name", "samples", "wins", "losses", "win_rate", "win_rate_pct", "total_copies", "average_copies", "offered", "offer_rate_pct", "picked", "skipped", "pick_rate_pct", "picked_win_rate_pct", "skipped_win_rate_pct"],
        mapRow: (row) => [
          row.id,
          getDisplayName(row.id, row.itemType),
          row.samples ?? "",
          row.wins ?? "",
          row.losses ?? "",
          row.winRate === null ? "" : row.winRate.toFixed(4),
          row.winRatePct === null ? "" : row.winRatePct.toFixed(2),
          row.totalCopies ?? "",
          row.averageCopies === null ? "" : row.averageCopies.toFixed(2),
          row.offered ?? "",
          row.offerRatePct === null ? "" : row.offerRatePct.toFixed(2),
          row.picked ?? "",
          row.skipped ?? "",
          row.pickRatePct === null ? "" : row.pickRatePct.toFixed(2),
          row.pickedWinRatePct === null ? "" : row.pickedWinRatePct.toFixed(2),
          row.skippedWinRatePct === null ? "" : row.skippedWinRatePct.toFixed(2),
        ],
      };
    default:
      throw new Error(`Unknown CSV kind: ${kind}`);
  }
}

function csvEscape(value) {
  const text = String(value);
  if (text.includes(",") || text.includes('"') || text.includes("\n")) {
    return `"${text.replaceAll('"', '""')}"`;
  }
  return text;
}

void init();