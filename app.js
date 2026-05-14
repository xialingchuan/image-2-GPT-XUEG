const state = {
  topFiles: [],
  topBackFiles: [],
  bottomFiles: [],
  bottomBackFiles: [],
  modelFiles: [],
  fitFiles: [],
  outfitFiles: [],
  modelBgFiles: [],
  detailFiles: [],
  dressFiles: [],
  uploadedUrls: {
    top: [],
    topBack: [],
    bottom: [],
    bottomBack: [],
    model: [],
    fit: [],
    outfit: [],
    modelBg: [],
    detail: [],
    dress: [],
  },
  taskId: "",
  batchTaskIds: [],
  renderedResultKeys: new Set(),
  resultFiles: [],
  latestBatchTaskIds: [],
  anchorTaskId: "",
  batchResultFilter: "all",
  batchResultItems: [],
};

const el = {
  apiKey: document.getElementById("apiKey"),
  createTaskUrl: document.getElementById("createTaskUrl"),
  queryTaskUrl: document.getElementById("queryTaskUrl"),
  uploadApiUrl: document.getElementById("uploadApiUrl"),
  uploadMethodSelect: document.getElementById("uploadMethodSelect"),
  uploadBodyModeSelect: document.getElementById("uploadBodyModeSelect"),
  uploadFieldNameInput: document.getElementById("uploadFieldNameInput"),
  uploadUrlFieldInput: document.getElementById("uploadUrlFieldInput"),
  saveConfigBtn: document.getElementById("saveConfigBtn"),
  diagnoseBtn: document.getElementById("diagnoseBtn"),
  fixApiPathBtn: document.getElementById("fixApiPathBtn"),
  topImageInput: document.getElementById("topImageInput"),
  topBackImageInput: document.getElementById("topBackImageInput"),
  bottomImageInput: document.getElementById("bottomImageInput"),
  bottomBackImageInput: document.getElementById("bottomBackImageInput"),
  modelImageInput: document.getElementById("modelImageInput"),
  fitImageInput: document.getElementById("fitImageInput"),
  outfitImageInput: document.getElementById("outfitImageInput"),
  modelBgImageInput: document.getElementById("modelBgImageInput"),
  detailImageInput: document.getElementById("detailImageInput"),
  garmentCategorySelect: document.getElementById("garmentCategorySelect"),
  dressImageInput: document.getElementById("dressImageInput"),
  dressUploadGroup: document.getElementById("dressUploadGroup"),
  imageList: document.getElementById("imageList"),
  thumbGrid: document.getElementById("thumbGrid"),
  totalCountHint: document.getElementById("totalCountHint"),
  uploadAllBtn: document.getElementById("uploadAllBtn"),
  clearBtn: document.getElementById("clearBtn"),
  skuInput: document.getElementById("skuInput"),
  presetSelect: document.getElementById("presetSelect"),
  modelShotCountWrap: document.getElementById("modelShotCountWrap"),
  modelShotCountInput: document.getElementById("modelShotCountInput"),
  detailSixPanel: document.getElementById("detailSixPanel"),
  detailPart2Input: document.getElementById("detailPart2Input"),
  detailPart3Input: document.getElementById("detailPart3Input"),
  detailPart2QuickSelect: document.getElementById("detailPart2QuickSelect"),
  detailPart3QuickSelect: document.getElementById("detailPart3QuickSelect"),
  outfitSuggestionLevelSelect: document.getElementById("outfitSuggestionLevelSelect"),
  baseSizeInput: document.getElementById("baseSizeInput"),
  sizeTemplateTypeSelect: document.getElementById("sizeTemplateTypeSelect"),
  sizeTableJsonInput: document.getElementById("sizeTableJsonInput"),
  detailTemplateJsonInput: document.getElementById("detailTemplateJsonInput"),
  sizeImageInput: document.getElementById("sizeImageInput"),
  sizeThumb: document.getElementById("sizeThumb"),
  uploadSizeGuideBtn: document.getElementById("uploadSizeGuideBtn"),
  sizeGuideUploadUrl: document.getElementById("sizeGuideUploadUrl"),
  fillSizeTableFromGuideBtn: document.getElementById("fillSizeTableFromGuideBtn"),
  createDetailSixBtn: document.getElementById("createDetailSixBtn"),
  channelSelect: document.getElementById("channelSelect"),
  styleSelect: document.getElementById("styleSelect"),
  modelMoodSelect: document.getElementById("modelMoodSelect"),
  outdoorRealismSelect: document.getElementById("outdoorRealismSelect"),
  applyOutdoorCommercialPresetBtn: document.getElementById("applyOutdoorCommercialPresetBtn"),
  sellingPointsInput: document.getElementById("sellingPointsInput"),
  consistencyLockSelect: document.getElementById("consistencyLockSelect"),
  autoConsistencyModeSelect: document.getElementById("autoConsistencyModeSelect"),
  fiveAnchorLockSelect: document.getElementById("fiveAnchorLockSelect"),
  anchorManualConfirmSelect: document.getElementById("anchorManualConfirmSelect"),
  fiveAutoRetrySelect: document.getElementById("fiveAutoRetrySelect"),
  anchorRetryLimitInput: document.getElementById("anchorRetryLimitInput"),
  autoShapeTemplateSelect: document.getElementById("autoShapeTemplateSelect"),
  colorAnchorInput: document.getElementById("colorAnchorInput"),
  materialAnchorInput: document.getElementById("materialAnchorInput"),
  negativeInput: document.getElementById("negativeInput"),
  fitPresetSelect: document.getElementById("fitPresetSelect"),
  dressFitSelect: document.getElementById("dressFitSelect"),
  dressLengthSelect: document.getElementById("dressLengthSelect"),
  dressWaistlineSelect: document.getElementById("dressWaistlineSelect"),
  topFitSelect: document.getElementById("topFitSelect"),
  shoulderLineSelect: document.getElementById("shoulderLineSelect"),
  topLengthSelect: document.getElementById("topLengthSelect"),
  pantsFitSelect: document.getElementById("pantsFitSelect"),
  pantsLengthSelect: document.getElementById("pantsLengthSelect"),
  waistTypeSelect: document.getElementById("waistTypeSelect"),
  composePromptBtn: document.getElementById("composePromptBtn"),
  intentSummary: document.getElementById("intentSummary"),
  promptInput: document.getElementById("promptInput"),
  ratioSelect: document.getElementById("ratioSelect"),
  resolutionSelect: document.getElementById("resolutionSelect"),
  callbackUrl: document.getElementById("callbackUrl"),
  createTaskBtn: document.getElementById("createTaskBtn"),
  createBatchBtn: document.getElementById("createBatchBtn"),
  pollTaskBtn: document.getElementById("pollTaskBtn"),
  logoutBtn: document.getElementById("logoutBtn"),
  adminLink: document.getElementById("adminLink"),
  basicModeBtn: document.getElementById("basicModeBtn"),
  proModeBtn: document.getElementById("proModeBtn"),
  batchResultBox: document.getElementById("batchResultBox"),
  batchFilterAllBtn: document.getElementById("batchFilterAllBtn"),
  batchFilterAnchorBtn: document.getElementById("batchFilterAnchorBtn"),
  batchFilterFailedBtn: document.getElementById("batchFilterFailedBtn"),
  logBox: document.getElementById("logBox"),
  payloadPreview: document.getElementById("payloadPreview"),
  urlTagList: document.getElementById("urlTagList"),
  resultGallery: document.getElementById("resultGallery"),
  downloadBatchBtn: document.getElementById("downloadBatchBtn"),
  downloadZipBtn: document.getElementById("downloadZipBtn"),
  downloadPsdPackBtn: document.getElementById("downloadPsdPackBtn"),
  psdRealCutoutSelect: document.getElementById("psdRealCutoutSelect"),
  resultActionMsg: document.getElementById("resultActionMsg"),
  coverPlatformSelect: document.getElementById("coverPlatformSelect"),
  coverStyleSelect: document.getElementById("coverStyleSelect"),
  coverIntensitySelect: document.getElementById("coverIntensitySelect"),
  coverFontToneSelect: document.getElementById("coverFontToneSelect"),
  coverTitleFontSelect: document.getElementById("coverTitleFontSelect"),
  coverSubtitleFontSelect: document.getElementById("coverSubtitleFontSelect"),
  coverBodyFontSelect: document.getElementById("coverBodyFontSelect"),
  coverTitleWeightSelect: document.getElementById("coverTitleWeightSelect"),
  coverSubtitleWeightSelect: document.getElementById("coverSubtitleWeightSelect"),
  coverBodyWeightSelect: document.getElementById("coverBodyWeightSelect"),
  coverTitleLayoutSelect: document.getElementById("coverTitleLayoutSelect"),
  coverHookInput: document.getElementById("coverHookInput"),
  coverImageInput: document.getElementById("coverImageInput"),
  coverThumb: document.getElementById("coverThumb"),
  uploadCoverRefsBtn: document.getElementById("uploadCoverRefsBtn"),
  coverUploadUrls: document.getElementById("coverUploadUrls"),
  generateCoverBtn: document.getElementById("generateCoverBtn"),
  generateCoverDualBtn: document.getElementById("generateCoverDualBtn"),
  clearCoverSelectionMemoryBtn: document.getElementById("clearCoverSelectionMemoryBtn"),
  coverActionMsg: document.getElementById("coverActionMsg"),
  coverResultGallery: document.getElementById("coverResultGallery"),
};

let coverFiles = [];
let coverUploadedUrls = [];
let coverRoles = [];
let sizeGuideFile = null;
let sizeGuideUrl = "";

const DEFAULT_DETAIL_TEMPLATE = [
  {
    key: "part1",
    name: "第1部分 卖点海报图",
    instruction: "产品主视觉突出、核心卖点标题清晰、具备海报级冲击力，适合放在详情页首屏。",
  },
  {
    key: "part2",
    name: "第2部分 自定义主题",
    instruction: "围绕指定主题组织画面与文案层级，保持与第1部分同品牌视觉体系。",
    themeField: "part2",
    fallbackTheme: "场景穿搭卖点（通勤/日常）",
  },
  {
    key: "part3",
    name: "第3部分 自定义主题",
    instruction: "强调信息结构清晰、细节展示可读，风格与前后段一致。",
    themeField: "part3",
    fallbackTheme: "版型与细节拆解（领口/袖口/走线/口袋）",
  },
  {
    key: "part4",
    name: "第4部分 面料+尺寸",
    instruction: "上半区展示面料特征与质感说明；下半区展示尺寸信息，并依据尺寸参考图识别填写尺寸表字段。",
    needsSizeGuide: true,
  },
  {
    key: "part5",
    name: "第5部分 产品展示",
    instruction: "以模特外景图为主视觉，并辅以产品细节特写，强调真实穿搭效果与细节品质。",
  },
  {
    key: "part6",
    name: "第6部分 售后",
    instruction: "视觉简洁可信，清晰表达售后服务信息（发货时效、退换保障、客服支持等），版式规范便于阅读。",
  },
];

const DETAIL_TEMPLATE_STORAGE_KEY = "detail-template-json";
const SIZE_TABLE_STORAGE_KEY = "size-table-json";

const DEFAULT_SIZE_TABLE = {
  unit: "cm",
  sizeKey: "尺码",
  rows: [
    { "尺码": "32", "衣长": 63.5, "袖长": 25, "胸围": 88, "肩宽": 42, "袖宽": 31, "袖口": 30 },
    { "尺码": "34", "衣长": 64.5, "袖长": 26, "胸围": 92, "肩宽": 43, "袖宽": 32, "袖口": 31 },
    { "尺码": "36", "衣长": 65.5, "袖长": 27, "胸围": 96, "肩宽": 44, "袖宽": 33, "袖口": 32 },
    { "尺码": "38", "衣长": 66.5, "袖长": 28, "胸围": 100, "肩宽": 45, "袖宽": 34, "袖口": 33 },
    { "尺码": "40", "衣长": 67.5, "袖长": 29, "胸围": 104, "肩宽": 46, "袖宽": 35, "袖口": 34 },
  ],
};
const coverResultState = {
  renderedKeys: new Set(),
  byPlatform: {
    douyin: [],
    wechat: [],
  },
};

const COVER_SELECTION_STORAGE_KEY = "cover-selection-state";

const SHAPE_GROUP_CONFIG = {
  top: { source: "top", title: "top" },
  vest: { source: "top", title: "背心" },
  outerwear: { source: "top", title: "外套" },
  knit: { source: "top", title: "针织衫" },
  topMaterial: { source: "top", title: "上衣面料" },
  bottom: { source: "bottom", title: "bottom" },
  pants: { source: "bottom", title: "裤子" },
  skirt: { source: "bottom", title: "短裙" },
  shorts: { source: "bottom", title: "短裤" },
  bottomMaterial: { source: "bottom", title: "下装面料" },
  dress: { source: "dress", title: "连衣裙" },
  dressMaterial: { source: "dress", title: "连衣裙面料" },
  model: { source: "model", title: "模特" },
};

function loadCoverSelectionState() {
  try {
    const raw = localStorage.getItem(COVER_SELECTION_STORAGE_KEY);
    if (!raw) return { douyin: [], wechat: [] };
    const parsed = JSON.parse(raw);
    return {
      douyin: Array.isArray(parsed?.douyin) ? parsed.douyin : [],
      wechat: Array.isArray(parsed?.wechat) ? parsed.wechat : [],
    };
  } catch {
    return { douyin: [], wechat: [] };
  }
}

function saveCoverSelectionState(state) {
  try {
    localStorage.setItem(COVER_SELECTION_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore storage errors
  }
}

function clearCoverSelectionMemory() {
  try {
    localStorage.removeItem(COVER_SELECTION_STORAGE_KEY);
  } catch {
    // ignore storage errors
  }
}

function isCoverUrlChecked(platform, url) {
  const saved = loadCoverSelectionState();
  const platformList = saved[platform] || [];
  if (!platformList.length) return true;
  return platformList.includes(url);
}

function persistCoverSelectionFromDom() {
  const root = el.coverResultGallery;
  if (!root) return;
  const next = { douyin: [], wechat: [] };
  root.querySelectorAll(".js-cover-select-item").forEach((node) => {
    if (!(node instanceof HTMLInputElement)) return;
    if (!node.checked) return;
    const platform = node.getAttribute("data-platform");
    const url = node.getAttribute("data-url") || "";
    if (!url) return;
    if (platform === "douyin") next.douyin.push(url);
    if (platform === "wechat") next.wechat.push(url);
  });
  saveCoverSelectionState(next);
}

const presetGoal = {
  five: "电商五图",
  detail: "详情页长图素材",
  "model-studio": "模特图（棚拍）",
  "model-outdoor": "模特外景图",
  custom: "自定义",
};

const channelMap = {
  taobao: "淘宝/天猫",
  douyin: "抖音商城",
  xiaohongshu: "小红书",
  multi: "多渠道通用",
};

const styleMap = {
  premium: "高级质感",
  clean: "极简干净",
  urban: "都市通勤",
  soft: "温柔氛围",
};

const modelMoodMap = {
  natural: "自然松弛",
  confident: "自信利落",
  sweet: "亲和甜美",
  cool: "清冷高级",
  graceful: "优雅自如",
};

function log(msg, level = "info") {
  const now = new Date().toLocaleTimeString();
  const tag = level === "error" ? "[ERROR]" : level === "ok" ? "[OK]" : "[INFO]";
  el.logBox.textContent += `${now} ${tag} ${msg}\n`;
  el.logBox.scrollTop = el.logBox.scrollHeight;
}

function isLocalApiPath(v) {
  return typeof v === "string" && v.startsWith("/api/");
}

function configPathHints() {
  const upload = el.uploadApiUrl.value.trim();
  const create = el.createTaskUrl.value.trim();
  const query = el.queryTaskUrl.value.trim();
  return {
    upload,
    create,
    query,
    uploadOk: isLocalApiPath(upload),
    createOk: isLocalApiPath(create),
    queryOk: isLocalApiPath(query),
  };
}

function totalCount() {
  return state.topFiles.length + state.topBackFiles.length + state.bottomFiles.length + state.bottomBackFiles.length + state.modelFiles.length + state.fitFiles.length + state.outfitFiles.length + state.modelBgFiles.length + state.detailFiles.length + state.dressFiles.length;
}

function isDressCategory() {
  return (el.garmentCategorySelect?.value || "set-model") === "dress";
}

function needBottom() {
  const v = el.garmentCategorySelect?.value || "set-model";
  return v === "set-model" || v === "set-model-outdoor";
}

function needOutdoorBg() {
  const v = el.garmentCategorySelect?.value || "set-model";
  return v === "top-model-outdoor" || v === "set-model-outdoor";
}

function purgeIrrelevantProductImages() {
  const dress = isDressCategory();
  let changed = false;

  if (dress) {
    if (state.topFiles.length) { state.topFiles = []; state.uploadedUrls.top = []; changed = true; }
    if (state.topBackFiles.length) { state.topBackFiles = []; state.uploadedUrls.topBack = []; changed = true; }
    if (state.bottomFiles.length) { state.bottomFiles = []; state.uploadedUrls.bottom = []; changed = true; }
    if (state.bottomBackFiles.length) { state.bottomBackFiles = []; state.uploadedUrls.bottomBack = []; changed = true; }
    el.topImageInput.value = "";
    if (el.topBackImageInput) el.topBackImageInput.value = "";
    el.bottomImageInput.value = "";
    if (el.bottomBackImageInput) el.bottomBackImageInput.value = "";
  } else {
    if (state.dressFiles.length) { state.dressFiles = []; state.uploadedUrls.dress = []; changed = true; }
    if (el.dressImageInput) el.dressImageInput.value = "";
  }

  if (changed) {
    log("已自动清空与当前品类不符的产品图，防止混用旧图。", "info");
    renderImageList();
    renderPayloadPreview();
  }
}

function syncCategoryUi() {
  const dress = isDressCategory();
  const topGroup = el.topImageInput?.closest(".upload-group");
  const topBackGroup = el.topBackImageInput?.closest(".upload-group");
  const bottomGroup = el.bottomImageInput?.closest(".upload-group");
  const bottomBackGroup = el.bottomBackImageInput?.closest(".upload-group");
  const modelBgGroup = el.modelBgImageInput?.closest(".upload-group");
  if (topGroup) topGroup.style.display = dress ? "none" : "block";
  if (topBackGroup) topBackGroup.style.display = dress ? "none" : "block";
  if (bottomGroup) bottomGroup.style.display = dress || !needBottom() ? "none" : "block";
  if (bottomBackGroup) bottomBackGroup.style.display = dress || !needBottom() ? "none" : "block";
  if (modelBgGroup) modelBgGroup.style.display = dress || !needOutdoorBg() ? "none" : "block";
  if (el.dressUploadGroup) el.dressUploadGroup.style.display = dress ? "block" : "none";

  const dressFitGroup = document.getElementById("dressFitGroup");
  const dressLengthGroup = document.getElementById("dressLengthGroup");
  const dressWaistGroup = document.getElementById("dressWaistGroup");
  if (dressFitGroup) dressFitGroup.style.display = dress ? "block" : "none";
  if (dressLengthGroup) dressLengthGroup.style.display = dress ? "block" : "none";
  if (dressWaistGroup) dressWaistGroup.style.display = dress ? "block" : "none";

  const topFitGroup = el.topFitSelect?.closest("div");
  const pantsFitGroup = el.pantsFitSelect?.closest("div");
  const pantsLengthGroup = el.pantsLengthSelect?.closest("div");
  const waistTypeGroup = el.waistTypeSelect?.closest("div");
  if (topFitGroup) topFitGroup.style.display = dress ? "none" : "block";
  if (pantsFitGroup) pantsFitGroup.style.display = dress ? "none" : "block";
  if (pantsLengthGroup) pantsLengthGroup.style.display = dress ? "none" : "block";
  if (waistTypeGroup) waistTypeGroup.style.display = dress ? "none" : "block";
  syncShapeAttrUi();
}

function saveConfig() {
  const cfg = {
    apiKey: el.apiKey.value.trim(),
    createTaskUrl: el.createTaskUrl.value.trim(),
    queryTaskUrl: el.queryTaskUrl.value.trim(),
    uploadApiUrl: el.uploadApiUrl.value.trim(),
    uploadMethod: el.uploadMethodSelect.value,
    uploadBodyMode: el.uploadBodyModeSelect.value,
    uploadFieldName: el.uploadFieldNameInput.value.trim() || "file",
    uploadUrlField: el.uploadUrlFieldInput.value.trim() || "url",
    coverTitleFont: el.coverTitleFontSelect?.value || "auto",
    coverSubtitleFont: el.coverSubtitleFontSelect?.value || "auto",
    coverBodyFont: el.coverBodyFontSelect?.value || "auto",
    coverTitleWeight: el.coverTitleWeightSelect?.value || "auto",
    coverSubtitleWeight: el.coverSubtitleWeightSelect?.value || "auto",
    coverBodyWeight: el.coverBodyWeightSelect?.value || "auto",
    anchorRetryLimit: Math.max(0, Math.min(10, Number(el.anchorRetryLimitInput?.value || 5) || 5)),
    autoShapeTemplate: el.autoShapeTemplateSelect?.value || "on",
    outdoorRealism: el.outdoorRealismSelect?.value || "strong",
  };
  localStorage.setItem("kie-gptimage-config", JSON.stringify(cfg));
  log("配置已保存到浏览器本地。", "ok");
}

function setUploadButtonState(mode, text) {
  if (mode === "uploading") {
    el.uploadAllBtn.disabled = true;
    el.uploadAllBtn.classList.remove("success");
    el.uploadAllBtn.textContent = text || "上传中...";
    return;
  }
  if (mode === "success") {
    el.uploadAllBtn.disabled = false;
    el.uploadAllBtn.classList.add("success");
    el.uploadAllBtn.textContent = text || "上传成功";
    return;
  }
  el.uploadAllBtn.disabled = false;
  el.uploadAllBtn.classList.remove("success");
  el.uploadAllBtn.textContent = text || "上传并生成临时链接";
}

function setRecommendedApiPaths() {
  el.uploadApiUrl.value = "/api/upload";
  el.createTaskUrl.value = "/api/create-task";
  el.queryTaskUrl.value = "/api/task-detail";
  saveConfig();
  log("已自动修正为推荐地址: /api/upload, /api/create-task, /api/task-detail", "ok");
}

function setWorkbenchMode(mode) {
  const isBasic = mode === "basic";
  const blocks = document.querySelectorAll(".pro-only");
  blocks.forEach((node) => {
    node.classList.toggle("hidden-block", isBasic);
  });

  if (isBasic) {
    el.channelSelect.value = "multi";
    el.styleSelect.value = "premium";
    el.ratioSelect.value = "auto";
    el.resolutionSelect.value = "1K";
  }

  if (el.basicModeBtn && el.proModeBtn) {
    el.basicModeBtn.className = `btn ${isBasic ? "secondary" : "ghost"}`;
    el.proModeBtn.className = `btn ${isBasic ? "ghost" : "secondary"}`;
  }
}

function toggleDetailSixPanel() {
  if (!el.detailSixPanel || !el.presetSelect) return;
  el.detailSixPanel.style.display = el.presetSelect.value === "detail" ? "block" : "none";
}

function syncModelShotCountUi() {
  if (!el.modelShotCountWrap || !el.modelShotCountInput || !el.presetSelect) return;
  const preset = el.presetSelect.value;
  const isModelMode = preset === "model-studio" || preset === "model-outdoor";
  el.modelShotCountWrap.style.display = isModelMode ? "flex" : "none";
  if (!isModelMode) return;
  const raw = Number(el.modelShotCountInput.value || 8);
  const fixed = Number.isFinite(raw) ? Math.max(1, Math.min(8, Math.floor(raw))) : 8;
  el.modelShotCountInput.value = String(fixed);
}

function getSelectedShapeAttrs() {
  const picked = {};
  Object.keys(SHAPE_GROUP_CONFIG).forEach((k) => {
    picked[k] = [];
  });
  const all = Array.from(document.querySelectorAll(".shape-attr"));
  all.forEach((node) => {
    if (!(node instanceof HTMLInputElement)) return;
    const group = String(node.getAttribute("data-group") || "");
    if (!picked[group]) return;
    if (node.checked) picked[group].push(node.value);
  });
  const customInputs = Array.from(document.querySelectorAll(".shape-custom"));
  customInputs.forEach((node) => {
    if (!(node instanceof HTMLInputElement)) return;
    const group = String(node.getAttribute("data-group") || "");
    if (!picked[group]) return;
    const vals = (node.value || "").split(",").map((x) => x.trim()).filter(Boolean);
    vals.forEach((v) => {
      if (!picked[group].includes(v)) picked[group].push(v);
    });
  });
  return picked;
}

function getShapeSourceHint(group) {
  const source = SHAPE_GROUP_CONFIG[group]?.source || group;
  if (source === "top") return state.topFiles.length ? state.topFiles.map((_, i) => `top-${i + 1}`).join("/") : "(无)";
  if (source === "bottom") return state.bottomFiles.length ? state.bottomFiles.map((_, i) => `bottom-${i + 1}`).join("/") : "(无)";
  if (source === "dress") return state.dressFiles.length ? state.dressFiles.map((_, i) => `dress-${i + 1}`).join("/") : "(无)";
  if (source === "model") return state.modelFiles.length ? state.modelFiles.map((_, i) => `model-${i + 1}`).join("/") : "(无)";
  return "(无)";
}

function syncShapeAttrUi() {
  const dress = isDressCategory();
  const topGroup = document.getElementById("shapeTopGroup");
  const vestGroup = document.getElementById("shapeVestGroup");
  const outerwearGroup = document.getElementById("shapeOuterwearGroup");
  const knitGroup = document.getElementById("shapeKnitGroup");
  const topMaterialGroup = document.getElementById("shapeTopMaterialGroup");
  const bottomGroup = document.getElementById("shapeBottomGroup");
  const pantsGroup = document.getElementById("shapePantsGroup");
  const skirtGroup = document.getElementById("shapeSkirtGroup");
  const shortsGroup = document.getElementById("shapeShortsGroup");
  const bottomMaterialGroup = document.getElementById("shapeBottomMaterialGroup");
  const dressGroup = document.getElementById("shapeDressGroup");
  const dressMaterialGroup = document.getElementById("shapeDressMaterialGroup");
  if (topGroup) topGroup.style.display = dress ? "none" : "block";
  if (vestGroup) vestGroup.style.display = dress ? "none" : "block";
  if (outerwearGroup) outerwearGroup.style.display = dress ? "none" : "block";
  if (knitGroup) knitGroup.style.display = dress ? "none" : "block";
  if (topMaterialGroup) topMaterialGroup.style.display = dress ? "none" : "block";
  if (bottomGroup) bottomGroup.style.display = dress || !needBottom() ? "none" : "block";
  if (pantsGroup) pantsGroup.style.display = dress || !needBottom() ? "none" : "block";
  if (skirtGroup) skirtGroup.style.display = dress || !needBottom() ? "none" : "block";
  if (shortsGroup) shortsGroup.style.display = dress || !needBottom() ? "none" : "block";
  if (bottomMaterialGroup) bottomMaterialGroup.style.display = dress || !needBottom() ? "none" : "block";
  if (dressGroup) dressGroup.style.display = dress ? "block" : "none";
  if (dressMaterialGroup) dressMaterialGroup.style.display = dress ? "block" : "none";

  const hasByGroup = {
    top: state.topFiles.length > 0,
    vest: state.topFiles.length > 0,
    outerwear: state.topFiles.length > 0,
    knit: state.topFiles.length > 0,
    topMaterial: state.topFiles.length > 0,
    bottom: state.bottomFiles.length > 0,
    pants: state.bottomFiles.length > 0,
    skirt: state.bottomFiles.length > 0,
    shorts: state.bottomFiles.length > 0,
    bottomMaterial: state.bottomFiles.length > 0,
    dress: state.dressFiles.length > 0,
    dressMaterial: state.dressFiles.length > 0,
    model: state.modelFiles.length > 0,
  };

  const all = Array.from(document.querySelectorAll(".shape-attr"));
  all.forEach((node) => {
    if (!(node instanceof HTMLInputElement)) return;
    const group = String(node.getAttribute("data-group") || "");
    const enabled = Boolean(hasByGroup[group]);
    node.disabled = !enabled;
    if (!enabled) node.checked = false;
    node.title = enabled ? "" : "请先上传该分类图片后再选择属性";
  });
  const customInputs = Array.from(document.querySelectorAll(".shape-custom"));
  customInputs.forEach((node) => {
    if (!(node instanceof HTMLInputElement)) return;
    const group = String(node.getAttribute("data-group") || "");
    const enabled = Boolean(hasByGroup[group]);
    node.disabled = !enabled;
    if (!enabled) node.value = "";
    node.title = enabled ? "" : "请先上传该分类图片后再填写自定义属性";
  });
  updateShapeSelectionCounts();
}

function groupHasAnySelection(group) {
  const attrs = Array.from(document.querySelectorAll(`.shape-attr[data-group="${group}"]`));
  const anyChecked = attrs.some((n) => n instanceof HTMLInputElement && n.checked);
  if (anyChecked) return true;
  const custom = document.querySelector(`.shape-custom[data-group="${group}"]`);
  return custom instanceof HTMLInputElement && Boolean((custom.value || "").trim());
}

function updateShapeSelectionCounts() {
  const labels = Array.from(document.querySelectorAll(".shape-count"));
  labels.forEach((node) => {
    if (!(node instanceof HTMLElement)) return;
    const group = String(node.getAttribute("data-group") || "");
    if (!group) return;
    const checked = Array.from(document.querySelectorAll(`.shape-attr[data-group="${group}"]`))
      .filter((n) => n instanceof HTMLInputElement && n.checked).length;
    const custom = document.querySelector(`.shape-custom[data-group="${group}"]`);
    const customCount = custom instanceof HTMLInputElement
      ? (custom.value || "").split(",").map((x) => x.trim()).filter(Boolean).length
      : 0;
    node.textContent = `已选 ${checked + customCount} 项`;
  });
}

function applyTemplateToGroup(group, value) {
  const list = Array.from(document.querySelectorAll(`.shape-attr[data-group="${group}"]`));
  if (!list.length) return;
  list.forEach((node) => {
    if (!(node instanceof HTMLInputElement)) return;
    if (node.disabled) return;
    node.checked = false;
  });
  if (!value) return;
  const tags = value.split("|").map((x) => x.trim()).filter(Boolean);
  list.forEach((node) => {
    if (!(node instanceof HTMLInputElement)) return;
    if (node.disabled) return;
    if (tags.includes(node.value)) node.checked = true;
  });
}

function applyRecommendedShapeTemplates() {
  if ((el.autoShapeTemplateSelect?.value || "on") !== "on") return;
  const dress = isDressCategory();
  const plan = dress
    ? [
        { group: "dress", value: "A字|高腰线|伞摆" },
      ]
    : [
        { group: "top", value: "合体|落肩|柔垂" },
        { group: "bottom", value: needBottom() ? "直筒|高腰|九分" : "" },
      ];
  plan.forEach((item) => {
    if (!item.value) return;
    if (groupHasAnySelection(item.group)) return;
    const sel = document.querySelector(`.shape-template[data-group="${item.group}"]`);
    if (sel instanceof HTMLSelectElement) sel.value = item.value;
    applyTemplateToGroup(item.group, item.value);
  });
  updateShapeSelectionCounts();
}

function applyFitPreset() {
  const key = el.fitPresetSelect?.value || "custom";
  const map = {
    "tee-straight": {
      topFit: "宽松",
      shoulder: "落肩",
      topLength: "常规",
      pantsFit: "直筒",
      pantsLength: "常规",
      waistType: "中腰",
    },
    "loose-wide": {
      topFit: "宽松",
      shoulder: "落肩",
      topLength: "长",
      pantsFit: "阔腿",
      pantsLength: "拖地",
      waistType: "高腰",
    },
    "slim-short-highwaist": {
      topFit: "修身",
      shoulder: "正肩",
      topLength: "短",
      pantsFit: "直筒",
      pantsLength: "常规",
      waistType: "高腰",
    },
    "shirt-ankle-taper": {
      topFit: "标准",
      shoulder: "正肩",
      topLength: "常规",
      pantsFit: "锥形",
      pantsLength: "九分",
      waistType: "中腰",
    },
  };

  const item = map[key];
  if (!item) return;
  el.topFitSelect.value = item.topFit;
  el.shoulderLineSelect.value = item.shoulder;
  el.topLengthSelect.value = item.topLength;
  el.pantsFitSelect.value = item.pantsFit;
  el.pantsLengthSelect.value = item.pantsLength;
  el.waistTypeSelect.value = item.waistType;
  composePromptFromIntent();
  log(`已应用版型模板: ${el.fitPresetSelect.options[el.fitPresetSelect.selectedIndex].text}`, "ok");
}

function loadConfig() {
  const raw = localStorage.getItem("kie-gptimage-config");
  if (!raw) return;
  try {
    const cfg = JSON.parse(raw);
    el.apiKey.value = cfg.apiKey || "";
    el.createTaskUrl.value = cfg.createTaskUrl || el.createTaskUrl.value;
    el.queryTaskUrl.value = cfg.queryTaskUrl || el.queryTaskUrl.value;
    el.uploadApiUrl.value = cfg.uploadApiUrl || "";
    el.uploadMethodSelect.value = cfg.uploadMethod || "POST";
    el.uploadBodyModeSelect.value = cfg.uploadBodyMode || "multipart";
    el.uploadFieldNameInput.value = cfg.uploadFieldName || "file";
    el.uploadUrlFieldInput.value = cfg.uploadUrlField || "url";
    if (el.coverTitleFontSelect) el.coverTitleFontSelect.value = cfg.coverTitleFont || "auto";
    if (el.coverSubtitleFontSelect) el.coverSubtitleFontSelect.value = cfg.coverSubtitleFont || "auto";
    if (el.coverBodyFontSelect) el.coverBodyFontSelect.value = cfg.coverBodyFont || "auto";
    if (el.coverTitleWeightSelect) el.coverTitleWeightSelect.value = cfg.coverTitleWeight || "auto";
    if (el.coverSubtitleWeightSelect) el.coverSubtitleWeightSelect.value = cfg.coverSubtitleWeight || "auto";
    if (el.coverBodyWeightSelect) el.coverBodyWeightSelect.value = cfg.coverBodyWeight || "auto";
    if (el.anchorRetryLimitInput) {
      const limit = Math.max(0, Math.min(10, Number(cfg.anchorRetryLimit ?? 5) || 5));
      el.anchorRetryLimitInput.value = String(limit);
    }
    if (el.autoShapeTemplateSelect) {
      el.autoShapeTemplateSelect.value = cfg.autoShapeTemplate === "off" ? "off" : "on";
    }
    if (el.outdoorRealismSelect) {
      const level = String(cfg.outdoorRealism || "strong");
      el.outdoorRealismSelect.value = ["standard", "strong", "extreme"].includes(level) ? level : "strong";
    }
  } catch (_err) {
    log("本地配置解析失败，已忽略。", "error");
  }
}

function groupedItems() {
  return [
    ...state.topFiles.map((file, i) => ({
      group: "top",
      file,
      localIndex: i,
      seqLabel: `top-${i + 1}`,
      uploaded: state.uploadedUrls.top[i] || "(未上传)",
    })),
    ...state.topBackFiles.map((file, i) => ({
      group: "topBack",
      file,
      localIndex: i,
      seqLabel: `top-back-${i + 1}`,
      uploaded: state.uploadedUrls.topBack[i] || "(未上传)",
    })),
    ...state.bottomFiles.map((file, i) => ({
      group: "bottom",
      file,
      localIndex: i,
      seqLabel: `bottom-${i + 1}`,
      uploaded: state.uploadedUrls.bottom[i] || "(未上传)",
    })),
    ...state.bottomBackFiles.map((file, i) => ({
      group: "bottomBack",
      file,
      localIndex: i,
      seqLabel: `bottom-back-${i + 1}`,
      uploaded: state.uploadedUrls.bottomBack[i] || "(未上传)",
    })),
    ...state.modelFiles.map((file, i) => ({
      group: "model",
      file,
      localIndex: i,
      seqLabel: `model-${i + 1}`,
      uploaded: state.uploadedUrls.model[i] || "(未上传)",
    })),
    ...state.fitFiles.map((file, i) => ({
      group: "fit",
      file,
      localIndex: i,
      seqLabel: `fit-${i + 1}`,
      uploaded: state.uploadedUrls.fit[i] || "(未上传)",
    })),
    ...state.outfitFiles.map((file, i) => ({
      group: "outfit",
      file,
      localIndex: i,
      seqLabel: `outfit-${i + 1}`,
      uploaded: state.uploadedUrls.outfit[i] || "(未上传)",
    })),
    ...state.modelBgFiles.map((file, i) => ({
      group: "modelBg",
      file,
      localIndex: i,
      seqLabel: `modelBg-${i + 1}`,
      uploaded: state.uploadedUrls.modelBg[i] || "(未上传)",
    })),
    ...state.detailFiles.map((file, i) => ({
      group: "detail",
      file,
      localIndex: i,
      seqLabel: `detail-${i + 1}`,
      uploaded: state.uploadedUrls.detail[i] || "(未上传)",
    })),
    ...state.dressFiles.map((file, i) => ({
      group: "dress",
      file,
      localIndex: i,
      seqLabel: `dress-${i + 1}`,
      uploaded: state.uploadedUrls.dress[i] || "(未上传)",
    })),
  ];
}

function renderImageList() {
  el.imageList.innerHTML = "";
  const items = groupedItems();
  items.forEach((item) => {
    const li = document.createElement("li");
    li.className = "image-item";
    const previewUrl = URL.createObjectURL(item.file);
      const groupText =
        item.group === "top"
          ? "上身产品图"
          : item.group === "topBack"
            ? "上身背面图"
          : item.group === "bottom"
            ? "下身产品图"
            : item.group === "bottomBack"
              ? "下身背面图"
            : item.group === "model"
              ? "模特参考图"
            : item.group === "fit"
              ? "上身尺寸参考图"
            : item.group === "outfit"
              ? "搭配参考图"
              : item.group === "modelBg"
                ? "模特背景参考图"
                : item.group === "detail"
                  ? "细节图"
                  : "连衣裙产品图";
    li.innerHTML = `
      <img src="${previewUrl}" alt="${item.seqLabel}" />
      <div class="meta">
        <div><strong>分组:</strong> ${groupText}</div>
        <div><strong>文件序号:</strong> ${item.seqLabel}</div>
        <div><strong>原始名称:</strong> ${item.file.name}</div>
        <div><strong>临时地址:</strong> ${item.uploaded}</div>
      </div>
    `;
    el.imageList.appendChild(li);
  });

  if (el.thumbGrid) {
    el.thumbGrid.innerHTML = "";
    items.forEach((item) => {
      const box = document.createElement("div");
      box.className = "thumb-item";
      const p = URL.createObjectURL(item.file);
        const tag =
          item.group === "top"
            ? `T${item.localIndex + 1}`
            : item.group === "topBack"
              ? `TB${item.localIndex + 1}`
            : item.group === "bottom"
              ? `B${item.localIndex + 1}`
              : item.group === "bottomBack"
                ? `BB${item.localIndex + 1}`
              : item.group === "model"
                ? `M${item.localIndex + 1}`
              : item.group === "fit"
                ? `F${item.localIndex + 1}`
              : item.group === "outfit"
                ? `O${item.localIndex + 1}`
                : item.group === "modelBg"
                  ? `BG${item.localIndex + 1}`
                  : item.group === "detail"
                    ? `X${item.localIndex + 1}`
                : `D${item.localIndex + 1}`;
      box.innerHTML = `<img src="${p}" alt="${tag}" /><div class="cap">${tag}</div>`;
      el.thumbGrid.appendChild(box);
    });
  }

  if (el.totalCountHint) {
    el.totalCountHint.textContent = `当前已选择 ${totalCount()}/16 张（上衣正背面+下装正背面+连衣裙+模特+上身尺寸+搭配+模特背景+细节图总和）`;
  }
}

function pushFiles(group, files) {
  const selected = Array.from(files || []);
  if (!selected.length) return;
  const remain = Math.max(0, 16 - totalCount());
  const accepted = selected.slice(0, remain);
  if (accepted.length < selected.length) {
    log("上衣正背面、下装正背面、连衣裙、模特、上身尺寸、搭配、模特背景、细节图合计最多 16 张，超出部分已忽略。", "error");
  }

  if (group === "top") {
    state.topFiles = state.topFiles.concat(accepted);
    state.uploadedUrls.top = new Array(state.topFiles.length).fill("");
  } else if (group === "topBack") {
    state.topBackFiles = state.topBackFiles.concat(accepted);
    state.uploadedUrls.topBack = new Array(state.topBackFiles.length).fill("");
  } else if (group === "bottom") {
    state.bottomFiles = state.bottomFiles.concat(accepted);
    state.uploadedUrls.bottom = new Array(state.bottomFiles.length).fill("");
  } else if (group === "bottomBack") {
    state.bottomBackFiles = state.bottomBackFiles.concat(accepted);
    state.uploadedUrls.bottomBack = new Array(state.bottomBackFiles.length).fill("");
  } else if (group === "outfit") {
    state.outfitFiles = state.outfitFiles.concat(accepted);
    state.uploadedUrls.outfit = new Array(state.outfitFiles.length).fill("");
  } else if (group === "modelBg") {
    state.modelBgFiles = state.modelBgFiles.concat(accepted);
    state.uploadedUrls.modelBg = new Array(state.modelBgFiles.length).fill("");
  } else if (group === "detail") {
    state.detailFiles = state.detailFiles.concat(accepted);
    state.uploadedUrls.detail = new Array(state.detailFiles.length).fill("");
  } else if (group === "dress") {
    state.dressFiles = state.dressFiles.concat(accepted);
    state.uploadedUrls.dress = new Array(state.dressFiles.length).fill("");
  } else if (group === "fit") {
    state.fitFiles = state.fitFiles.concat(accepted);
    state.uploadedUrls.fit = new Array(state.fitFiles.length).fill("");
  } else {
    state.modelFiles = state.modelFiles.concat(accepted);
    state.uploadedUrls.model = new Array(state.modelFiles.length).fill("");
  }
  renderImageList();
  syncShapeAttrUi();
  renderPayloadPreview();
}

function setFilesForGroup(group, files) {
  const selected = Array.from(files || []);
  const prevCount = group === "top"
    ? state.topFiles.length
    : group === "topBack"
      ? state.topBackFiles.length
      : group === "bottom"
        ? state.bottomFiles.length
        : group === "bottomBack"
          ? state.bottomBackFiles.length
          : group === "model"
            ? state.modelFiles.length
            : group === "fit"
              ? state.fitFiles.length
              : group === "outfit"
                ? state.outfitFiles.length
                : group === "modelBg"
                  ? state.modelBgFiles.length
                  : group === "detail"
                    ? state.detailFiles.length
                    : group === "dress"
                      ? state.dressFiles.length
                      : 0;
  const otherCount = totalCount()
    - (group === "top" ? state.topFiles.length : 0)
    - (group === "topBack" ? state.topBackFiles.length : 0)
    - (group === "bottom" ? state.bottomFiles.length : 0)
    - (group === "bottomBack" ? state.bottomBackFiles.length : 0)
    - (group === "model" ? state.modelFiles.length : 0)
    - (group === "fit" ? state.fitFiles.length : 0)
    - (group === "outfit" ? state.outfitFiles.length : 0)
    - (group === "modelBg" ? state.modelBgFiles.length : 0)
    - (group === "detail" ? state.detailFiles.length : 0)
    - (group === "dress" ? state.dressFiles.length : 0);
  const remain = Math.max(0, 16 - otherCount);
  const accepted = selected.slice(0, remain);
  if (accepted.length < selected.length) {
    log("参考图总数最多 16 张，超出部分已忽略。", "error");
  }

  if (group === "top") {
    state.topFiles = accepted;
    state.uploadedUrls.top = new Array(accepted.length).fill("");
  } else if (group === "topBack") {
    state.topBackFiles = accepted;
    state.uploadedUrls.topBack = new Array(accepted.length).fill("");
  } else if (group === "bottom") {
    state.bottomFiles = accepted;
    state.uploadedUrls.bottom = new Array(accepted.length).fill("");
  } else if (group === "bottomBack") {
    state.bottomBackFiles = accepted;
    state.uploadedUrls.bottomBack = new Array(accepted.length).fill("");
  } else if (group === "outfit") {
    state.outfitFiles = accepted;
    state.uploadedUrls.outfit = new Array(accepted.length).fill("");
  } else if (group === "modelBg") {
    state.modelBgFiles = accepted;
    state.uploadedUrls.modelBg = new Array(accepted.length).fill("");
  } else if (group === "detail") {
    state.detailFiles = accepted;
    state.uploadedUrls.detail = new Array(accepted.length).fill("");
  } else if (group === "dress") {
    state.dressFiles = accepted;
    state.uploadedUrls.dress = new Array(accepted.length).fill("");
  } else if (group === "fit") {
    state.fitFiles = accepted;
    state.uploadedUrls.fit = new Array(accepted.length).fill("");
  } else {
    state.modelFiles = accepted;
    state.uploadedUrls.model = new Array(accepted.length).fill("");
  }

  renderImageList();
  syncShapeAttrUi();
  renderPayloadPreview();

  const groupName = group === "top"
    ? "上身产品图（正面）"
    : group === "topBack"
      ? "上身产品图（背面）"
      : group === "bottom"
        ? "下身产品图（正面）"
        : group === "bottomBack"
          ? "下身产品图（背面）"
          : group === "model"
            ? "模特参考图"
            : group === "fit"
              ? "上身尺寸参考图"
              : group === "outfit"
                ? "搭配参考图"
                : group === "modelBg"
                  ? "模特背景参考图"
                  : group === "detail"
                    ? "细节图"
                    : "连衣裙产品图";
  if (prevCount > 0) {
    log(`${groupName} 已替换旧图（原${prevCount}张 -> 现${accepted.length}张），不会追加。`, "ok");
  } else {
    log(`${groupName} 已选择 ${accepted.length} 张。`, "ok");
  }
}

function getProductAnchorFileName() {
  if (isDressCategory()) {
    return state.dressFiles[0]?.name || "";
  }
  return state.topFiles[0]?.name || "";
}

function buildInputChecklistText() {
  const anchorName = getProductAnchorFileName() || "(未识别到主锚文件)";
  const parts = [
    `主锚文件: ${anchorName}`,
    `上衣正面: ${state.topFiles.length} 张`,
    `上衣背面: ${state.topBackFiles.length} 张`,
    `下装正面: ${state.bottomFiles.length} 张`,
    `下装背面: ${state.bottomBackFiles.length} 张`,
    `连衣裙: ${state.dressFiles.length} 张`,
    `模特: ${state.modelFiles.length} 张`,
    `上身尺寸: ${state.fitFiles.length} 张`,
    `搭配: ${state.outfitFiles.length} 张`,
    `模特背景: ${state.modelBgFiles.length} 张`,
    `细节图: ${state.detailFiles.length} 张`,
  ];
  return parts.join("\n");
}

function buildInputUrlPreviewText(limit = 3) {
  const urls = buildTaskInputUrls().filter(Boolean);
  const lines = urls.slice(0, Math.max(1, limit)).map((u, idx) => `#${idx + 1} ${u}`);
  if (urls.length > lines.length) {
    lines.push(`... 其余 ${urls.length - lines.length} 条已省略`);
  }
  return {
    total: urls.length,
    text: lines.join("\n") || "(暂无可用 URL)",
  };
}

function getPreCreateRiskHints() {
  const risks = [];
  const dress = isDressCategory();
  if (dress) {
    if (!state.dressFiles.length) risks.push({ key: "dress", text: "连衣裙模式缺少连衣裙产品图" });
    if (!state.modelFiles.length) risks.push({ key: "model", text: "连衣裙模式缺少模特参考图" });
  } else {
    if (!state.topFiles.length) risks.push({ key: "top", text: "缺少上衣正面图（top）" });
    if (!state.modelFiles.length) risks.push({ key: "model", text: "缺少模特参考图（model）" });
    if (needBottom() && !state.bottomFiles.length) risks.push({ key: "bottom", text: "当前品类需要下装，但缺少下装正面图（bottom）" });
  }
  if (needOutdoorBg() && !state.modelBgFiles.length) {
    risks.push({ key: "modelBg", text: "当前品类包含外景，但缺少模特背景参考图（modelBg）" });
  }
  if (!buildTaskInputUrls().filter(Boolean).length) {
    risks.push({ key: "upload", text: "缺少可用 input_urls（请先上传并生成临时链接）" });
  }
  return risks;
}

function scrollToRiskTarget(key) {
  const byKey = {
    top: el.topImageInput,
    bottom: el.bottomImageInput,
    model: el.modelImageInput,
    modelBg: el.modelBgImageInput,
    dress: el.dressImageInput,
    upload: el.uploadAllBtn,
  };
  const node = byKey[key];
  if (!node) return false;
  const group = node.closest?.(".upload-group") || node;
  if (!group) return false;
  group.scrollIntoView({ behavior: "smooth", block: "center" });
  const elNode = group;
  const prevTransition = elNode.style.transition;
  const prevBoxShadow = elNode.style.boxShadow;
  const prevBorderColor = elNode.style.borderColor;
  elNode.style.transition = "box-shadow 0.2s ease, border-color 0.2s ease";
  elNode.style.borderColor = "#f59e0b";
  elNode.style.boxShadow = "0 0 0 3px rgba(245, 158, 11, 0.35)";
  window.setTimeout(() => {
    elNode.style.boxShadow = prevBoxShadow;
    elNode.style.borderColor = prevBorderColor;
    elNode.style.transition = prevTransition;
  }, 2000);
  return true;
}

function showPreCreateConfirmDialog(actionName) {
  const checklist = buildInputChecklistText();
  const anchorName = getProductAnchorFileName() || "(未识别到主锚文件)";
  const preview = buildInputUrlPreviewText(3);
  const risks = getPreCreateRiskHints();
  const hasRisk = risks.length > 0;
  return new Promise((resolve) => {
    const dlg = document.createElement("dialog");
    dlg.style.width = "min(640px, 94vw)";
    dlg.style.border = "1px solid #d8d8d8";
    dlg.style.borderRadius = "12px";
    dlg.style.padding = "0";
    dlg.innerHTML = `
      <form method="dialog" style="margin:0;">
        <div style="padding:16px 16px 8px;font-weight:700;">创建前确认</div>
        <div style="padding:0 16px 8px;color:#555;line-height:1.6;">你即将执行「${escapeHtml(actionName)}」，请确认本次输入清单：</div>
        <div style="padding:0 16px 8px;">
          <div style="padding:10px 12px;border-radius:10px;border:1px solid #bfdbfe;background:#eff6ff;color:#1e3a8a;font-size:13px;line-height:1.6;">
            <div style="font-weight:700;margin-bottom:4px;">主锚文件</div>
            <div>${escapeHtml(anchorName)}</div>
          </div>
        </div>
        <div style="padding:0 16px 8px;">
          <pre style="margin:0;padding:10px;border-radius:8px;border:1px solid #e5e7eb;background:#f8fafc;color:#334155;line-height:1.6;white-space:pre-wrap;word-break:break-word;">${escapeHtml(checklist)}</pre>
        </div>
        <div style="padding:0 16px 8px;">
          <details>
            <summary style="cursor:pointer;color:#334155;font-size:13px;">展开查看 input_urls 预览（前3条，共 ${preview.total} 条）</summary>
            <pre style="margin:8px 0 0;padding:10px;border-radius:8px;border:1px solid #e5e7eb;background:#ffffff;color:#334155;line-height:1.6;white-space:pre-wrap;word-break:break-word;">${escapeHtml(preview.text)}</pre>
          </details>
        </div>
        ${hasRisk ? `<div style="margin:0 16px 10px;padding:10px 12px;border-radius:10px;border:1px solid #fecaca;background:#fef2f2;color:#991b1b;font-size:13px;line-height:1.7;"><div style="font-weight:700;margin-bottom:6px;">风险提示（请先修复）</div><div style="display:flex;flex-direction:column;gap:6px;">${risks.map((x, idx) => `<button type="button" class="js-risk-jump" data-risk-key="${escapeHtml(x.key)}" style="text-align:left;border:1px dashed #fca5a5;background:#fff;padding:6px 8px;border-radius:8px;color:#991b1b;cursor:pointer;">${idx + 1}. ${escapeHtml(x.text)}（点击定位）</button>`).join("")}</div></div>` : ""}
        <div style="display:flex;gap:10px;justify-content:flex-end;padding:8px 16px 16px;">
          <button value="cancel" style="padding:8px 14px;border:1px solid #ccc;background:#fff;border-radius:8px;cursor:pointer;">取消</button>
          <button id="copyChecklistBtn" type="button" style="padding:8px 14px;border:1px solid #ccc;background:#fff;border-radius:8px;cursor:pointer;">复制清单</button>
          <button value="ok" ${hasRisk ? "disabled" : ""} style="padding:8px 14px;border:0;background:${hasRisk ? "#94a3b8" : "#111"};color:#fff;border-radius:8px;cursor:${hasRisk ? "not-allowed" : "pointer"};">确认并继续</button>
        </div>
      </form>
    `;
    document.body.appendChild(dlg);

    const copyBtn = dlg.querySelector("#copyChecklistBtn");
    copyBtn?.addEventListener("click", async () => {
      try {
        if (navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(checklist);
        } else {
          const ta = document.createElement("textarea");
          ta.value = checklist;
          ta.style.position = "fixed";
          ta.style.left = "-9999px";
          document.body.appendChild(ta);
          ta.select();
          document.execCommand("copy");
          ta.remove();
        }
        log("输入清单已复制到剪贴板。", "ok");
      } catch (_err) {
        log("复制清单失败，请手动复制。", "error");
      }
    });

    Array.from(dlg.querySelectorAll(".js-risk-jump")).forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = String(btn.getAttribute("data-risk-key") || "");
        const ok = scrollToRiskTarget(key);
        if (ok) {
          log("已定位到对应上传分组，请补充后再创建。", "info");
        }
      });
    });

    const cleanup = () => {
      try {
        dlg.close();
      } catch (_err) {
        // ignore
      }
      dlg.remove();
    };
    dlg.addEventListener("close", () => {
      const ok = dlg.returnValue === "ok";
      cleanup();
      resolve(ok);
    }, { once: true });
    dlg.showModal();
  });
}

function buildIntent() {
  const target = presetGoal[el.presetSelect.value] || "电商素材";
  const channel = channelMap[el.channelSelect.value] || "多渠道";
  const style = styleMap[el.styleSelect.value] || "高级质感";
  const modelMood = modelMoodMap[el.modelMoodSelect.value] || "自然松弛";
  const sellingRaw = el.sellingPointsInput.value.trim();
  const negativeRaw = el.negativeInput.value.trim();
  const selling = sellingRaw ? sellingRaw.split(",").map((s) => s.trim()).filter(Boolean) : [];
  const negative = negativeRaw ? negativeRaw.split(",").map((s) => s.trim()).filter(Boolean) : [];

  const shapeAttrs = getSelectedShapeAttrs();
  const topShapeText = shapeAttrs.top.length ? shapeAttrs.top.join("/") : "未选择（默认按上衣图自动理解）";
  const vestShapeText = shapeAttrs.vest.length ? shapeAttrs.vest.join("/") : "未选择（默认按上衣图自动理解）";
  const outerwearShapeText = shapeAttrs.outerwear.length ? shapeAttrs.outerwear.join("/") : "未选择（默认按上衣图自动理解）";
  const knitShapeText = shapeAttrs.knit.length ? shapeAttrs.knit.join("/") : "未选择（默认按上衣图自动理解）";
  const bottomShapeText = shapeAttrs.bottom.length ? shapeAttrs.bottom.join("/") : "未选择（默认按下装图自动理解）";
  const pantsShapeText = shapeAttrs.pants.length ? shapeAttrs.pants.join("/") : "未选择（默认按下装图自动理解）";
  const skirtShapeText = shapeAttrs.skirt.length ? shapeAttrs.skirt.join("/") : "未选择（默认按下装图自动理解）";
  const shortsShapeText = shapeAttrs.shorts.length ? shapeAttrs.shorts.join("/") : "未选择（默认按下装图自动理解）";
  const dressShapeText = shapeAttrs.dress.length ? shapeAttrs.dress.join("/") : "未选择（默认按连衣裙图自动理解）";
  const topMaterialText = shapeAttrs.topMaterial.length ? shapeAttrs.topMaterial.join("/") : "未选择（默认按上衣图自动理解）";
  const bottomMaterialText = shapeAttrs.bottomMaterial.length ? shapeAttrs.bottomMaterial.join("/") : "未选择（默认按下装图自动理解）";
  const dressMaterialText = shapeAttrs.dressMaterial.length ? shapeAttrs.dressMaterial.join("/") : "未选择（默认按连衣裙图自动理解）";
  const modelShapeText = shapeAttrs.model.length ? shapeAttrs.model.join("/") : "未选择（默认按模特图自动理解）";
  const dressCategory = isDressCategory();
  const preset = el.presetSelect.value;
  const presetSceneText = preset === "model-studio"
    ? "目标产物要求：生成模特棚拍图，背景干净、布光可控、商业陈列感强，避免明显外景元素。"
    : preset === "model-outdoor"
      ? "目标产物要求：生成模特外景图，优先街景/建筑/自然环境，画面生活化并保留真实空间氛围，避免纯棚拍背景。"
      : "";
  const outdoorRealismLevel = (el.outdoorRealismSelect?.value || "strong");
  const outdoorRealismText = preset === "model-outdoor"
    ? (outdoorRealismLevel === "extreme"
      ? "外景真实感要求（极强）：人物皮肤保留真实毛孔与微瑕疵，避免塑料皮、蜡像感和过度磨皮；光照必须符合真实环境光逻辑（主光方向、阴影落点、反射关系一致）；保留自然景深与镜头噪点，禁止CG感过强的超净画面。"
      : outdoorRealismLevel === "strong"
        ? "外景真实感要求（强）：人物质感需接近商业实拍，避免塑料感与AI脸；保留真实皮肤纹理和自然阴影，控制锐化与磨皮；环境光、地面接触阴影与背景透视必须一致。"
        : "外景真实感要求（标准）：整体接近商业拍摄，保持自然肤质与环境一致光影。")
    : "";

  const summary = [
    `目标产物: ${target}`,
    `投放渠道: ${channel}`,
    `视觉风格: ${style}`,
    `模特表现: ${modelMood}`,
    `上身产品图数量: ${state.topFiles.length}`,
    `上身背面图数量: ${state.topBackFiles.length}`,
    `下身产品图数量: ${state.bottomFiles.length}`,
    `下身背面图数量: ${state.bottomBackFiles.length}`,
    `模特参考图数量: ${state.modelFiles.length}`,
    `搭配参考图数量: ${state.outfitFiles.length}`,
    `模特背景参考图数量: ${state.modelBgFiles.length}`,
    `细节图数量: ${state.detailFiles.length}`,
    `上身尺寸参考图数量: ${state.fitFiles.length}`,
    dressCategory ? `版型属性(dress): ${dressShapeText}` : `版型属性(top): ${topShapeText}`,
    dressCategory ? "" : `版型属性(背心): ${vestShapeText}`,
    dressCategory ? "" : `版型属性(外套): ${outerwearShapeText}`,
    dressCategory ? "" : `版型属性(针织衫): ${knitShapeText}`,
    dressCategory ? "" : `版型属性(bottom): ${bottomShapeText}`,
    dressCategory ? "" : `版型属性(裤子): ${pantsShapeText}`,
    dressCategory ? "" : `版型属性(短裙): ${skirtShapeText}`,
    dressCategory ? "" : `版型属性(短裤): ${shortsShapeText}`,
    dressCategory ? `面料属性(连衣裙): ${dressMaterialText}` : `面料属性(上衣): ${topMaterialText}`,
    dressCategory ? "" : `面料属性(下装): ${bottomMaterialText}`,
    `版型属性(model): ${modelShapeText}`,
    dressCategory ? `属性来源(dress): ${getShapeSourceHint("dress")}` : `属性来源(top): ${getShapeSourceHint("top")}`,
    dressCategory ? "" : `属性来源(背心): ${getShapeSourceHint("vest")}`,
    dressCategory ? "" : `属性来源(外套): ${getShapeSourceHint("outerwear")}`,
    dressCategory ? "" : `属性来源(针织衫): ${getShapeSourceHint("knit")}`,
    dressCategory ? "" : `属性来源(bottom): ${getShapeSourceHint("bottom")}`,
    dressCategory ? "" : `属性来源(裤子): ${getShapeSourceHint("pants")}`,
    dressCategory ? "" : `属性来源(短裙): ${getShapeSourceHint("skirt")}`,
    dressCategory ? "" : `属性来源(短裤): ${getShapeSourceHint("shorts")}`,
    dressCategory ? `属性来源(连衣裙面料): ${getShapeSourceHint("dressMaterial")}` : `属性来源(上衣面料): ${getShapeSourceHint("topMaterial")}`,
    dressCategory ? "" : `属性来源(下装面料): ${getShapeSourceHint("bottomMaterial")}`,
    `属性来源(model): ${getShapeSourceHint("model")}`,
    `重点卖点: ${selling.length ? selling.join(" / ") : "未填写"}`,
    `禁用项: ${negative.length ? negative.join(" / ") : "未填写"}`,
  ].filter(Boolean).join("\n");

  const prompt = [
    "你是资深女装电商视觉总监。",
    `请基于输入参考图生成${target}，投放渠道为${channel}，整体风格为${style}。`,
    dressCategory
      ? "其中连衣裙产品图仅用于锁定裙装款式、长度、腰线、面料纹理和工艺细节；模特参考图仅用于锁定体型气质、姿态和场景氛围。"
      : "其中上身产品图仅用于锁定上衣款式、颜色、面料纹理和工艺细节；下身产品图仅用于锁定下装款式、颜色、面料纹理和工艺细节；模特参考图仅用于锁定体型气质、姿态和场景氛围。",
    state.outfitFiles.length
      ? "搭配参考图仅用于理解穿搭逻辑（色彩搭配、叠穿层次、配饰关系），并在详情页任务中自动生成穿搭建议图内容。"
      : "",
    state.detailFiles.length
      ? "细节图仅用于强化领口、印花、走线、面料纹理等局部还原，不改变整体版型。"
      : "",
    (el.presetSelect.value === "model-outdoor" && state.modelBgFiles.length)
      ? "模特背景参考图仅用于锁定外景背景风格与空间氛围（如街景/建筑/自然环境），不得改变服装主体。"
      : "",
    (!state.topBackFiles.length && !isDressCategory())
      ? "未上传上衣背面图：默认背面按纯色处理。"
      : "",
    (!state.bottomBackFiles.length && !isDressCategory() && needBottom())
      ? "未上传下装背面图：默认背面按纯色处理。"
      : "",
    state.fitFiles.length
      ? "上身尺寸参考图用于校准上身松量、衣长落点和体积感，不得改变款式与结构。"
      : "",
    dressCategory
      ? "必须保持同一条连衣裙，不得替换为其他裙装或上下装组合。"
      : "必须将上身与下身组合成一套完整穿搭并穿在同一模特身上，不得把上身或下身替换为其他服饰。",
    dressCategory
      ? (shapeAttrs.dress.length
        ? `版型硬约束：连衣裙需匹配属性 ${shapeAttrs.dress.join("、")}，禁止改版。`
        : "版型约束：连衣裙版型默认根据已上传连衣裙图片自动理解与锁定。")
      : (shapeAttrs.top.length || shapeAttrs.bottom.length
        ? `版型硬约束：上衣匹配属性[${shapeAttrs.top.join("、") || "按上衣图自动"}]；下装匹配属性[${shapeAttrs.bottom.join("、") || "按下装图自动"}]。`
        : "版型约束：上衣与下装版型默认根据已上传产品图自动理解与锁定。"),
    !dressCategory && (shapeAttrs.vest.length || shapeAttrs.outerwear.length || shapeAttrs.knit.length || shapeAttrs.pants.length || shapeAttrs.skirt.length || shapeAttrs.shorts.length)
      ? `细分品类约束：背心[${shapeAttrs.vest.join("、") || "按上衣图自动"}]；外套[${shapeAttrs.outerwear.join("、") || "按上衣图自动"}]；针织衫[${shapeAttrs.knit.join("、") || "按上衣图自动"}]；裤子[${shapeAttrs.pants.join("、") || "按下装图自动"}]；短裙[${shapeAttrs.skirt.join("、") || "按下装图自动"}]；短裤[${shapeAttrs.shorts.join("、") || "按下装图自动"}]。`
      : "",
    dressCategory
      ? (shapeAttrs.dressMaterial.length
        ? `连衣裙面料约束：${shapeAttrs.dressMaterial.join("、")}。`
        : "连衣裙面料默认根据连衣裙参考图自动理解。")
      : (shapeAttrs.topMaterial.length || shapeAttrs.bottomMaterial.length
        ? `面料约束：上衣面料[${shapeAttrs.topMaterial.join("、") || "按上衣图自动"}]；下装面料[${shapeAttrs.bottomMaterial.join("、") || "按下装图自动"}]。`
        : "面料约束：上衣与下装面料默认根据对应参考图自动理解。"),
    shapeAttrs.model.length
      ? `模特姿态约束：优先匹配 ${shapeAttrs.model.join("、")}。`
      : "模特姿态约束：默认根据已上传模特参考图自动理解姿态与镜头语言。",
    "禁止改变廓形、松量和长度比例；禁止把宽松改修身、把修身改宽松；禁止把裤长自动拉长或缩短。",
    `模特表现要求: ${modelMood}。`,
    presetSceneText,
    outdoorRealismText,
    selling.length
      ? `核心卖点必须清晰可见: ${selling.join("、")}。`
      : "核心卖点需清晰展示版型、面料和上身效果。",
    "画面需具备商业广告质感、光影自然、构图干净，保证服装主体完整不变形。",
    el.presetSelect.value === "detail"
      ? "请预留文案区域，便于后续拼接电商详情页，结构分区清楚。"
      : "请输出适合电商五图使用的画面，包含主图、场景、细节方向。",
    negative.length
      ? `严格避免: ${negative.join("、")}。`
      : "避免低清晰度、过曝、肢体畸变、背景杂乱和风格漂移。",
  ].filter(Boolean).join(" ");

  return { summary, prompt };
}

function composePromptFromIntent() {
  const { summary, prompt } = buildIntent();
  el.intentSummary.textContent = summary;
  el.promptInput.value = prompt;
  log("已根据你的选择自动生成 Prompt。", "ok");
}

function applyOutdoorCommercialPreset() {
  if (el.presetSelect) el.presetSelect.value = "model-outdoor";
  if (el.channelSelect) el.channelSelect.value = "multi";
  if (el.styleSelect) el.styleSelect.value = "premium";
  if (el.modelMoodSelect) el.modelMoodSelect.value = "graceful";
  if (el.outdoorRealismSelect) el.outdoorRealismSelect.value = "extreme";
  if (el.autoConsistencyModeSelect) el.autoConsistencyModeSelect.value = "on";
  if (el.consistencyLockSelect) el.consistencyLockSelect.value = "on";
  if (el.fiveAnchorLockSelect) el.fiveAnchorLockSelect.value = "on";
  if (el.anchorManualConfirmSelect) el.anchorManualConfirmSelect.value = "on";
  if (el.fiveAutoRetrySelect) el.fiveAutoRetrySelect.value = "on";
  if (el.modelShotCountInput) el.modelShotCountInput.value = "6";

  const negTokens = ["塑料皮", "蜡像感", "过度磨皮", "CG感", "过度HDR", "皮肤过分平滑", "棚拍白底"];
  const existing = (el.negativeInput?.value || "").split(",").map((x) => x.trim()).filter(Boolean);
  const merged = [...existing];
  negTokens.forEach((t) => {
    if (!merged.includes(t)) merged.push(t);
  });
  if (el.negativeInput) el.negativeInput.value = merged.join(",");

  toggleDetailSixPanel();
  syncModelShotCountUi();
  composePromptFromIntent();
  saveConfig();
  log("已应用一键预设：商业形象片（外景）。", "ok");
}

function getDefaultDetailTemplateText() {
  return JSON.stringify(DEFAULT_DETAIL_TEMPLATE, null, 2);
}

function loadDetailTemplateInput() {
  if (!el.detailTemplateJsonInput) return;
  const saved = localStorage.getItem(DETAIL_TEMPLATE_STORAGE_KEY);
  el.detailTemplateJsonInput.value = saved || getDefaultDetailTemplateText();
}

function saveDetailTemplateInput() {
  if (!el.detailTemplateJsonInput) return;
  localStorage.setItem(DETAIL_TEMPLATE_STORAGE_KEY, el.detailTemplateJsonInput.value || getDefaultDetailTemplateText());
}

function getDefaultSizeTableText() {
  return JSON.stringify(DEFAULT_SIZE_TABLE, null, 2);
}

function loadSizeTableInput() {
  if (!el.sizeTableJsonInput) return;
  const saved = localStorage.getItem(SIZE_TABLE_STORAGE_KEY);
  el.sizeTableJsonInput.value = saved || getDefaultSizeTableText();
  if (el.baseSizeInput && !el.baseSizeInput.value.trim()) {
    el.baseSizeInput.value = "36";
  }
}

function saveSizeTableInput() {
  if (!el.sizeTableJsonInput) return;
  localStorage.setItem(SIZE_TABLE_STORAGE_KEY, el.sizeTableJsonInput.value || getDefaultSizeTableText());
}

function parseSizeTableFromInput() {
  const raw = (el.sizeTableJsonInput?.value || "").trim();
  const data = raw ? JSON.parse(raw) : DEFAULT_SIZE_TABLE;
  if (!data || typeof data !== "object") throw new Error("尺码数据必须是对象");
  if (!Array.isArray(data.rows) || !data.rows.length) throw new Error("尺码数据 rows 必须是非空数组");
  const sizeKey = String(data.sizeKey || "尺码");
  const unit = String(data.unit || "cm");
  return { unit, sizeKey, rows: data.rows };
}

function normalizeOcrSizeTable(data) {
  if (!data || typeof data !== "object") throw new Error("OCR 数据为空");
  const unit = String(data.unit || "cm");
  const sizeKey = String(data.sizeKey || "尺码");
  const rows = Array.isArray(data.rows) ? data.rows : [];
  if (!rows.length) throw new Error("OCR 未识别到 rows");
  const normalizedRows = rows
    .filter((row) => row && typeof row === "object")
    .map((row) => {
      const out = {};
      Object.keys(row).forEach((k) => {
        const key = String(k).trim();
        const val = row[k];
        if (val === null || val === undefined || String(val).trim() === "") return;
        if (key === sizeKey || key === "尺码" || /size/i.test(key)) {
          out[sizeKey] = String(val).trim();
          return;
        }
        const num = Number(String(val).replace(/[^[\d.-]]/g, ""));
        out[key] = Number.isFinite(num) ? num : String(val).trim();
      });
      return out;
    })
    .filter((row) => Object.keys(row).length > 0);
  if (!normalizedRows.length) throw new Error("OCR 结果无有效行");
  return { unit, sizeKey, rows: normalizedRows };
}

async function fillSizeTableFromGuide() {
  try {
    if (el.fillSizeTableFromGuideBtn) {
      el.fillSizeTableFromGuideBtn.disabled = true;
      el.fillSizeTableFromGuideBtn.textContent = "识别中...";
    }
    const imageUrl = await ensureSizeGuideUploaded();
    if (!imageUrl) {
      throw new Error("请先上传第4部分尺寸图并生成临时链接");
    }
    const res = await fetch("/api/ocr-size-table", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ imageUrl }),
    });
    const data = await res.json();
    if (!res.ok || !data?.ok) {
      throw new Error(data?.error || `HTTP ${res.status}`);
    }
    const normalized = normalizeOcrSizeTable(data.data);
    if (el.sizeTableJsonInput) {
      el.sizeTableJsonInput.value = JSON.stringify(normalized, null, 2);
    }
    saveSizeTableInput();
    if (el.baseSizeInput && !el.baseSizeInput.value.trim()) {
      el.baseSizeInput.value = "36";
    }
    log(`尺寸图识别完成，已填充 ${normalized.rows.length} 条尺码数据。`, "ok");
  } catch (err) {
    log(`尺寸图识别失败: ${err.message}`, "error");
  } finally {
    if (el.fillSizeTableFromGuideBtn) {
      el.fillSizeTableFromGuideBtn.disabled = false;
      el.fillSizeTableFromGuideBtn.textContent = "按已上传尺寸图自动填充（36基准）";
    }
  }
}

function pickBaseSizeRow(sizeTable) {
  const targetSize = (el.baseSizeInput?.value || "36").trim() || "36";
  const sizeKey = sizeTable.sizeKey;
  const exact = sizeTable.rows.find((row) => String(row?.[sizeKey] ?? "").trim() === targetSize);
  if (exact) return { targetSize, row: exact };
  const fallback = sizeTable.rows.find((row) => String(row?.[sizeKey] ?? "").trim() === "36") || sizeTable.rows[0];
  return { targetSize, row: fallback };
}

function formatBaseSizeRowText(sizeTable, row) {
  const sizeKey = sizeTable.sizeKey;
  const keys = Object.keys(row || {}).filter((k) => k !== sizeKey);
  const segs = keys.map((k) => `${k}:${row[k]}${sizeTable.unit}`);
  return `基准尺码${sizeKey}=${row[sizeKey]}，关键尺寸为 ${segs.join("，")}`;
}

function filterRowByTemplateType(row, sizeKey, templateType) {
  if (!row || typeof row !== "object") return row;
  if (templateType === "auto") return row;
  const keepByType = {
    dress: [sizeKey, "衣长", "胸围", "腰围", "肩宽", "袖长", "袖宽", "袖口", "下摆围"],
    tops: [sizeKey, "衣长", "胸围", "肩宽", "袖长", "袖宽", "袖口", "下摆围"],
    pants: [sizeKey, "裤长", "腰围", "臀围", "大腿围", "裤脚口", "脚口", "裆长", "前裆", "后裆"],
  };
  const keepKeys = keepByType[templateType] || [sizeKey];
  const out = {};
  keepKeys.forEach((k) => {
    if (row[k] !== undefined) out[k] = row[k];
  });
  if (!out[sizeKey] && row[sizeKey] !== undefined) out[sizeKey] = row[sizeKey];
  return out;
}

function parseDetailTemplateFromInput() {
  const raw = (el.detailTemplateJsonInput?.value || "").trim();
  if (!raw) return DEFAULT_DETAIL_TEMPLATE;
  try {
    const allowedSuggestionLevels = ["conservative", "balanced", "aggressive"];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || !parsed.length) throw new Error("模板必须是非空数组");
    const normalized = parsed.map((item, idx) => {
      if (!item || typeof item !== "object") throw new Error(`第 ${idx + 1} 项不是对象`);
      const key = String(item.key || `part${idx + 1}`);
      const name = String(item.name || `第${idx + 1}部分`);
      const instruction = String(item.instruction || "").trim();
      if (!instruction) throw new Error(`第 ${idx + 1} 项 instruction 不能为空`);
      const out = { key, name, instruction };
      if (item.themeField) out.themeField = String(item.themeField);
      if (item.fallbackTheme) out.fallbackTheme = String(item.fallbackTheme);
      if (item.needsSizeGuide) out.needsSizeGuide = true;
      if (item.suggestionLevel) {
        const level = String(item.suggestionLevel);
        if (!allowedSuggestionLevels.includes(level)) {
          throw new Error(`第 ${idx + 1} 项 suggestionLevel 无效: ${level}，可选值为 ${allowedSuggestionLevels.join("/")}`);
        }
        out.suggestionLevel = level;
      }
      return out;
    });
    return normalized;
  } catch (err) {
    throw new Error(`详情页模板 JSON 解析失败: ${err.message}`);
  }
}

function renderSizeGuideThumb() {
  if (!el.sizeThumb) return;
  el.sizeThumb.innerHTML = "";
  if (!sizeGuideFile) return;
  const box = document.createElement("div");
  box.className = "thumb-item";
  const p = URL.createObjectURL(sizeGuideFile);
  box.innerHTML = `
    <img src="${p}" alt="size-guide" />
    <div class="cap">尺寸图（第4部分）</div>
  `;
  el.sizeThumb.appendChild(box);
}

async function ensureSizeGuideUploaded() {
  if (!sizeGuideFile) return "";
  if (sizeGuideUrl) return sizeGuideUrl;
  log("开始上传尺寸图...", "info");
  sizeGuideUrl = await uploadOne(sizeGuideFile, "size-guide");
  if (el.sizeGuideUploadUrl) el.sizeGuideUploadUrl.textContent = sizeGuideUrl;
  if (el.uploadSizeGuideBtn) el.uploadSizeGuideBtn.textContent = "尺寸图上传成功";
  log("尺寸图上传成功。", "ok");
  return sizeGuideUrl;
}

async function uploadSizeGuideOnly() {
  try {
    if (!sizeGuideFile) {
      log("请先选择第4部分尺寸图。", "error");
      return;
    }
    if (el.uploadSizeGuideBtn) {
      el.uploadSizeGuideBtn.disabled = true;
      el.uploadSizeGuideBtn.textContent = "上传中...";
    }
    sizeGuideUrl = await uploadOne(sizeGuideFile, "size-guide");
    if (el.sizeGuideUploadUrl) el.sizeGuideUploadUrl.textContent = sizeGuideUrl;
    if (el.uploadSizeGuideBtn) el.uploadSizeGuideBtn.textContent = "尺寸图上传成功";
    log("第4部分尺寸图临时链接已生成。", "ok");
  } catch (err) {
    if (el.uploadSizeGuideBtn) el.uploadSizeGuideBtn.textContent = "上传失败，点击重试";
    log(`第4部分尺寸图上传失败: ${err.message}`, "error");
  } finally {
    if (el.uploadSizeGuideBtn) el.uploadSizeGuideBtn.disabled = false;
  }
}

function detailSixPrompts(basePrompt, sizeHintText, template) {
  const part2 = (el.detailPart2Input?.value || "").trim() || "场景穿搭卖点（通勤/日常）";
  const part3 = (el.detailPart3Input?.value || "").trim() || "版型与细节拆解（领口/袖口/走线/口袋）";
  const hasOutfitRefs = state.uploadedUrls.outfit.filter(Boolean).length > 0;
  const suggestionLevel = el.outfitSuggestionLevelSelect?.value || "balanced";
  const suggestionRuleMap = {
    conservative: "建议以安全、易落地为优先，沿用基础配色与常规搭配，不做高风险撞色或复杂叠穿。",
    balanced: "建议兼顾实穿与视觉亮点，使用1个主亮点单品或配色变化，保持电商转化友好。",
    aggressive: "建议强调风格表达和记忆点，可使用更鲜明配色对比、层次叠穿与个性化配件，但需保持服装主体真实。",
  };
  const suggestionRule = suggestionRuleMap[suggestionLevel] || suggestionRuleMap.balanced;
  const preset = el.presetSelect.value;
  const detailModelSceneText = preset === "model-studio"
    ? "详情页模特画面统一要求：优先棚拍风格（干净背景、可控布光、商业陈列感）。"
    : preset === "model-outdoor"
      ? "详情页模特画面统一要求：优先外景风格（街景、建筑或自然环境，真实生活化氛围）。"
      : "";
  let baseSizeRuleText = "";
  try {
    const sizeTable = parseSizeTableFromInput();
    const picked = pickBaseSizeRow(sizeTable);
    const templateType = el.sizeTemplateTypeSelect?.value || "auto";
    const filtered = filterRowByTemplateType(picked.row, sizeTable.sizeKey, templateType);
    baseSizeRuleText = formatBaseSizeRowText(sizeTable, filtered);
  } catch (_err) {
    baseSizeRuleText = "";
  }
  const themeMap = { part2, part3 };
  return template.map((item, idx) => {
    const title = item.name || `第${idx + 1}部分`;
    const sectionLabel = `【详情页${title}】`;
    const themeField = item.themeField;
    const themeVal = themeField ? (themeMap[themeField] || item.fallbackTheme || "") : "";
    const themeText = themeVal ? `该部分主题为：${themeVal}。` : "";
    const sizeText = item.needsSizeGuide
      ? (sizeHintText || "如无尺寸参考图，请输出可后续替换数据的规范尺寸表版式。")
      : "";
    const itemLevel = item.suggestionLevel || suggestionLevel;
    const itemSuggestionRule = suggestionRuleMap[itemLevel] || suggestionRule;
    const outfitText = hasOutfitRefs
      ? `已提供搭配参考图，请先理解其配色、层次与单品组合逻辑，并在该分段输出中给出可执行的穿搭建议文案与对应视觉表达。穿搭建议强度要求：${itemSuggestionRule}`
      : "";
    return {
      key: item.key || `part${idx + 1}`,
      name: title,
      prompt: `${sectionLabel}${basePrompt} 输出单张详情页分段图。${themeText}要求：${item.instruction} ${detailModelSceneText} ${outfitText} ${sizeText} ${baseSizeRuleText}。请以该基准尺码还原服装体积、松量和长度落点。禁止拼图、禁止分屏、禁止九宫格。`,
      needsSizeGuide: Boolean(item.needsSizeGuide),
    };
  });
}

function renderDetailSixResult(items) {
  const txt = items.map((it, idx) => {
    const stateText = it.error ? `失败: ${it.error}` : `状态: ${it.state || "unknown"}`;
    const title = it.name || `第${idx + 1}部分`;
    return `${title} | taskId=${it.taskId || "(none)"} | ${stateText}`;
  }).join("\n");
  el.batchResultBox.textContent = txt || "暂无六段任务结果";
}

function appendDetailSectionResult(sectionName, taskId, urls) {
  if (!el.resultGallery || !urls.length) return;
  let group = el.resultGallery.querySelector(`details[data-detail-section-task="${taskId}"]`);
  if (!group) {
    group = document.createElement("details");
    group.className = "result-group";
    group.open = true;
    group.setAttribute("data-detail-section-task", taskId);
    group.innerHTML = `<summary>${sectionName}</summary><div class="result-group-grid"></div>`;
    el.resultGallery.appendChild(group);
  }
  const grid = group.querySelector(".result-group-grid");
  urls.forEach((url, idx) => {
    const key = `${taskId}::${url}`;
    if (state.renderedResultKeys.has(key)) return;
    state.renderedResultKeys.add(key);
    state.resultFiles.push({ taskId, url });
    const card = document.createElement("div");
    card.className = "result-card";
    card.innerHTML = `<img src="${url}" alt="detail-${taskId}-${idx + 1}" /><div class="meta"><div>${sectionName}</div><a href="${url}" target="_blank" rel="noopener noreferrer">查看原图</a></div>`;
    grid.appendChild(card);
  });
}

async function createDetailSixTasks() {
  if (!(await showPreCreateConfirmDialog("详情页六段并发生成"))) {
    log("你已取消本次任务创建。", "error");
    return;
  }
  const hints = configPathHints();
  if (!hints.createOk) {
    log("任务创建地址建议填写 /api/create-task。当前不是本地代理路径。", "error");
    return;
  }
  const apiKey = el.apiKey.value.trim();
  const baseUrls = mergedInputUrls();
  if (!baseUrls.length) return log("请先上传图片并获取临时地址。", "error");
  if (isDressCategory()) {
    if (!state.uploadedUrls.dress.filter(Boolean).length || !state.uploadedUrls.model.filter(Boolean).length) {
      return log("连衣裙模式下请确保连衣裙图与模特图已上传成功。搭配图可选。", "error");
    }
  } else if (!state.uploadedUrls.top.filter(Boolean).length || !state.uploadedUrls.model.filter(Boolean).length) {
    return log("请确保上衣正面图与模特图已上传成功。", "error");
  } else if (needBottom() && !state.uploadedUrls.bottom.filter(Boolean).length) {
    return log("当前品类需要下装，请上传下身产品图（正面）。", "error");
  } else if (needOutdoorBg() && !state.uploadedUrls.modelBg.filter(Boolean).length) {
    return log("当前品类包含外景，请上传模特背景参考图。", "error");
  }
  if (!el.promptInput.value.trim()) composePromptFromIntent();
  if (!el.promptInput.value.trim()) return log("Prompt 不能为空。", "error");

  let template;
  let sizeTable;
  try {
    template = parseDetailTemplateFromInput();
    saveDetailTemplateInput();
    sizeTable = parseSizeTableFromInput();
    saveSizeTableInput();
  } catch (err) {
    log(err.message, "error");
    return;
  }

  const picked = pickBaseSizeRow(sizeTable);
  if (String(picked.row?.[sizeTable.sizeKey] ?? "").trim() !== picked.targetSize) {
    log(`未找到尺码 ${picked.targetSize}，已自动回退到 ${sizeTable.sizeKey}=${picked.row?.[sizeTable.sizeKey] ?? "未知"}。`, "error");
  } else {
    log(`已按基准尺码 ${picked.targetSize} 提取尺寸数据。`, "ok");
  }

  el.batchResultBox.textContent = "详情页六段任务创建中...";
  const created = [];
  state.batchTaskIds = [];
  state.latestBatchTaskIds = [];

  let part4InputUrls = baseUrls;
  const uploadedSizeUrl = await ensureSizeGuideUploaded();
  const sizeHintText = uploadedSizeUrl ? `尺寸参考图已提供，请优先读取并使用其中的尺寸数据：${uploadedSizeUrl}` : "";
  if (uploadedSizeUrl) {
    part4InputUrls = baseUrls.concat([uploadedSizeUrl]);
  }

  const prompts = detailSixPrompts(el.promptInput.value.trim(), sizeHintText, template);

  const createOne = async (item, idx) => {
    const payload = {
      model: "gpt-image-2-image-to-image",
      input: {
        prompt: item.prompt,
        input_urls: item.key === "part4" ? part4InputUrls : baseUrls,
        aspect_ratio: el.ratioSelect.value,
        resolution: el.resolutionSelect.value,
      },
    };
    const callback = el.callbackUrl.value.trim();
    if (callback) payload.callBackUrl = callback;

    log(`创建详情页任务 ${idx + 1}/${prompts.length}（${item.name}）...`);
    const res = await fetch(el.createTaskUrl.value.trim(), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(apiKey ? { Authorization: `Bearer ${apiKey}` } : {}),
      },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (!res.ok || data.code !== 200) {
      throw new Error(data.msg || `HTTP ${res.status}`);
    }
    const taskId = data.data?.taskId || "";
    state.batchTaskIds.push(taskId);
    state.latestBatchTaskIds.push(taskId);
    created.push({ name: item.name, taskId, state: "created" });
    renderDetailSixResult(created);
    return { ...item, taskId };
  };

  const settled = await Promise.allSettled(prompts.map((p, idx) => createOne(p, idx)));
  const successItems = [];
  settled.forEach((ret, idx) => {
    if (ret.status === "fulfilled") {
      successItems.push(ret.value);
      log(`详情页任务创建成功：${ret.value.name} ${ret.value.taskId}`, "ok");
      return;
    }
    const failed = { name: prompts[idx].name, taskId: "(none)", error: ret.reason?.message || "创建失败" };
    created.push(failed);
    renderDetailSixResult(created);
    log(`详情页任务创建失败：${prompts[idx].name} ${failed.error}`, "error");
  });

  if (!successItems.length) {
    log("详情页六段任务创建全部失败。", "error");
    return;
  }

  log("开始并发轮询详情页六段任务状态...", "info");
  const pollSettled = await Promise.allSettled(
    successItems.map(async (item) => {
      const detail = await pollUntilDone(item.taskId, apiKey);
      const urls = parseResultUrls(detail);
      appendResultCards(item.taskId, urls);
      appendDetailSectionResult(item.name, item.taskId, urls);
      return { name: item.name, taskId: item.taskId, state: detail?.state || "unknown", urlsCount: urls.length };
    }),
  );

  const finalRows = [];
  pollSettled.forEach((ret, idx) => {
    if (ret.status === "fulfilled") {
      finalRows.push({ name: ret.value.name, taskId: ret.value.taskId, state: `success（${ret.value.urlsCount}张）` });
      return;
    }
    finalRows.push({ name: successItems[idx].name, taskId: successItems[idx].taskId, error: ret.reason?.message || "轮询失败" });
  });
  renderDetailSixResult(finalRows);
}

function getExt(name) {
  if (!name.includes(".")) return ".png";
  return name.slice(name.lastIndexOf("."));
}

function readByPath(obj, path) {
  return path
    .split(".")
    .map((k) => k.trim())
    .filter(Boolean)
    .reduce((acc, key) => (acc && typeof acc === "object" ? acc[key] : undefined), obj);
}

async function uploadOne(file, seqName) {
  const uploadApiUrl = el.uploadApiUrl.value.trim();
  if (!uploadApiUrl) {
    throw new Error("请先填写临时上传地址 API。");
  }
  const method = el.uploadMethodSelect.value || "POST";
  const bodyMode = el.uploadBodyModeSelect.value || "multipart";
  const fieldName = el.uploadFieldNameInput.value.trim() || "file";
  const urlField = el.uploadUrlFieldInput.value.trim() || "url";
  const ext = getExt(file.name);
  const renamed = new File([file], `${seqName}${ext}`, { type: file.type || "image/png" });
  let body;
  const headers = {};
  const apiKey = el.apiKey?.value?.trim();
  if (apiKey) {
    headers.Authorization = `Bearer ${apiKey}`;
  }

  if (bodyMode === "raw") {
    body = renamed;
    headers["Content-Type"] = renamed.type || "application/octet-stream";
    headers["X-Filename"] = renamed.name;
  } else {
    const form = new FormData();
    form.append(fieldName, renamed);
    body = form;
  }

  const res = await fetch(uploadApiUrl, { method, headers, body });
  const rawText = await res.text();
  let data;
  try {
    data = rawText ? JSON.parse(rawText) : {};
  } catch (_err) {
    data = {};
  }

  if (!res.ok) {
    const detail = data?.error || data?.msg || rawText || `HTTP ${res.status}`;
    throw new Error(`上传失败: HTTP ${res.status}; ${detail}`);
  }

  const finalUrl = readByPath(data, urlField);
  if (!finalUrl) {
    throw new Error(`上传接口返回中未找到 URL 字段: ${urlField}`);
  }
  return finalUrl;
}

async function uploadAll() {
  setUploadButtonState("uploading", "上传中...");
  const hints = configPathHints();
  if (!hints.uploadOk) {
    log("上传地址建议填写 /api/upload。当前不是本地代理路径。", "error");
    setUploadButtonState("default", "上传并生成临时链接");
    return;
  }
  if (!totalCount()) {
    log("请先上传产品图与模特相关参考图。", "error");
    setUploadButtonState("default", "上传并生成临时链接");
    return;
  }

  const anchorName = getProductAnchorFileName();
  if (anchorName) {
    log(`本次服装主锚将使用: ${anchorName}`, "info");
  }

  state.uploadedUrls.top = new Array(state.topFiles.length).fill("");
  state.uploadedUrls.topBack = new Array(state.topBackFiles.length).fill("");
  state.uploadedUrls.bottom = new Array(state.bottomFiles.length).fill("");
  state.uploadedUrls.bottomBack = new Array(state.bottomBackFiles.length).fill("");
  state.uploadedUrls.model = new Array(state.modelFiles.length).fill("");
  state.uploadedUrls.fit = new Array(state.fitFiles.length).fill("");
  state.uploadedUrls.outfit = new Array(state.outfitFiles.length).fill("");
  state.uploadedUrls.modelBg = new Array(state.modelBgFiles.length).fill("");
  state.uploadedUrls.detail = new Array(state.detailFiles.length).fill("");
  state.uploadedUrls.dress = new Array(state.dressFiles.length).fill("");

  for (let i = 0; i < state.topFiles.length; i += 1) {
    try {
      const seq = `top-${i + 1}`;
      log(`开始上传 ${seq} ...`);
      const url = await uploadOne(state.topFiles[i], seq);
      state.uploadedUrls.top[i] = url;
      renderImageList();
      renderPayloadPreview();
      log(`${seq} 上传成功。`, "ok");
    } catch (err) {
      log(`上身图第 ${i + 1} 张上传失败: ${err.message}`, "error");
      throw err;
    }
  }

  for (let i = 0; i < state.topBackFiles.length; i += 1) {
    try {
      const seq = `top-back-${i + 1}`;
      log(`开始上传 ${seq} ...`);
      const url = await uploadOne(state.topBackFiles[i], seq);
      state.uploadedUrls.topBack[i] = url;
      renderImageList();
      renderPayloadPreview();
      log(`${seq} 上传成功。`, "ok");
    } catch (err) {
      log(`上身背面图第 ${i + 1} 张上传失败: ${err.message}`, "error");
      throw err;
    }
  }

  for (let i = 0; i < state.bottomFiles.length; i += 1) {
    try {
      const seq = `bottom-${i + 1}`;
      log(`开始上传 ${seq} ...`);
      const url = await uploadOne(state.bottomFiles[i], seq);
      state.uploadedUrls.bottom[i] = url;
      renderImageList();
      renderPayloadPreview();
      log(`${seq} 上传成功。`, "ok");
    } catch (err) {
      log(`下身图第 ${i + 1} 张上传失败: ${err.message}`, "error");
      throw err;
    }
  }

  for (let i = 0; i < state.bottomBackFiles.length; i += 1) {
    try {
      const seq = `bottom-back-${i + 1}`;
      log(`开始上传 ${seq} ...`);
      const url = await uploadOne(state.bottomBackFiles[i], seq);
      state.uploadedUrls.bottomBack[i] = url;
      renderImageList();
      renderPayloadPreview();
      log(`${seq} 上传成功。`, "ok");
    } catch (err) {
      log(`下身背面图第 ${i + 1} 张上传失败: ${err.message}`, "error");
      throw err;
    }
  }

  for (let i = 0; i < state.modelFiles.length; i += 1) {
    try {
      const seq = `model-${i + 1}`;
      log(`开始上传 ${seq} ...`);
      const url = await uploadOne(state.modelFiles[i], seq);
      state.uploadedUrls.model[i] = url;
      renderImageList();
      renderPayloadPreview();
      log(`${seq} 上传成功。`, "ok");
    } catch (err) {
      log(`模特图第 ${i + 1} 张上传失败: ${err.message}`, "error");
      throw err;
    }
  }

  for (let i = 0; i < state.dressFiles.length; i += 1) {
    try {
      const seq = `dress-${i + 1}`;
      log(`开始上传 ${seq} ...`);
      const url = await uploadOne(state.dressFiles[i], seq);
      state.uploadedUrls.dress[i] = url;
      renderImageList();
      renderPayloadPreview();
      log(`${seq} 上传成功。`, "ok");
    } catch (err) {
      log(`连衣裙图第 ${i + 1} 张上传失败: ${err.message}`, "error");
      throw err;
    }
  }

  for (let i = 0; i < state.outfitFiles.length; i += 1) {
    try {
      const seq = `outfit-${i + 1}`;
      log(`开始上传 ${seq} ...`);
      const url = await uploadOne(state.outfitFiles[i], seq);
      state.uploadedUrls.outfit[i] = url;
      renderImageList();
      renderPayloadPreview();
      log(`${seq} 上传成功。`, "ok");
    } catch (err) {
      log(`搭配图第 ${i + 1} 张上传失败: ${err.message}`, "error");
      throw err;
    }
  }

  for (let i = 0; i < state.fitFiles.length; i += 1) {
    try {
      const seq = `fit-${i + 1}`;
      log(`开始上传 ${seq} ...`);
      const url = await uploadOne(state.fitFiles[i], seq);
      state.uploadedUrls.fit[i] = url;
      renderImageList();
      renderPayloadPreview();
      log(`${seq} 上传成功。`, "ok");
    } catch (err) {
      log(`上身尺寸图第 ${i + 1} 张上传失败: ${err.message}`, "error");
      throw err;
    }
  }

  for (let i = 0; i < state.modelBgFiles.length; i += 1) {
    try {
      const seq = `modelBg-${i + 1}`;
      log(`开始上传 ${seq} ...`);
      const url = await uploadOne(state.modelBgFiles[i], seq);
      state.uploadedUrls.modelBg[i] = url;
      renderImageList();
      renderPayloadPreview();
      log(`${seq} 上传成功。`, "ok");
    } catch (err) {
      log(`模特背景图第 ${i + 1} 张上传失败: ${err.message}`, "error");
      throw err;
    }
  }

  for (let i = 0; i < state.detailFiles.length; i += 1) {
    try {
      const seq = `detail-${i + 1}`;
      log(`开始上传 ${seq} ...`);
      const url = await uploadOne(state.detailFiles[i], seq);
      state.uploadedUrls.detail[i] = url;
      renderImageList();
      renderPayloadPreview();
      log(`${seq} 上传成功。`, "ok");
    } catch (err) {
      log(`细节图第 ${i + 1} 张上传失败: ${err.message}`, "error");
      throw err;
    }
  }

  log("所有图片上传完成。", "ok");
  setUploadButtonState("success", "上传成功，可创建任务");
}

function mergedInputUrls() {
  return state.uploadedUrls.top.concat(state.uploadedUrls.topBack, state.uploadedUrls.bottom, state.uploadedUrls.bottomBack, state.uploadedUrls.dress, state.uploadedUrls.model, state.uploadedUrls.fit, state.uploadedUrls.outfit, state.uploadedUrls.modelBg, state.uploadedUrls.detail).filter(Boolean);
}

function buildTaskInputUrls() {
  const preset = el.presetSelect?.value || "five";
  const dressCategory = isDressCategory();
  const topUrls = state.uploadedUrls.top.filter(Boolean);
  const topBackUrls = state.uploadedUrls.topBack.filter(Boolean);
  const bottomUrls = state.uploadedUrls.bottom.filter(Boolean);
  const bottomBackUrls = state.uploadedUrls.bottomBack.filter(Boolean);
  const dressUrls = state.uploadedUrls.dress.filter(Boolean);
  const modelUrls = state.uploadedUrls.model.filter(Boolean);
  const fitUrls = state.uploadedUrls.fit.filter(Boolean);
  const outfitUrls = state.uploadedUrls.outfit.filter(Boolean);
  const modelBgUrls = state.uploadedUrls.modelBg.filter(Boolean);
  const detailUrls = state.uploadedUrls.detail.filter(Boolean);

  const productAnchor = dressCategory ? dressUrls[0] : topUrls[0];
  const isModelPreset = preset === "model-studio" || preset === "model-outdoor";

  const productUrls = dressCategory
    ? [...dressUrls]
    : [...topUrls, ...topBackUrls, ...bottomUrls, ...bottomBackUrls];

  const base = isModelPreset
    ? [
        ...productUrls,
        ...(preset === "model-outdoor" ? modelBgUrls : []),
        ...modelUrls,
        ...fitUrls,
        ...detailUrls,
      ]
    : [
        ...productUrls,
        ...modelUrls,
        ...fitUrls,
        ...outfitUrls,
        ...modelBgUrls,
        ...detailUrls,
      ];

  if (!productAnchor) return base;
  return [productAnchor, ...base];
}

function fiveShotPrompts(basePrompt) {
  const preset = el.presetSelect?.value || "five";
  const autoConsistencyOn = (el.autoConsistencyModeSelect?.value || "on") === "on";
  const lockOn = (el.consistencyLockSelect?.value || "on") === "on";
  const anchorOn = (el.fiveAnchorLockSelect?.value || "on") === "on";
  const colorAnchor = (el.colorAnchorInput?.value || "").trim();
  const materialAnchor = (el.materialAnchorInput?.value || "").trim();
  const sizeAnchor = (() => {
    try {
      const sizeTable = parseSizeTableFromInput();
      const picked = pickBaseSizeRow(sizeTable);
      return formatBaseSizeRowText(sizeTable, picked.row);
    } catch (_err) {
      return "";
    }
  })();
  const lockText = (lockOn || autoConsistencyOn)
    ? "一致性锁定要求：必须是同一件女装产品，不得替换款式、颜色、面料、纹理、印花、辅料与工艺细节；模特保持同一人设（脸型、发型、妆容、体型一致）；光线基线一致（同色温、同主光方向、同对比度）；背景风格一致，仅允许视角变化；镜头焦段保持中焦，避免透视夸张；禁止结构变形和无中生有的装饰。"
    : "";
  const anchorText = (anchorOn || autoConsistencyOn)
    ? "锚点锁定要求：五张图必须严格保持同一款产品的版型比例、体积感和颜色表现，只允许机位与姿态变化，不允许产品本体变化。"
    : "";
  const colorText = colorAnchor
    ? `颜色锚点要求：主色必须贴合 ${colorAnchor}，禁止偏色、偏灰、偏黄、偏紫。`
    : autoConsistencyOn
      ? "颜色一致性要求：主色保持与参考图一致，禁止偏色、偏灰、偏黄、偏紫。"
      : "";
  const materialText = materialAnchor
    ? `材质锚点要求：材质观感保持 ${materialAnchor}，禁止改成其他质感。`
    : autoConsistencyOn
      ? "材质一致性要求：面料纹理、光泽与垂感保持与参考图一致，禁止材质漂移。"
      : "";
  const sizeText = sizeAnchor
    ? `${sizeAnchor}。请以该基准尺码还原服装松量、长度落点与体积感。`
    : "";

  if (preset === "model-studio" || preset === "model-outdoor") {
    const modelCount = Math.max(1, Math.min(8, Number(el.modelShotCountInput?.value || 8) || 8));
    const modelBgText = preset === "model-outdoor" && state.uploadedUrls.modelBg.filter(Boolean).length
      ? "外景背景硬约束：已提供模特背景参考图，必须按该背景图构建外景（空间关系、透视、地面/墙面/环境元素、光照方向、色温与氛围），禁止忽略背景参考图。"
      : "";
  const outdoorRealismLevel = (el.outdoorRealismSelect?.value || "strong");
  const outdoorRealismRule = preset === "model-outdoor"
    ? (outdoorRealismLevel === "extreme"
      ? "真人实拍硬约束：人物与环境必须呈现商业摄影真实感；保留自然皮肤纹理、毛孔与细小明暗过渡，严禁塑料皮、瓷肌、蜡像脸、过度磨皮、过度HDR、AI合成感边缘。光影关系必须符合外景物理逻辑（主光方向、投影长度、地面接触阴影、反射高光一致）。"
      : outdoorRealismLevel === "strong"
        ? "真人实拍约束：人物需接近商业实拍，不得出现塑料感/蜡感肤质；保留自然肤质纹理与正常皮肤细节；阴影与背景光线方向一致，避免摄影棚硬光感。"
        : "真实感约束：保持自然肤质与外景一致光影，避免明显AI塑料感。")
    : "";
    const sceneRule = preset === "model-studio"
      ? "场景固定为模特棚拍风格：纯净背景、商业布光、无明显外景元素。"
      : "场景固定为模特外景风格：街景/建筑/自然环境真实空间，严禁纯棚拍背景、纯色背景、摄影棚无景深背景。";
    const productHardLock = isDressCategory()
      ? "服装锚定硬约束：必须严格复现输入中的连衣裙产品图（款式、轮廓、长度、颜色、面料纹理、印花与工艺细节），禁止替换成任意其他服装。"
      : "服装锚定硬约束：必须严格复现输入中的上衣产品图（款式、领型、袖型、廓形、颜色、面料纹理、印花与工艺细节），禁止替换成任意其他上衣。模特图只用于人物，不得用于服装款式参考。";
    const fullPrompts = [
      `【机位1-正面平视全身】${basePrompt} 绝对禁止拼接。画面中只允许出现一个完整的模特（单人全身像）。输出必须是单张独立图片，重点呈现正面穿搭与整体比例。严禁在同一画面中出现多个人物、多个姿态、多个视角或分屏排版。${sceneRule}${productHardLock}${modelBgText}${outdoorRealismRule}${lockText}${anchorText}${colorText}${materialText}${sizeText}`,
      `【机位2-左侧90度全侧视】${basePrompt} 绝对禁止拼接。画面中只允许出现一个完整的模特（单人全身像）。输出必须是单张独立图片，重点呈现左侧轮廓、衣长/裤长落点。严禁在同一画面中出现多个人物、多个姿态、多个视角或分屏排版。${sceneRule}${productHardLock}${modelBgText}${outdoorRealismRule}${lockText}${anchorText}${colorText}${materialText}${sizeText}`,
      `【机位3-右侧90度全侧视】${basePrompt} 绝对禁止拼接。画面中只允许出现一个完整的模特（单人全身像）。输出必须是单张独立图片，重点呈现右侧轮廓、腰线与层次。严禁在同一画面中出现多个人物、多个姿态、多个视角或分屏排版。${sceneRule}${productHardLock}${modelBgText}${outdoorRealismRule}${lockText}${anchorText}${colorText}${materialText}${sizeText}`,
      `【机位4-背面主视角】${basePrompt} 绝对禁止拼接。画面中只允许出现一个完整的模特（单人全身像）。输出必须是单张独立图片，重点呈现后片结构与背面廓形。严禁在同一画面中出现多个人物、多个姿态、多个视角或分屏排版。${sceneRule}${productHardLock}${modelBgText}${outdoorRealismRule}${lockText}${anchorText}${colorText}${materialText}${sizeText}`,
      `【机位5-左前45度三分之四视角】${basePrompt} 绝对禁止拼接。画面中只允许出现一个完整的模特（单人全身像）。输出必须是单张独立图片，强调立体感与上身效果。严禁在同一画面中出现多个人物、多个姿态、多个视角或分屏排版。${sceneRule}${productHardLock}${modelBgText}${outdoorRealismRule}${lockText}${anchorText}${colorText}${materialText}${sizeText}`,
      `【机位6-右前45度三分之四视角】${basePrompt} 绝对禁止拼接。画面中只允许出现一个完整的模特（单人全身像）。输出必须是单张独立图片，强调服装轮廓与细节层次。严禁在同一画面中出现多个人物、多个姿态、多个视角或分屏排版。${sceneRule}${productHardLock}${modelBgText}${outdoorRealismRule}${lockText}${anchorText}${colorText}${materialText}${sizeText}`,
      `【机位7-中近景细节特写】${basePrompt} 绝对禁止拼接。画面中只允许出现一个完整的模特（单人中近景）。输出必须是单张独立图片，重点呈现领口、肩线、门襟、面料纹理等细节。严禁在同一画面中出现多个人物、多个姿态、多个视角或分屏排版。${sceneRule}${productHardLock}${modelBgText}${outdoorRealismRule}${lockText}${anchorText}${colorText}${materialText}${sizeText}`,
      `【机位8-动态行走视角】${basePrompt} 绝对禁止拼接。画面中只允许出现一个完整的模特（单人全身动态像）。输出必须是单张独立图片，呈现自然动态与垂感摆动，保持产品一致。严禁在同一画面中出现多个人物、多个姿态、多个视角或分屏排版。${sceneRule}${productHardLock}${modelBgText}${outdoorRealismRule}${lockText}${anchorText}${colorText}${materialText}${sizeText}`,
    ];
    return fullPrompts.slice(0, modelCount);
  }

  return [
    `【角度1-正面主视角】${basePrompt} 输出单张完整图片，1:1还原产品版型、颜色、材质与细节，正面站姿或平视主视角，主体完整不裁切。${lockText}${anchorText}${colorText}${materialText}${sizeText} 禁止拼图、禁止分屏、禁止九宫格、禁止在一张图内排版多个画面。`,
    `【角度2-左侧90度全侧视】${basePrompt} 输出单张完整图片，保持产品一致性，机位为左侧90度全侧面，重点展示侧面轮廓、衣长/裤长落点与腰线比例；禁止出现接近正面的角度。${lockText}${anchorText}${colorText}${materialText}${sizeText} 禁止拼图、禁止分屏、禁止九宫格、禁止在一张图内排版多个画面。`,
    `【角度3-背面主视角】${basePrompt} 输出单张完整图片，保持产品一致性，机位为背面正视，完整展示后片结构、后腰线、后背廓形与后侧细节；禁止出现正面元素。${lockText}${anchorText}${colorText}${materialText}${sizeText} 禁止拼图、禁止分屏、禁止九宫格、禁止在一张图内排版多个画面。`,
    `【角度4-俯视细节特写】${basePrompt} 输出单张完整图片，保持产品一致性，机位为轻俯视中近景，重点展示领口/门襟/肩线/面料纹理等关键细节，保证细节清晰可辨。${lockText}${anchorText}${colorText}${materialText}${sizeText} 禁止拼图、禁止分屏、禁止九宫格、禁止在一张图内排版多个画面。`,
    `【角度5-动态行走三分之四视角】${basePrompt} 输出单张完整图片，保持产品一致性，机位为三分之四全身动态视角（行走或转身瞬间），强调垂感、摆动与真实上身效果，且与前4张构图明显区分。${lockText}${anchorText}${colorText}${materialText}${sizeText} 禁止拼图、禁止分屏、禁止九宫格、禁止在一张图内排版多个画面。`,
  ];
}

function renderPayloadPreview() {
  const topUrls = state.uploadedUrls.top.filter(Boolean);
  const topBackUrls = state.uploadedUrls.topBack.filter(Boolean);
  const bottomUrls = state.uploadedUrls.bottom.filter(Boolean);
  const bottomBackUrls = state.uploadedUrls.bottomBack.filter(Boolean);
  const dressUrls = state.uploadedUrls.dress.filter(Boolean);
  const modelUrls = state.uploadedUrls.model.filter(Boolean);
  const fitUrls = state.uploadedUrls.fit.filter(Boolean);
  const outfitUrls = state.uploadedUrls.outfit.filter(Boolean);
  const modelBgUrls = state.uploadedUrls.modelBg.filter(Boolean);
  const detailUrls = state.uploadedUrls.detail.filter(Boolean);
  const tags = [];
  topUrls.forEach((url, idx) => tags.push({ kind: "product", label: `T${idx + 1}`, url }));
  topBackUrls.forEach((url, idx) => tags.push({ kind: "product", label: `TB${idx + 1}`, url }));
  bottomUrls.forEach((url, idx) => tags.push({ kind: "product", label: `B${idx + 1}`, url }));
  bottomBackUrls.forEach((url, idx) => tags.push({ kind: "product", label: `BB${idx + 1}`, url }));
  dressUrls.forEach((url, idx) => tags.push({ kind: "product", label: `D${idx + 1}`, url }));
  modelUrls.forEach((url, idx) => tags.push({ kind: "model", label: `M${idx + 1}`, url }));
  fitUrls.forEach((url, idx) => tags.push({ kind: "model", label: `F${idx + 1}`, url }));
  outfitUrls.forEach((url, idx) => tags.push({ kind: "outfit", label: `O${idx + 1}`, url }));
  modelBgUrls.forEach((url, idx) => tags.push({ kind: "outfit", label: `BG${idx + 1}`, url }));
  detailUrls.forEach((url, idx) => tags.push({ kind: "product", label: `X${idx + 1}`, url }));

  el.urlTagList.innerHTML = "";
  tags.forEach((tag) => {
    const item = document.createElement("div");
    item.className = `tag-item ${tag.kind}`;
    item.title = `${tag.label} ${tag.url}`;
    item.textContent = `${tag.label} ${tag.url}`;
    el.urlTagList.appendChild(item);
  });

  const payload = {
    model: "gpt-image-2-image-to-image",
    input: {
      prompt: el.promptInput.value.trim(),
      input_urls: topUrls.concat(topBackUrls, bottomUrls, bottomBackUrls, dressUrls, modelUrls, fitUrls, outfitUrls, modelBgUrls, detailUrls),
      aspect_ratio: el.ratioSelect.value,
      resolution: el.resolutionSelect.value,
    },
    meta: {
      top_refs: topUrls,
      top_back_refs: topBackUrls,
      bottom_refs: bottomUrls,
      bottom_back_refs: bottomBackUrls,
      dress_refs: dressUrls,
      model_refs: modelUrls,
      fit_refs: fitUrls,
      outfit_refs: outfitUrls,
      model_bg_refs: modelBgUrls,
      detail_refs: detailUrls,
      counts: {
        top: topUrls.length,
        topBack: topBackUrls.length,
        bottom: bottomUrls.length,
        bottomBack: bottomBackUrls.length,
        dress: dressUrls.length,
        model: modelUrls.length,
        fit: fitUrls.length,
        outfit: outfitUrls.length,
        modelBg: modelBgUrls.length,
        detail: detailUrls.length,
        total: topUrls.length + topBackUrls.length + bottomUrls.length + bottomBackUrls.length + dressUrls.length + modelUrls.length + fitUrls.length + outfitUrls.length + modelBgUrls.length + detailUrls.length,
      },
    },
  };
  el.payloadPreview.textContent = JSON.stringify(payload, null, 2);
}

async function createTask() {
  if (!(await showPreCreateConfirmDialog("创建生成任务"))) {
    log("你已取消本次任务创建。", "error");
    return;
  }
  const hints = configPathHints();
  if (!hints.createOk) {
    log("任务创建地址建议填写 /api/create-task。当前不是本地代理路径。", "error");
    return;
  }
  const apiKey = el.apiKey.value.trim();
  const inputUrls = buildTaskInputUrls();
  if (!inputUrls.length) return log("请先上传图片并获取临时地址。", "error");
  if (isDressCategory()) {
    if (!state.uploadedUrls.dress.filter(Boolean).length || !state.uploadedUrls.model.filter(Boolean).length) {
      return log("连衣裙模式下请确保连衣裙图与模特图已上传成功。搭配图可选。", "error");
    }
  } else if (!state.uploadedUrls.top.filter(Boolean).length || !state.uploadedUrls.model.filter(Boolean).length) {
    return log("请确保上衣正面图与模特图已上传成功。", "error");
  } else if (needBottom() && !state.uploadedUrls.bottom.filter(Boolean).length) {
    return log("当前品类需要下装，请上传下身产品图（正面）。", "error");
  } else if (needOutdoorBg() && !state.uploadedUrls.modelBg.filter(Boolean).length) {
    return log("当前品类包含外景，请上传模特背景参考图。", "error");
  }
  if (!el.promptInput.value.trim()) composePromptFromIntent();
  if (!el.promptInput.value.trim()) return log("Prompt 不能为空。", "error");

  const payload = {
    model: "gpt-image-2-image-to-image",
    input: {
      prompt: el.promptInput.value.trim(),
      input_urls: inputUrls,
      aspect_ratio: el.ratioSelect.value,
      resolution: el.resolutionSelect.value,
    },
  };
  const callback = el.callbackUrl.value.trim();
  if (callback) payload.callBackUrl = callback;
  renderPayloadPreview();

  try {
    log("开始创建任务...");
    const res = await fetch(el.createTaskUrl.value.trim(), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(apiKey ? { Authorization: `Bearer ${apiKey}` } : {}),
      },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (!res.ok || data.code !== 200) throw new Error(data.msg || `HTTP ${res.status}`);
    state.taskId = data.data?.taskId || "";
    log(`任务创建成功，taskId: ${state.taskId}`, "ok");
    try {
      const detail = await pollUntilDone(state.taskId, apiKey);
      const urls = parseResultUrls(detail);
      appendResultCards(state.taskId, urls);
      if (urls.length) {
        log(`已自动抓取结果 ${urls.length} 张并展示。`, "ok");
      } else {
        log("任务成功但未解析到结果 URL，请点查询任务状态查看返回。", "error");
      }
    } catch (err) {
      log(`自动抓取结果失败: ${err.message}`, "error");
    }
  } catch (err) {
    log(`创建任务失败: ${err.message}`, "error");
  }
}

async function queryTask() {
  const hints = configPathHints();
  if (!hints.queryOk) {
    log("任务查询地址建议填写 /api/task-detail。当前不是本地代理路径。", "error");
    return;
  }
  const apiKey = el.apiKey.value.trim();
  if (!state.taskId) return log("暂无 taskId，请先创建任务。", "error");

  try {
    log(`查询任务 ${state.taskId} ...`);
    const url = `${el.queryTaskUrl.value.trim()}?taskId=${encodeURIComponent(state.taskId)}`;
    const res = await fetch(url, {
      method: "GET",
      headers: apiKey ? { Authorization: `Bearer ${apiKey}` } : {},
    });
    const data = await res.json();
    if (!res.ok || data.code !== 200) throw new Error(data.msg || `HTTP ${res.status}`);
    log(`任务状态: ${JSON.stringify(data.data)}`, "ok");
    if (data?.data?.state === "success") {
      const urls = parseResultUrls(data.data);
      appendResultCards(state.taskId, urls);
      if (urls.length) log(`已抓取结果 ${urls.length} 张并展示。`, "ok");
    }
  } catch (err) {
    log(`查询失败: ${err.message}`, "error");
  }
}

async function queryTaskById(taskId, apiKey) {
  const url = `${el.queryTaskUrl.value.trim()}?taskId=${encodeURIComponent(taskId)}`;
  const res = await fetch(url, {
    method: "GET",
    headers: apiKey ? { Authorization: `Bearer ${apiKey}` } : {},
  });
  const data = await res.json();
  if (!res.ok || data.code !== 200) {
    throw new Error(data.msg || `HTTP ${res.status}`);
  }
  return data.data;
}

function renderBatchResult(items) {
  if (Array.isArray(items)) {
    state.batchResultItems = items;
  }
  const sourceItems = Array.isArray(items) ? items : state.batchResultItems;
  const totalPlanned = Number(el.presetSelect?.value === "model-studio" || el.presetSelect?.value === "model-outdoor"
    ? Math.max(1, Math.min(8, Number(el.modelShotCountInput?.value || 8) || 8))
    : fiveShotPrompts(el.promptInput?.value?.trim() || "").length) || 0;
  const createdCount = sourceItems.filter((it) => it.taskId && it.taskId !== "(none)").length;
  const doneCount = sourceItems.filter((it) => !it.error && String(it.state || "").includes("success")).length;
  const failedCount = sourceItems.filter((it) => Boolean(it.error)).length;
  const inProgressCount = Math.max(createdCount - doneCount - failedCount, 0);
  const summary = `计划 ${totalPlanned} 张 | 已创建 ${createdCount} 张 | 进行中 ${inProgressCount} 张 | 已完成 ${doneCount} 张 | 失败 ${failedCount} 张`;
  const visibleItems = sourceItems.filter((it) => {
    if (state.batchResultFilter === "anchor") return it.taskId && it.taskId === state.anchorTaskId;
    if (state.batchResultFilter === "failed") return Boolean(it.error);
    return true;
  });
  const txt = visibleItems
    .map((it, idx) => {
      const anchorTag = it.taskId && it.taskId === state.anchorTaskId ? " [锚点图]" : "";
      const stateText = it.error ? `失败: ${it.error}` : `状态: ${it.state || "unknown"}`;
      return `#${idx + 1}${anchorTag} taskId=${it.taskId} ${stateText}`;
    })
    .join("\n");
  const filterLabel = state.batchResultFilter === "anchor" ? "筛选：仅看锚点" : state.batchResultFilter === "failed" ? "筛选：仅看失败" : "筛选：显示全部";
  el.batchResultBox.textContent = txt ? `${summary}\n${filterLabel}\n${txt}` : `${summary}\n${filterLabel}\n暂无批量任务结果`;
}

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function showAnchorConfirmDialog(anchorUrl, remainingCount, taskId = "", failSummary = "", retryCount = 0, retryLimit = 5) {
  return new Promise((resolve) => {
    const dlg = document.createElement("dialog");
    dlg.style.width = "min(560px, 92vw)";
    dlg.style.border = "1px solid #d8d8d8";
    dlg.style.borderRadius = "12px";
    dlg.style.padding = "0";
    dlg.innerHTML = `
      <form method="dialog" style="margin:0;">
        <div style="padding:16px 16px 8px;font-weight:700;">主锚图确认</div>
        <div style="padding:0 16px 8px;color:#555;line-height:1.6;">请确认当前主锚图是否满意。确认后将继续生成其余 ${remainingCount} 张，取消将中止后续任务。</div>
        <div style="padding:0 16px 6px;color:#666;font-size:12px;line-height:1.6;">主锚任务ID：${escapeHtml(taskId || "(unknown)")}</div>
        <div style="padding:0 16px 6px;color:#666;font-size:12px;line-height:1.6;">主锚重生次数：${retryCount}/${retryLimit}</div>
        ${anchorUrl ? `<div style="padding:0 16px 8px;"><a href="${escapeHtml(anchorUrl)}" target="_blank" rel="noopener noreferrer" style="font-size:12px;">查看主锚原图</a></div>` : ""}
        ${failSummary ? `<div style="margin:0 16px 8px;padding:8px 10px;border-radius:8px;background:#fff7ed;color:#9a3412;font-size:12px;line-height:1.6;">提示：${escapeHtml(failSummary)}</div>` : ""}
        <div style="padding:8px 16px 0;"><img src="${escapeHtml(anchorUrl)}" alt="anchor-preview" style="width:100%;max-height:56vh;object-fit:contain;border-radius:8px;border:1px solid #eee;background:#fafafa;" /></div>
        <div style="display:flex;gap:10px;justify-content:flex-end;padding:14px 16px 16px;">
          <button value="cancel" style="padding:8px 14px;border:1px solid #ccc;background:#fff;border-radius:8px;cursor:pointer;">取消</button>
          <button value="retry" style="padding:8px 14px;border:1px solid #ccc;background:#fff;border-radius:8px;cursor:pointer;">重生主锚</button>
          <button value="ok" style="padding:8px 14px;border:0;background:#111;color:#fff;border-radius:8px;cursor:pointer;">确认并继续</button>
        </div>
      </form>
    `;
    document.body.appendChild(dlg);
    const cleanup = () => {
      try {
        dlg.close();
      } catch (_err) {
        // ignore
      }
      dlg.remove();
    };
    dlg.addEventListener("close", () => {
      const action = dlg.returnValue === "ok" || dlg.returnValue === "retry" ? dlg.returnValue : "cancel";
      cleanup();
      resolve(action);
    }, { once: true });
    dlg.showModal();
  });
}

function parseResultUrls(taskData) {
  const raw = taskData?.resultJson;
  if (!raw) return [];
  try {
    const parsed = typeof raw === "string" ? JSON.parse(raw) : raw;
    if (Array.isArray(parsed?.resultUrls)) return parsed.resultUrls;
    if (Array.isArray(parsed?.images)) return parsed.images;
    return [];
  } catch (_err) {
    return [];
  }
}

function appendResultCards(taskId, urls) {
  if (!el.resultGallery || !urls.length) return;
  urls.forEach((url, idx) => {
    const key = `${taskId}::${url}`;
    if (state.renderedResultKeys.has(key)) return;
    state.renderedResultKeys.add(key);
    state.resultFiles.push({ taskId, url });
    const card = document.createElement("div");
    card.className = "result-card";
    card.innerHTML = `
      <img src="${url}" alt="result-${taskId}-${idx + 1}" />
      <div class="meta">
        <div><a href="${url}" target="_blank" rel="noopener noreferrer">查看原图</a></div>
      </div>
    `;
    el.resultGallery.appendChild(card);
  });
}

function buildDownloadName(index) {
  const sku = (el.skuInput?.value || "").trim();
  const base = (sku || "image").replace(/[\\/:*?"<>|\s]+/g, "-");
  return `${base}-${String(index + 1).padStart(2, "0")}.jpg`;
}

function coverAspectByPlatform(platform) {
  return platform === "wechat" ? "3:4" : "9:16";
}

function buildCoverPrompt() {
  const platform = el.coverPlatformSelect.value;
  const style = el.coverStyleSelect.value;
  const intensity = el.coverIntensitySelect?.value || "magazine";
  const hook = (el.coverHookInput.value || "").trim() || "简约高级穿搭";

  const styleMap = {
    clean: "时尚杂志感的干净高级商业风",
    impact: "时尚刊头级高对比视觉冲击",
    story: "时尚叙事感与剧情氛围",
    minimal: "杂志留白感极简风",
    trend: "潮流街拍与编辑策划感",
    luxury: "轻奢质感与高级材质表达",
    fresh: "清新自然与高质感通透光影",
    retro: "复古刊物氛围与电影感颗粒",
  };
  const styleText = styleMap[style] || styleMap.clean;
  const platformText = platform === "wechat" ? "视频号" : "抖音";
  const intensityMap = {
    magazine: "强调杂志封面专业感与品牌调性",
    viral: "强调首屏抓眼与高点击传播感",
    minimal: "强调克制留白与低噪点高级感",
  };
  const intensityRuleMap = {
    magazine: "刊头、主标题与副文案比例协调，画面信息密度中等，兼顾时尚感与可读性",
    viral: "对比更强、标题更醒目、主视觉更近景，允许适度张力但避免俗艳和促销感",
    minimal: "减少文案占比与装饰元素，突出服装质感与轮廓线条，保持安静高级",
  };
  const intensityText = intensityMap[intensity] || intensityMap.magazine;
  const intensityRule = intensityRuleMap[intensity] || intensityRuleMap.magazine;
  const fontTone = el.coverFontToneSelect?.value || "serif";
  const fontToneMap = {
    serif: "采用 Serif 字体气质，强调时尚杂志与刊物感",
    sans: "采用 Sans 字体气质，强调现代、利落、数字媒体感",
  };
  const fontToneText = fontToneMap[fontTone] || fontToneMap.serif;
  const fontFamilyMap = {
    auto: "AI自动生成（不指定）",
    "source-serif": "思源宋体（Source Han Serif / Noto Serif CJK）",
    "source-sans": "思源黑体（Source Han Sans / Noto Sans CJK）",
    "youshe-title": "优设标题黑",
    "harmonyos-sans": "HarmonyOS Sans",
    "canger-yumo": "仓耳与墨",
    "zcool-gdh": "站酷高端黑",
    montserrat: "Montserrat",
  };
  const titleFont = fontFamilyMap[el.coverTitleFontSelect?.value || "auto"] || fontFamilyMap.auto;
  const subtitleFont = fontFamilyMap[el.coverSubtitleFontSelect?.value || "auto"] || fontFamilyMap.auto;
  const bodyFont = fontFamilyMap[el.coverBodyFontSelect?.value || "auto"] || fontFamilyMap.auto;
  const fontWeightMap = {
    auto: "系统自动推荐（按版面层级自动分配）",
    light: "Light",
    regular: "Regular",
    medium: "Medium",
    semibold: "Semibold",
    bold: "Bold",
    black: "Black",
  };
  const titleWeight = fontWeightMap[el.coverTitleWeightSelect?.value || "auto"] || fontWeightMap.auto;
  const subtitleWeight = fontWeightMap[el.coverSubtitleWeightSelect?.value || "auto"] || fontWeightMap.auto;
  const bodyWeight = fontWeightMap[el.coverBodyWeightSelect?.value || "auto"] || fontWeightMap.auto;
  const fontCopyrightHint = "优先采用可商用或系统常见字体，不使用存在商业版权风险的字体。";
  const layout = el.coverTitleLayoutSelect?.value || "slash";
  const layoutText =
    layout === "vertical"
      ? "标题采用竖排主词+横排副词布局，整体留白克制"
      : layout === "bold"
        ? "标题采用大字压图布局，仅保留 1-2 个核心大字并配短副标"
        : "标题采用斜杠分割布局（A/B 或 A // B），层级清晰";
  const hasModel = coverRoles.includes("model");
  const hasProduct = coverRoles.includes("product");
  const roleHint = hasModel && hasProduct
    ? "参考图中模特图用于锁定人物形象与姿态，产品图用于锁定服装款式与细节；请将产品真实穿搭到模特身上。"
    : hasProduct
      ? "参考图主要为产品图，请围绕产品做高转化封面构图。"
      : hasModel
        ? "参考图主要为模特图，请保持模特人设并突出穿搭氛围。"
        : "请综合参考图信息完成封面设计。";

  return `基于多张参考图生成单张${platformText}短视频封面，画面比例${coverAspectByPlatform(platform)}，整体视觉参考国际时尚杂志封面语言（editorial cover style），风格为${styleText}，强度策略为${intensityText}。${roleHint} 构图要求模特与服装主体具有明确主次关系，光影有层次，色彩统一且高级，材质细节清晰。版面采用杂志封面设计逻辑：突出主视觉人物与服装，保留顶部刊头区域，标题与副文形成清晰信息层级，边距整齐、排版克制。强度执行要求：${intensityRule}。字体执行要求：${fontToneText}。字体选择要求：标题字体使用${titleFont}（字重${titleWeight}），副标字体使用${subtitleFont}（字重${subtitleWeight}），文案字体使用${bodyFont}（字重${bodyWeight}）；${fontCopyrightHint}。画面简约大气、背景干净、主体突出，文字做减法，仅保留一条核心短句“${hook}”。${layoutText}，并使用高级感字体组合（主标题高识别度，副标题细字重），字重清晰、层级明确、视觉冲击强，增强点击欲；同时保证文字可读，避免乱码、错字和过度花体。禁止拼图、禁止分屏、禁止九宫格、禁止低质贴纸风与廉价促销风。`;
}

function coverPlatformLabel(platform) {
  return platform === "wechat" ? "视频号(3:4)" : "抖音(9:16)";
}

function renderCoverResultGroups() {
  if (!el.coverResultGallery) return;
  el.coverResultGallery.innerHTML = "";

  const toolbar = document.createElement("div");
  toolbar.className = "cover-result-toolbar";
  toolbar.innerHTML = "<strong>封面结果分组</strong>";
  if (el.clearCoverSelectionMemoryBtn) {
    el.clearCoverSelectionMemoryBtn.classList.add("toolbar-action");
    toolbar.appendChild(el.clearCoverSelectionMemoryBtn);
  }
  el.coverResultGallery.appendChild(toolbar);

  ["douyin", "wechat"].forEach((platform) => {
    const list = coverResultState.byPlatform[platform] || [];
    if (!list.length) return;
    const group = document.createElement("details");
    group.className = "result-group";
    group.open = true;
    group.innerHTML = `<summary>${coverPlatformLabel(platform)} · ${list.length} 张</summary>`;

    const grid = document.createElement("div");
    grid.className = "result-group-grid";
    list.forEach((item, idx) => {
      const card = document.createElement("div");
      card.className = "result-card";
      card.innerHTML = `<img src="${item.url}" alt="cover-${platform}-${idx + 1}" /><div class="meta"><label><input type="checkbox" class="js-cover-select-item" data-platform="${platform}" data-url="${item.url}" ${isCoverUrlChecked(platform, item.url) ? "checked" : ""} /> 选择此图</label><div>${coverPlatformLabel(platform)} #${idx + 1}</div><div><a href="${item.url}" target="_blank" rel="noopener noreferrer">查看原图</a></div><div class="row"><button class="btn ghost js-cover-single-download" data-platform="${platform}" data-url="${item.url}" data-index="${idx}">下载单张</button></div></div>`;
      grid.appendChild(card);
    });
    group.appendChild(grid);

    const actionRow = document.createElement("div");
    actionRow.className = "row";
    actionRow.style.padding = "0 10px 12px";
    actionRow.innerHTML = `<button class="btn ghost js-cover-select-all" data-platform="${platform}" data-mode="all">全选</button><button class="btn ghost js-cover-select-all" data-platform="${platform}" data-mode="none">全不选</button><button class="btn secondary js-cover-platform-download-selected" data-platform="${platform}">下载已选单图</button><button class="btn secondary js-cover-platform-zip" data-platform="${platform}">下载${platform === "wechat" ? "视频号" : "抖音"}封面ZIP</button><button class="btn secondary js-cover-platform-psd" data-platform="${platform}">导出${platform === "wechat" ? "视频号" : "抖音"}PSD素材包</button>`;
    group.appendChild(actionRow);

    el.coverResultGallery.appendChild(group);
  });
}

function appendCoverResultCards(platform, taskId, urls) {
  urls.forEach((url) => {
    const key = `${platform}::${taskId}::${url}`;
    if (coverResultState.renderedKeys.has(key)) return;
    coverResultState.renderedKeys.add(key);
    coverResultState.byPlatform[platform].push({ taskId, url });
  });
  renderCoverResultGroups();
  persistCoverSelectionFromDom();
}

async function downloadCoverPlatformZip(platform) {
  const selected = coverResultState.byPlatform[platform] || [];
  if (!selected.length) {
    log(`${coverPlatformLabel(platform)} 暂无可打包图片。`, "error");
    return;
  }
  const skuBase = (el.skuInput?.value || "cover").trim() || "cover";
  const sku = `${skuBase}-${platform}`.replace(/[\\/:*?"<>|\s]+/g, "-");
  const urls = selected.map((x) => x.url);
  try {
    log(`开始打包 ${coverPlatformLabel(platform)} ZIP...`);
    const res = await fetch("/api/download-zip", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sku, urls }),
    });
    if (!res.ok) {
      const txt = await res.text();
      throw new Error(txt || `HTTP ${res.status}`);
    }
    const blob = await res.blob();
    const objUrl = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = objUrl;
    a.download = `${sku}.zip`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(objUrl);
    log(`${coverPlatformLabel(platform)} ZIP 下载成功: ${sku}.zip`, "ok");
  } catch (err) {
    log(`${coverPlatformLabel(platform)} ZIP 下载失败: ${err.message}`, "error");
  }
}

function getSelectedCoverUrlsByPlatform(platform) {
  const root = el.coverResultGallery;
  if (!root) return [];
  const selected = [];
  root.querySelectorAll(`.js-cover-select-item[data-platform="${platform}"]`).forEach((node) => {
    if (!(node instanceof HTMLInputElement)) return;
    if (!node.checked) return;
    const url = node.getAttribute("data-url") || "";
    if (url) selected.push(url);
  });
  return selected;
}

async function downloadSelectedCoverSingles(platform) {
  const urls = getSelectedCoverUrlsByPlatform(platform);
  if (!urls.length) {
    log(`${coverPlatformLabel(platform)} 未选择任何图片。`, "error");
    return;
  }
  const skuBase = (el.skuInput?.value || "cover").trim() || "cover";
  log(`开始下载 ${coverPlatformLabel(platform)} 已选 ${urls.length} 张...`);
  for (let i = 0; i < urls.length; i += 1) {
    const filename = `${skuBase}-${platform}-${String(i + 1).padStart(2, "0")}.jpg`.replace(/[\\/:*?"<>|\s]+/g, "-");
    try {
      await downloadAsFile(urls[i], filename);
      log(`下载成功: ${filename}`, "ok");
      await new Promise((resolve) => setTimeout(resolve, 200));
    } catch (err) {
      log(`下载失败(${filename}): ${err.message}`, "error");
    }
  }
}

async function downloadSingleCover(platform, url, index) {
  const skuBase = (el.skuInput?.value || "cover").trim() || "cover";
  const safeIndex = Number.isFinite(index) ? Number(index) + 1 : 1;
  const filename = `${skuBase}-${platform}-${String(safeIndex).padStart(2, "0")}.jpg`.replace(/[\\/:*?"<>|\s]+/g, "-");
  await downloadAsFile(url, filename);
  log(`下载成功: ${filename}`, "ok");
}

async function exportCoverPlatformPsd(platform) {
  const selected = coverResultState.byPlatform[platform] || [];
  if (!selected.length) {
    log(`${coverPlatformLabel(platform)} 暂无可导出的图片。`, "error");
    if (el.coverActionMsg) el.coverActionMsg.textContent = `${coverPlatformLabel(platform)}暂无可导出的图片。`;
    return;
  }

  const useRealCutout = (el.psdRealCutoutSelect?.value || "off") === "on" ? "on" : "off";
  if (useRealCutout !== "on") {
    const msg = "当前为“否（默认不创建）”，如需创建PSD分层文件，请先切换为“是（创建分层）”。";
    log(msg, "error");
    if (el.coverActionMsg) el.coverActionMsg.textContent = "PSD分层文件未开启，无法导出。";
    return;
  }

  let usageHint = "";
  try {
    const usageRes = await fetch("/api/psd-usage", { method: "GET" });
    if (usageRes.ok) {
      const usage = await usageRes.json();
      const used = Number(usage?.used || 0);
      const limit = Number(usage?.limit || 50);
      usageHint = `创建PSD分层文件每月限额50个，当前所有用户已累计应用${used}次。`;
      log(usageHint, "info");
      if (used >= limit) {
        log(`本月额度已满（${used}/${limit}），暂不可继续创建PSD分层文件。`, "error");
        if (el.coverActionMsg) el.coverActionMsg.textContent = `本月PSD分层额度已满（${used}/${limit}）。`;
        return;
      }
    }
  } catch (_err) {
    // ignore usage check failure
  }

  const confirmed = window.confirm(usageHint || "创建PSD分层文件每月限额50个，当前所有用户已累计应用0次。");
  if (!confirmed) {
    log("已取消创建PSD分层文件。", "info");
    if (el.coverActionMsg) el.coverActionMsg.textContent = "PSD分层文件创建已取消。";
    return;
  }

  const skuBase = (el.skuInput?.value || "cover").trim() || "cover";
  const sku = `${skuBase}-${platform}`.replace(/[\\/:*?"<>|\s]+/g, "-");
  const urls = selected.map((x) => x.url);
  try {
    if (el.coverActionMsg) {
      el.coverActionMsg.textContent = `正在创建${coverPlatformLabel(platform)}PSD分层文件，请稍候...`;
    }
    const res = await fetch("/api/export-psd-pack", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sku, urls, useRealCutout }),
    });
    if (!res.ok) {
      const txt = await res.text();
      throw new Error(txt || `HTTP ${res.status}`);
    }
    const blob = await res.blob();
    const objUrl = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = objUrl;
    a.download = `${sku}-psd-pack.zip`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(objUrl);
    log(`${coverPlatformLabel(platform)} PSD素材包下载成功: ${sku}-psd-pack.zip`, "ok");
    if (el.coverActionMsg) {
      el.coverActionMsg.textContent = `${coverPlatformLabel(platform)}PSD分层文件创建成功：${sku}-psd-pack.zip`;
    }
  } catch (err) {
    log(`${coverPlatformLabel(platform)} PSD素材包下载失败: ${err.message}`, "error");
    if (el.coverActionMsg) {
      el.coverActionMsg.textContent = `${coverPlatformLabel(platform)}PSD分层文件创建失败，请查看日志后重试。`;
    }
  }
}

function clearCoverSelectionMemoryAndResetUi() {
  clearCoverSelectionMemory();
  if (el.coverResultGallery) {
    el.coverResultGallery.querySelectorAll(".js-cover-select-item").forEach((node) => {
      if (node instanceof HTMLInputElement) node.checked = true;
    });
  }
  persistCoverSelectionFromDom();
  log("已清空封面勾选记忆，并恢复为默认全选。", "ok");
}

async function createCoverTaskByPlatform(platform) {
  const prompt = buildCoverPrompt();
  const payload = {
    model: "gpt-image-2-image-to-image",
    input: {
      prompt,
      input_urls: coverUploadedUrls,
      aspect_ratio: coverAspectByPlatform(platform),
      resolution: "1K",
    },
  };

  const res = await fetch("/api/create-task", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const data = await res.json();
  if (!res.ok || data.code !== 200) {
    throw new Error(data.msg || `HTTP ${res.status}`);
  }
  return data.data?.taskId || "";
}

async function uploadCoverFile(file, idx) {
  const form = new FormData();
  form.append("file", file);
  const res = await fetch("/api/upload", { method: "POST", body: form });
  const txt = await res.text();
  const data = txt ? JSON.parse(txt) : {};
  if (!res.ok || !data?.url) {
    throw new Error(data?.error || data?.msg || `第 ${idx + 1} 张上传失败: HTTP ${res.status}`);
  }
  return data.url;
}

function renderCoverThumb() {
  if (!el.coverThumb) return;
  el.coverThumb.innerHTML = "";
  if (!coverFiles.length) return;
  coverFiles.forEach((file, idx) => {
    const box = document.createElement("div");
    box.className = "thumb-item";
    const p = URL.createObjectURL(file);
    const currentRole = coverRoles[idx] || "auto";
    box.innerHTML = `
      <img src="${p}" alt="cover-source-${idx + 1}" />
      <div class="cap">参考图${idx + 1}</div>
      <select class="role" data-role-index="${idx}">
        <option value="auto" ${currentRole === "auto" ? "selected" : ""}>自动识别</option>
        <option value="model" ${currentRole === "model" ? "selected" : ""}>模特图</option>
        <option value="product" ${currentRole === "product" ? "selected" : ""}>产品图</option>
      </select>
    `;
    el.coverThumb.appendChild(box);
  });

  el.coverThumb.querySelectorAll("select[data-role-index]").forEach((sel) => {
    sel.addEventListener("change", (e) => {
      const idx = Number(e.target.getAttribute("data-role-index"));
      coverRoles[idx] = e.target.value;
      log(`封面参考图${idx + 1}角色已设置为: ${e.target.value}`, "ok");
    });
  });
}

async function generateVideoCover() {
  try {
    if (!coverFiles.length) {
      log("请先上传至少 1 张封面参考图。", "error");
      return;
    }
    el.generateCoverBtn.disabled = true;
    el.generateCoverBtn.textContent = "封面生成中...";
    if (el.coverActionMsg) {
      el.coverActionMsg.textContent = "正在创建短视频封面，请稍候...";
    }

    if (!coverUploadedUrls.length || coverUploadedUrls.length !== coverFiles.length) {
      coverUploadedUrls = [];
      for (let i = 0; i < coverFiles.length; i += 1) {
        const url = await uploadCoverFile(coverFiles[i], i);
        coverUploadedUrls.push(url);
        log(`封面参考图 ${i + 1}/${coverFiles.length} 上传成功。`, "ok");
      }
      if (el.coverUploadUrls) {
        el.coverUploadUrls.textContent = coverUploadedUrls.map((u, i) => `#${i + 1} ${u}`).join("\n");
      }
    }

    const taskId = await createCoverTaskByPlatform(el.coverPlatformSelect.value);
    log(`封面任务创建成功: ${taskId}`, "ok");

    const detail = await pollUntilDone(taskId, "");
    const urls = parseResultUrls(detail);
    if (!urls.length) {
      throw new Error("未解析到封面结果 URL");
    }
    appendResultCards(taskId, urls);
    if (el.coverResultGallery) {
      urls.forEach((url, idx) => {
        const card = document.createElement("div");
        card.className = "result-card";
        card.innerHTML = `<img src="${url}" alt="cover-${idx + 1}" /><div class="meta"><a href="${url}" target="_blank" rel="noopener noreferrer">查看原图</a></div>`;
        el.coverResultGallery.appendChild(card);
      });
    }
    log("短视频封面生成完成。", "ok");
    if (el.coverActionMsg) {
      const platformLabel = el.coverPlatformSelect?.value === "wechat" ? "视频号封面" : "抖音封面";
      el.coverActionMsg.textContent = `${platformLabel}创建成功。`;
    }
  } catch (err) {
    log(`封面生成失败: ${err.message}`, "error");
    if (el.coverActionMsg) {
      el.coverActionMsg.textContent = "短视频封面创建失败，请查看日志后重试。";
    }
  } finally {
    el.generateCoverBtn.disabled = false;
    el.generateCoverBtn.textContent = "制作短视频封面";
  }
}

async function generateDualPlatformCovers() {
  const originalPlatform = el.coverPlatformSelect?.value || "douyin";
  const platforms = ["douyin", "wechat"];
  try {
    if (!coverFiles.length) {
      log("请先上传至少 1 张封面参考图。", "error");
      return;
    }
    if (el.generateCoverBtn) {
      el.generateCoverBtn.disabled = true;
    }
    if (el.generateCoverDualBtn) {
      el.generateCoverDualBtn.disabled = true;
      el.generateCoverDualBtn.textContent = "双平台生成中...";
    }
    if (el.coverActionMsg) {
      el.coverActionMsg.textContent = "正在创建双平台短视频封面，请稍候...";
    }

    if (!coverUploadedUrls.length || coverUploadedUrls.length !== coverFiles.length) {
      coverUploadedUrls = [];
      for (let i = 0; i < coverFiles.length; i += 1) {
        const url = await uploadCoverFile(coverFiles[i], i);
        coverUploadedUrls.push(url);
        log(`封面参考图 ${i + 1}/${coverFiles.length} 上传成功。`, "ok");
      }
      if (el.coverUploadUrls) {
        el.coverUploadUrls.textContent = coverUploadedUrls.map((u, i) => `#${i + 1} ${u}`).join("\n");
      }
    }

    for (const platform of platforms) {
      if (el.coverPlatformSelect) {
        el.coverPlatformSelect.value = platform;
      }
      const platformLabel = platform === "wechat" ? "视频号(16:9)" : "抖音(9:16)";
      log(`开始生成 ${platformLabel} 封面...`);
      const taskId = await createCoverTaskByPlatform(platform);
      log(`${platformLabel} 任务创建成功: ${taskId}`, "ok");
      const detail = await pollUntilDone(taskId, "");
      const urls = parseResultUrls(detail);
      if (!urls.length) {
        throw new Error(`${platformLabel} 未解析到封面结果 URL`);
      }
      appendResultCards(taskId, urls);
      appendCoverResultCards(platform, taskId, urls);
      log(`${platformLabel} 封面生成完成。`, "ok");
      if (el.coverActionMsg) {
        el.coverActionMsg.textContent = `${platformLabel}创建成功。`;
      }
    }
    if (el.coverActionMsg) {
      el.coverActionMsg.textContent = "双平台短视频封面创建成功。";
    }
  } catch (err) {
    log(`双平台封面生成失败: ${err.message}`, "error");
    if (el.coverActionMsg) {
      el.coverActionMsg.textContent = "双平台短视频封面创建失败，请查看日志后重试。";
    }
  } finally {
    if (el.coverPlatformSelect) {
      el.coverPlatformSelect.value = originalPlatform;
    }
    if (el.generateCoverBtn) {
      el.generateCoverBtn.disabled = false;
    }
    if (el.generateCoverDualBtn) {
      el.generateCoverDualBtn.disabled = false;
      el.generateCoverDualBtn.textContent = "一键生成双平台封面";
    }
  }
}

async function uploadCoverReferencesOnly() {
  try {
    if (!coverFiles.length) {
      log("请先选择封面参考图。", "error");
      return;
    }
    el.uploadCoverRefsBtn.disabled = true;
    el.uploadCoverRefsBtn.textContent = "上传中...";
    coverUploadedUrls = [];
    for (let i = 0; i < coverFiles.length; i += 1) {
      const url = await uploadCoverFile(coverFiles[i], i);
      coverUploadedUrls.push(url);
      log(`封面参考图 ${i + 1}/${coverFiles.length} 上传成功。`, "ok");
    }
    if (el.coverUploadUrls) {
      el.coverUploadUrls.textContent = coverUploadedUrls.map((u, i) => `#${i + 1} ${u}`).join("\n");
    }
    el.uploadCoverRefsBtn.textContent = "封面参考图上传成功";
  } catch (err) {
    log(`封面参考图上传失败: ${err.message}`, "error");
    el.uploadCoverRefsBtn.textContent = "上传失败，点击重试";
  } finally {
    el.uploadCoverRefsBtn.disabled = false;
  }
}

async function downloadAsFile(url, filename) {
  const res = await fetch("/api/download-file", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ url, filename }),
  });
  if (!res.ok) throw new Error(`下载失败: ${res.status}`);
  const blob = await res.blob();
  const objUrl = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = objUrl;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(objUrl);
}

async function downloadBatchResults() {
  const selected = state.latestBatchTaskIds.length
    ? state.resultFiles.filter((x) => state.latestBatchTaskIds.includes(x.taskId))
    : state.resultFiles;

  if (!selected.length) {
    log("暂无可下载图片，请先生成结果。", "error");
    return;
  }
  log(`开始批量下载 ${selected.length} 张图片...`);
  for (let i = 0; i < selected.length; i += 1) {
    const item = selected[i];
    const filename = buildDownloadName(i);
    try {
      await downloadAsFile(item.url, filename);
      log(`下载成功: ${filename}`, "ok");
      await new Promise((resolve) => setTimeout(resolve, 250));
    } catch (err) {
      log(`下载失败(${filename}): ${err.message}`, "error");
    }
  }
}

async function downloadZipResults() {
  const selected = state.latestBatchTaskIds.length
    ? state.resultFiles.filter((x) => state.latestBatchTaskIds.includes(x.taskId))
    : state.resultFiles;

  if (!selected.length) {
    log("暂无可打包图片，请先生成结果。", "error");
    return;
  }
  const sku = (el.skuInput?.value || "").trim() || "images";
  const urls = selected.map((x) => x.url);
  try {
    log("开始打包 ZIP...");
    const res = await fetch("/api/download-zip", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sku, urls }),
    });
    if (!res.ok) {
      const txt = await res.text();
      throw new Error(txt || `HTTP ${res.status}`);
    }
    const blob = await res.blob();
    const objUrl = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = objUrl;
    a.download = `${sku}.zip`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(objUrl);
    log(`ZIP 下载成功: ${sku}.zip`, "ok");
  } catch (err) {
    log(`ZIP 下载失败: ${err.message}`, "error");
  }
}

async function downloadPsdPack() {
  const selected = state.latestBatchTaskIds.length
    ? state.resultFiles.filter((x) => state.latestBatchTaskIds.includes(x.taskId))
    : state.resultFiles;
  if (!selected.length) {
    log("暂无可导出的图片，请先生成结果。", "error");
    return;
  }
  const sku = (el.skuInput?.value || "").trim() || "images";
  const urls = selected.map((x) => x.url);
  const useRealCutout = (el.psdRealCutoutSelect?.value || "off") === "on" ? "on" : "off";
  if (useRealCutout !== "on") {
    log("当前为“否（默认不创建）”，如需创建PSD分层文件，请先切换为“是（创建分层）”。", "error");
    return;
  }

  let usageHint = "";
  try {
    const usageRes = await fetch("/api/psd-usage", { method: "GET" });
    if (usageRes.ok) {
      const usage = await usageRes.json();
      const used = Number(usage?.used || 0);
      const limit = Number(usage?.limit || 50);
      usageHint = `创建PSD分层文件每月限额50个，当前所有用户已累计应用${used}次。`;
      log(usageHint, "info");
      if (used >= limit) {
        log(`本月额度已满（${used}/${limit}），暂不可继续创建PSD分层文件。`, "error");
        return;
      }
    }
  } catch (_err) {
    // ignore usage check failure and continue with server-side protection
  }

  const confirmed = window.confirm(usageHint || "创建PSD分层文件每月限额50个，当前所有用户已累计应用0次。");
  if (!confirmed) {
    log("已取消创建PSD分层文件。", "info");
    if (el.resultActionMsg) {
      el.resultActionMsg.textContent = "PSD分层文件创建已取消。";
    }
    return;
  }

  try {
    if (el.resultActionMsg) {
      el.resultActionMsg.textContent = "正在创建PSD分层文件，请稍候...";
    }
    log("开始导出PSD素材包...");
    if (el.downloadPsdPackBtn) {
      el.downloadPsdPackBtn.disabled = true;
      el.downloadPsdPackBtn.textContent = "导出中...";
    }
    const res = await fetch("/api/export-psd-pack", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sku, urls, useRealCutout }),
    });
    if (!res.ok) {
      const txt = await res.text();
      throw new Error(txt || `HTTP ${res.status}`);
    }
    const blob = await res.blob();
    const objUrl = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = objUrl;
    a.download = `${sku}-psd-pack.zip`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(objUrl);
    log(`PSD素材包下载成功: ${sku}-psd-pack.zip`, "ok");
    if (el.resultActionMsg) {
      el.resultActionMsg.textContent = `PSD分层文件创建成功：${sku}-psd-pack.zip`;
    }
  } catch (err) {
    log(`PSD素材包下载失败: ${err.message}`, "error");
    if (el.resultActionMsg) {
      el.resultActionMsg.textContent = "PSD分层文件创建失败，请查看日志后重试。";
    }
  } finally {
    if (el.downloadPsdPackBtn) {
      el.downloadPsdPackBtn.disabled = false;
      el.downloadPsdPackBtn.textContent = "导出PSD素材包";
    }
  }
}

async function pollUntilDone(taskId, apiKey) {
  while (true) {
    const detail = await queryTaskById(taskId, apiKey);
    const st = detail?.state || "unknown";
    log(`任务 ${taskId} 状态: ${st}`);
    if (st === "success") return detail;
    if (st === "fail") throw new Error(detail?.failMsg || "任务失败");
    await new Promise((resolve) => setTimeout(resolve, 2500));
  }
}

async function createFiveBatchTasks() {
  if (!(await showPreCreateConfirmDialog("五图批量生成"))) {
    log("你已取消本次任务创建。", "error");
    return;
  }
  const hints = configPathHints();
  if (!hints.createOk) {
    log("任务创建地址建议填写 /api/create-task。当前不是本地代理路径。", "error");
    return;
  }
  const apiKey = el.apiKey.value.trim();
  const inputUrls = buildTaskInputUrls();
  if (!inputUrls.length) return log("请先上传图片并获取临时地址。", "error");
  if (isDressCategory()) {
    if (!state.uploadedUrls.dress.filter(Boolean).length || !state.uploadedUrls.model.filter(Boolean).length) {
      return log("连衣裙模式下请确保连衣裙图与模特图已上传成功。搭配图可选。", "error");
    }
  } else if (!state.uploadedUrls.top.filter(Boolean).length || !state.uploadedUrls.model.filter(Boolean).length) {
    return log("请确保上衣正面图与模特图已上传成功。", "error");
  } else if (needBottom() && !state.uploadedUrls.bottom.filter(Boolean).length) {
    return log("当前品类需要下装，请上传下身产品图（正面）。", "error");
  } else if (needOutdoorBg() && !state.uploadedUrls.modelBg.filter(Boolean).length) {
    return log("当前品类包含外景，请上传模特背景参考图。", "error");
  }
  if ((el.presetSelect?.value || "") === "model-outdoor" && !state.uploadedUrls.modelBg.filter(Boolean).length) {
    return log("当前目标产物为模特外景图，缺少模特背景参考图，已阻止创建。", "error");
  }
  if (!el.promptInput.value.trim()) composePromptFromIntent();
  if (!el.promptInput.value.trim()) return log("Prompt 不能为空。", "error");

  const prompts = fiveShotPrompts(el.promptInput.value.trim());
  const totalCount = prompts.length;
  const isModelPreset = (el.presetSelect?.value || "") === "model-studio" || (el.presetSelect?.value || "") === "model-outdoor";
  const anchorLockOn = isModelPreset ? true : (el.fiveAnchorLockSelect?.value || "on") === "on";
  const anchorNeedManualConfirm = isModelPreset ? true : (el.anchorManualConfirmSelect?.value || "on") === "on";
  const autoRetryOn = (el.fiveAutoRetrySelect?.value || "on") === "on";
  const created = [];
  state.batchTaskIds = [];
  state.latestBatchTaskIds = [];
  state.anchorTaskId = "";
  el.batchResultBox.textContent = "批量任务创建中...";

  let dynamicInputUrls = [...inputUrls];
  if (anchorLockOn) {
    try {
      log(`锚点模式：先生成第1张作为统一主锚，再继续生成其余${Math.max(totalCount - 1, 0)}张...`, "info");
      let anchorUrl = "";
      let anchorLastIssue = "";
      let anchorRetryCount = 0;
      const anchorRetryLimit = Math.max(0, Math.min(10, Number(el.anchorRetryLimitInput?.value || 5) || 5));
      while (true) {
        const anchorPayload = {
          model: "gpt-image-2-image-to-image",
          input: {
            prompt: prompts[0],
            input_urls: dynamicInputUrls,
            aspect_ratio: el.ratioSelect.value,
            resolution: el.resolutionSelect.value,
          },
        };
        const callback = el.callbackUrl.value.trim();
        if (callback) anchorPayload.callBackUrl = callback;

        const anchorRes = await fetch(el.createTaskUrl.value.trim(), {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            ...(apiKey ? { Authorization: `Bearer ${apiKey}` } : {}),
          },
          body: JSON.stringify(anchorPayload),
        });
        const anchorData = await anchorRes.json();
        if (!anchorRes.ok || anchorData.code !== 200) throw new Error(anchorData.msg || `HTTP ${anchorRes.status}`);
        const anchorTaskId = anchorData.data?.taskId || "";
        state.anchorTaskId = anchorTaskId;
        state.batchTaskIds.push(anchorTaskId);
        state.latestBatchTaskIds.push(anchorTaskId);
        created.push({ taskId: anchorTaskId, state: "created(主锚)" });
        renderBatchResult(created);
        log(`主锚任务创建成功: ${anchorTaskId}`, "ok");

        const anchorDetail = await pollUntilDone(anchorTaskId, apiKey);
        const anchorUrls = parseResultUrls(anchorDetail);
        appendResultCards(anchorTaskId, anchorUrls);
        anchorUrl = anchorUrls[0] || "";
        if (!anchorUrl) {
          anchorLastIssue = "主锚任务成功但未解析到结果URL";
          log("主锚任务未解析到结果URL，已停止后续批量生成。", "error");
          renderBatchResult(created);
          return;
        }
        if (!anchorNeedManualConfirm) break;
        const action = await showAnchorConfirmDialog(
          anchorUrl,
          Math.max(totalCount - 1, 0),
          anchorTaskId,
          anchorLastIssue,
          anchorRetryCount,
          anchorRetryLimit,
        );
        if (action === "ok") {
          log("主锚图已确认，继续生成剩余任务。", "ok");
          break;
        }
        if (action === "cancel") {
          log("你已取消后续批量生成，请调整参数后重试。", "error");
          renderBatchResult(created);
          return;
        }
        if (anchorRetryCount >= anchorRetryLimit) {
          log(`主锚重生已达到上限（${anchorRetryLimit}次），请调整参数后重试。`, "error");
          renderBatchResult(created);
          return;
        }
        anchorRetryCount += 1;
        log("你选择了重生主锚，正在重新生成主锚图...", "info");
      }

      if (anchorUrl) {
        dynamicInputUrls = [anchorUrl, ...dynamicInputUrls];
        log(`已将第1张结果作为后续${Math.max(totalCount - 1, 0)}张统一锚点输入。`, "ok");
      }
    } catch (err) {
      log(`主锚流程失败，已停止后续批量生成: ${err.message}`, "error");
      renderBatchResult(created);
      return;
    }
  }

  const startIndex = state.batchTaskIds.length ? 1 : 0;
  const planItems = [];
  for (let i = startIndex; i < prompts.length; i += 1) {
    const payload = {
      model: "gpt-image-2-image-to-image",
      input: {
        prompt: anchorLockOn && state.batchTaskIds.length
          ? `${prompts[i]} 统一锚点要求：请严格参考输入列表中的第一张锚点图，保持同款同色同版型同体积感。`
          : prompts[i],
        input_urls: dynamicInputUrls,
        aspect_ratio: el.ratioSelect.value,
        resolution: el.resolutionSelect.value,
      },
    };
    const callback = el.callbackUrl.value.trim();
    if (callback) payload.callBackUrl = callback;

    try {
      log(`创建批量任务 ${i + 1}/${totalCount} ...`);
      const res = await fetch(el.createTaskUrl.value.trim(), {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(apiKey ? { Authorization: `Bearer ${apiKey}` } : {}),
        },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok || data.code !== 200) {
        throw new Error(data.msg || `HTTP ${res.status}`);
      }
      const taskId = data.data?.taskId || "";
      planItems.push({ index: i, taskId, payload });
      state.batchTaskIds.push(taskId);
      state.latestBatchTaskIds.push(taskId);
      created.push({ taskId, state: "created" });
      renderBatchResult(created);
      log(`批量任务 ${i + 1}/${totalCount} 创建成功: ${taskId}`, "ok");
    } catch (err) {
      created.push({ taskId: "(none)", error: err.message });
      renderBatchResult(created);
      log(`批量任务 ${i + 1}/${totalCount} 创建失败: ${err.message}`, "error");
    }
  }

  if (!state.batchTaskIds.length) {
    log("批量任务创建全部失败。", "error");
    return;
  }

  log(`开始查询批量任务状态（共 ${state.batchTaskIds.length} 个）...`, "info");
  const queried = [];
  for (let i = 0; i < state.batchTaskIds.length; i += 1) {
    const tid = state.batchTaskIds[i];
    try {
      const detail = await pollUntilDone(tid, apiKey, 20);
      queried.push({ taskId: tid, state: detail?.state || "unknown" });
      const urls = parseResultUrls(detail);
      appendResultCards(tid, urls);
      renderBatchResult(queried);
    } catch (err) {
      queried.push({ taskId: tid, error: err.message });
      renderBatchResult(queried);
    }
  }

  if (autoRetryOn) {
    const failedItems = queried
      .filter((x) => x.error)
      .map((x) => planItems.find((p) => p.taskId === x.taskId))
      .filter(Boolean);
    if (failedItems.length) {
      log(`检测到 ${failedItems.length} 张失败，开始仅重跑失败图...`, "info");
      for (let j = 0; j < failedItems.length; j += 1) {
        const item = failedItems[j];
        try {
          const retryRes = await fetch(el.createTaskUrl.value.trim(), {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              ...(apiKey ? { Authorization: `Bearer ${apiKey}` } : {}),
            },
            body: JSON.stringify(item.payload),
          });
          const retryData = await retryRes.json();
          if (!retryRes.ok || retryData.code !== 200) {
            throw new Error(retryData.msg || `HTTP ${retryRes.status}`);
          }
          const retryTaskId = retryData.data?.taskId || "";
          state.batchTaskIds.push(retryTaskId);
          state.latestBatchTaskIds.push(retryTaskId);
          log(`失败图重跑任务创建成功: 原序号${item.index + 1} 新taskId=${retryTaskId}`, "ok");
          const retryDetail = await pollUntilDone(retryTaskId, apiKey);
          const retryUrls = parseResultUrls(retryDetail);
          appendResultCards(retryTaskId, retryUrls);
          log(`失败图重跑完成: 原序号${item.index + 1} 结果${retryUrls.length}张`, "ok");
        } catch (err) {
          log(`失败图重跑失败: 原序号${item.index + 1} ${err.message}`, "error");
        }
      }
    }
  }
}

function clearAll() {
  state.topFiles = [];
  state.topBackFiles = [];
  state.bottomFiles = [];
  state.bottomBackFiles = [];
  state.modelFiles = [];
  state.fitFiles = [];
  state.outfitFiles = [];
  state.modelBgFiles = [];
  state.detailFiles = [];
  state.dressFiles = [];
  state.uploadedUrls = { top: [], topBack: [], bottom: [], bottomBack: [], dress: [], model: [], fit: [], outfit: [], modelBg: [], detail: [] };
  state.taskId = "";
  state.renderedResultKeys = new Set();
  state.resultFiles = [];
  state.latestBatchTaskIds = [];
  state.anchorTaskId = "";
  state.batchResultItems = [];
  state.batchResultFilter = "all";
  Array.from(document.querySelectorAll(".shape-custom")).forEach((node) => {
    if (node instanceof HTMLInputElement) node.value = "";
  });
  Array.from(document.querySelectorAll(".shape-template")).forEach((node) => {
    if (node instanceof HTMLSelectElement) node.value = "";
  });
  el.topImageInput.value = "";
  if (el.topBackImageInput) el.topBackImageInput.value = "";
  el.bottomImageInput.value = "";
  if (el.bottomBackImageInput) el.bottomBackImageInput.value = "";
  el.modelImageInput.value = "";
  if (el.fitImageInput) el.fitImageInput.value = "";
  if (el.dressImageInput) el.dressImageInput.value = "";
  if (el.outfitImageInput) el.outfitImageInput.value = "";
  if (el.modelBgImageInput) el.modelBgImageInput.value = "";
  if (el.detailImageInput) el.detailImageInput.value = "";
  if (el.sizeImageInput) el.sizeImageInput.value = "";
  sizeGuideFile = null;
  sizeGuideUrl = "";
  if (el.sizeThumb) el.sizeThumb.innerHTML = "";
  if (el.sizeGuideUploadUrl) el.sizeGuideUploadUrl.textContent = "";
  if (el.uploadSizeGuideBtn) el.uploadSizeGuideBtn.textContent = "上传第4部分尺寸图并生成临时链接";
  el.imageList.innerHTML = "";
  if (el.thumbGrid) el.thumbGrid.innerHTML = "";
  if (el.totalCountHint) el.totalCountHint.textContent = "当前已选择 0/16 张（上衣正背面+下装正背面+连衣裙+模特+上身尺寸+搭配+模特背景+细节图总和）";
  if (el.resultGallery) el.resultGallery.innerHTML = "";
  el.intentSummary.textContent = "";
  setUploadButtonState("default", "上传并生成临时链接");
  syncShapeAttrUi();
  renderPayloadPreview();
  log("已清空上传队列和任务状态。", "ok");
}

async function runDiagnosis() {
  log("开始联调诊断...", "info");

  const checks = [];
  checks.push({
    name: "配置检查",
    pass: Boolean(el.uploadApiUrl.value.trim() && el.createTaskUrl.value.trim() && el.queryTaskUrl.value.trim()),
    detail: "上传地址、创建任务地址、查询任务地址均已填写",
  });
  const hints = configPathHints();
  checks.push({
    name: "接口地址校验",
    pass: hints.uploadOk && hints.createOk && hints.queryOk,
    detail: `推荐使用 /api/* 本地代理；当前 upload=${hints.upload || "(空)"}, create=${hints.create || "(空)"}, query=${hints.query || "(空)"}`,
  });
  checks.push({
    name: "图片队列检查",
    pass: totalCount() > 0,
    detail: `当前已选择 ${totalCount()} 张图片`,
  });

  try {
    const healthRes = await fetch("/api/health", { method: "GET" });
    const health = await healthRes.json();
    const hasKieKey = Boolean(health?.checks?.kieApiKeyConfigured);
    const uploadService = health?.checks?.kieFileUploadUrl || "(未知)";
    checks.push({
      name: "服务端健康检查",
      pass: Boolean(healthRes.ok && health?.ok),
      detail: healthRes.ok ? "服务端代理可访问" : `服务端异常: HTTP ${healthRes.status}`,
    });
    checks.push({
      name: "服务端凭证检查",
      pass: hasKieKey,
      detail: `KIE_API_KEY: ${hasKieKey ? "已配置" : "未配置"}; UploadAPI: ${uploadService}`,
    });
  } catch (err) {
    checks.push({
      name: "服务端健康检查",
      pass: false,
      detail: `服务端不可访问: ${err.message}`,
    });
    checks.push({
      name: "服务端凭证检查",
      pass: false,
      detail: "无法读取服务端健康信息",
    });
  }

  const uploadedCount = mergedInputUrls().length;
  checks.push({
    name: "上传结果检查",
    pass: uploadedCount > 0,
    detail: `当前可用于生成的临时 URL 数量: ${uploadedCount}`,
  });

  const failed = checks.filter((c) => !c.pass);
  checks.forEach((c) => {
    log(`${c.pass ? "[通过]" : "[失败]"} ${c.name} - ${c.detail}`, c.pass ? "ok" : "error");
  });

  if (!failed.length) {
    log("联调诊断通过：可以直接创建任务。", "ok");
  } else {
    log("联调诊断未通过：请先修复失败项再重试。", "error");
  }
}

el.saveConfigBtn.addEventListener("click", saveConfig);
el.diagnoseBtn.addEventListener("click", runDiagnosis);
el.fixApiPathBtn.addEventListener("click", setRecommendedApiPaths);
el.topImageInput.addEventListener("change", (e) => setFilesForGroup("top", e.target.files));
el.topBackImageInput?.addEventListener("change", (e) => setFilesForGroup("topBack", e.target.files));
el.bottomImageInput.addEventListener("change", (e) => setFilesForGroup("bottom", e.target.files));
el.bottomBackImageInput?.addEventListener("change", (e) => setFilesForGroup("bottomBack", e.target.files));
el.modelImageInput.addEventListener("change", (e) => setFilesForGroup("model", e.target.files));
el.fitImageInput?.addEventListener("change", (e) => setFilesForGroup("fit", e.target.files));
el.dressImageInput?.addEventListener("change", (e) => setFilesForGroup("dress", e.target.files));
el.outfitImageInput?.addEventListener("change", (e) => setFilesForGroup("outfit", e.target.files));
el.modelBgImageInput?.addEventListener("change", (e) => setFilesForGroup("modelBg", e.target.files));
el.detailImageInput?.addEventListener("change", (e) => setFilesForGroup("detail", e.target.files));
el.garmentCategorySelect?.addEventListener("change", () => {
  purgeIrrelevantProductImages();
  syncCategoryUi();
  applyRecommendedShapeTemplates();
  composePromptFromIntent();
});
Array.from(document.querySelectorAll(".shape-attr")).forEach((node) => {
  node.addEventListener("change", () => {
    updateShapeSelectionCounts();
    composePromptFromIntent();
  });
});
Array.from(document.querySelectorAll(".shape-bulk")).forEach((btn) => {
  btn.addEventListener("click", () => {
    const group = String(btn.getAttribute("data-group") || "");
    const action = String(btn.getAttribute("data-action") || "");
    const list = Array.from(document.querySelectorAll(`.shape-attr[data-group="${group}"]`));
    if (!list.length) return;
    list.forEach((node) => {
      if (!(node instanceof HTMLInputElement)) return;
      if (node.disabled) return;
      node.checked = action === "all";
    });
    updateShapeSelectionCounts();
    composePromptFromIntent();
    log(`版型属性批量操作: ${group} ${action === "all" ? "全选" : "清空"}`, "ok");
  });
});
Array.from(document.querySelectorAll(".shape-template")).forEach((sel) => {
  sel.addEventListener("change", () => {
    const group = String(sel.getAttribute("data-group") || "");
    const value = String(sel.value || "").trim();
    applyTemplateToGroup(group, value);
    if (value) {
      log(`已应用版型模板: ${group} -> ${value}`, "ok");
    }
    updateShapeSelectionCounts();
    composePromptFromIntent();
  });
});
Array.from(document.querySelectorAll(".shape-custom")).forEach((node) => {
  node.addEventListener("input", () => {
    updateShapeSelectionCounts();
    composePromptFromIntent();
  });
});
el.autoShapeTemplateSelect?.addEventListener("change", () => {
  saveConfig();
  if ((el.autoShapeTemplateSelect.value || "on") === "on") {
    applyRecommendedShapeTemplates();
  }
  updateShapeSelectionCounts();
  composePromptFromIntent();
});
el.uploadAllBtn.addEventListener("click", async () => {
  try {
    await uploadAll();
  } catch (err) {
    setUploadButtonState("default", "上传失败，点击重试");
    log(`上传流程中断: ${err.message}`, "error");
  }
});
el.clearBtn.addEventListener("click", clearAll);
el.composePromptBtn.addEventListener("click", composePromptFromIntent);
el.createTaskBtn.addEventListener("click", createTask);
el.createBatchBtn.addEventListener("click", createFiveBatchTasks);
el.createDetailSixBtn?.addEventListener("click", createDetailSixTasks);
el.logoutBtn?.addEventListener("click", async () => {
  try {
    const res = await fetch("/auth/logout", { method: "POST" });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    window.location.href = "/login";
  } catch (err) {
    log(`退出登录失败: ${err.message}`, "error");
  }
});
el.pollTaskBtn.addEventListener("click", queryTask);
el.downloadBatchBtn?.addEventListener("click", downloadBatchResults);
el.downloadZipBtn?.addEventListener("click", downloadZipResults);
el.downloadPsdPackBtn?.addEventListener("click", downloadPsdPack);
el.psdRealCutoutSelect?.addEventListener("change", async () => {
  const useRealCutout = (el.psdRealCutoutSelect?.value || "off") === "on";
  if (!useRealCutout) return;

  try {
    const usageRes = await fetch("/api/psd-usage", { method: "GET" });
    if (!usageRes.ok) {
      log("已选择创建PSD分层文件：每月限额50个。", "info");
      return;
    }
    const usage = await usageRes.json();
    const used = Number(usage?.used || 0);
    const limit = Number(usage?.limit || 50);
      log(`创建PSD分层文件每月限额50个，当前所有用户已累计应用${used}次。`, "info");
  } catch (_err) {
    log("创建PSD分层文件每月限额50个，当前所有用户已累计应用0次。", "info");
  }
});
el.basicModeBtn?.addEventListener("click", () => setWorkbenchMode("basic"));
el.proModeBtn?.addEventListener("click", () => setWorkbenchMode("pro"));
el.promptInput.addEventListener("input", renderPayloadPreview);
el.ratioSelect.addEventListener("change", renderPayloadPreview);
el.resolutionSelect.addEventListener("change", renderPayloadPreview);
el.fitPresetSelect?.addEventListener("change", applyFitPreset);
el.presetSelect?.addEventListener("change", () => {
  toggleDetailSixPanel();
  syncModelShotCountUi();
  composePromptFromIntent();
});
el.modelShotCountInput?.addEventListener("change", () => {
  syncModelShotCountUi();
  if (el.presetSelect?.value === "model-studio" || el.presetSelect?.value === "model-outdoor") {
    composePromptFromIntent();
  }
});
el.detailPart2QuickSelect?.addEventListener("change", () => {
  if (el.detailPart2QuickSelect.value) {
    el.detailPart2Input.value = el.detailPart2QuickSelect.value;
  }
});
el.detailPart3QuickSelect?.addEventListener("change", () => {
  if (el.detailPart3QuickSelect.value) {
    el.detailPart3Input.value = el.detailPart3QuickSelect.value;
  }
});
el.detailTemplateJsonInput?.addEventListener("blur", saveDetailTemplateInput);
el.sizeTableJsonInput?.addEventListener("blur", saveSizeTableInput);
el.sizeImageInput?.addEventListener("change", (e) => {
  sizeGuideFile = (e.target.files && e.target.files[0]) || null;
  sizeGuideUrl = "";
  if (el.sizeGuideUploadUrl) el.sizeGuideUploadUrl.textContent = "";
  if (el.uploadSizeGuideBtn) el.uploadSizeGuideBtn.textContent = "上传第4部分尺寸图并生成临时链接";
  renderSizeGuideThumb();
});
el.uploadSizeGuideBtn?.addEventListener("click", uploadSizeGuideOnly);
el.fillSizeTableFromGuideBtn?.addEventListener("click", fillSizeTableFromGuide);
el.coverImageInput?.addEventListener("change", (e) => {
  coverFiles = Array.from(e.target.files || []).slice(0, 16);
  coverRoles = coverFiles.map(() => "auto");
  coverUploadedUrls = [];
  if (el.coverUploadUrls) el.coverUploadUrls.textContent = "";
  if (el.uploadCoverRefsBtn) el.uploadCoverRefsBtn.textContent = "上传封面参考图并生成临时链接";
  renderCoverThumb();
});
el.coverTitleFontSelect?.addEventListener("change", () => saveConfig());
el.coverSubtitleFontSelect?.addEventListener("change", () => saveConfig());
el.coverBodyFontSelect?.addEventListener("change", () => saveConfig());
el.coverTitleWeightSelect?.addEventListener("change", () => saveConfig());
el.coverSubtitleWeightSelect?.addEventListener("change", () => saveConfig());
el.coverBodyWeightSelect?.addEventListener("change", () => saveConfig());
el.outdoorRealismSelect?.addEventListener("change", () => {
  saveConfig();
  if (el.presetSelect?.value === "model-outdoor") {
    composePromptFromIntent();
  }
});
el.applyOutdoorCommercialPresetBtn?.addEventListener("click", applyOutdoorCommercialPreset);
el.anchorRetryLimitInput?.addEventListener("change", () => {
  const fixed = Math.max(0, Math.min(10, Number(el.anchorRetryLimitInput.value || 5) || 5));
  el.anchorRetryLimitInput.value = String(fixed);
  saveConfig();
});
el.batchFilterAllBtn?.addEventListener("click", () => {
  state.batchResultFilter = "all";
  log("批量结果筛选：显示全部", "info");
  renderBatchResult();
});
el.batchFilterAnchorBtn?.addEventListener("click", () => {
  state.batchResultFilter = "anchor";
  log("批量结果筛选：仅看锚点", "info");
  renderBatchResult();
});
el.batchFilterFailedBtn?.addEventListener("click", () => {
  state.batchResultFilter = "failed";
  log("批量结果筛选：仅看失败", "info");
  renderBatchResult();
});
el.uploadCoverRefsBtn?.addEventListener("click", uploadCoverReferencesOnly);
el.generateCoverBtn?.addEventListener("click", generateVideoCover);
el.generateCoverDualBtn?.addEventListener("click", generateDualPlatformCovers);
el.clearCoverSelectionMemoryBtn?.addEventListener("click", clearCoverSelectionMemoryAndResetUi);
el.coverResultGallery?.addEventListener("click", async (e) => {
  const target = e.target;
  if (!(target instanceof HTMLElement)) return;
  if (target.classList.contains("js-cover-select-item")) {
    persistCoverSelectionFromDom();
    return;
  }
  const singleBtn = target.closest(".js-cover-single-download");
  if (singleBtn) {
    const platform = singleBtn.getAttribute("data-platform");
    const url = singleBtn.getAttribute("data-url") || "";
    const index = Number(singleBtn.getAttribute("data-index") || "0");
    if (!platform || (platform !== "douyin" && platform !== "wechat") || !url) return;
    singleBtn.setAttribute("disabled", "disabled");
    try {
      await downloadSingleCover(platform, url, index);
    } catch (err) {
      log(`单张下载失败: ${err.message}`, "error");
    } finally {
      singleBtn.removeAttribute("disabled");
    }
    return;
  }

  const selectAllBtn = target.closest(".js-cover-select-all");
  if (selectAllBtn) {
    const platform = selectAllBtn.getAttribute("data-platform");
    const mode = selectAllBtn.getAttribute("data-mode");
    if (!platform || (platform !== "douyin" && platform !== "wechat")) return;
    const checked = mode === "all";
    el.coverResultGallery
      .querySelectorAll(`.js-cover-select-item[data-platform="${platform}"]`)
      .forEach((node) => {
        if (node instanceof HTMLInputElement) node.checked = checked;
      });
    persistCoverSelectionFromDom();
    log(`${coverPlatformLabel(platform)} 已${checked ? "全选" : "全不选"}。`, "ok");
    return;
  }

  const selectedDownloadBtn = target.closest(".js-cover-platform-download-selected");
  if (selectedDownloadBtn) {
    const platform = selectedDownloadBtn.getAttribute("data-platform");
    if (!platform || (platform !== "douyin" && platform !== "wechat")) return;
    selectedDownloadBtn.setAttribute("disabled", "disabled");
    try {
      await downloadSelectedCoverSingles(platform);
    } finally {
      selectedDownloadBtn.removeAttribute("disabled");
    }
    return;
  }

  const psdBtn = target.closest(".js-cover-platform-psd");
  if (psdBtn) {
    const psdPlatform = psdBtn.getAttribute("data-platform");
    if (!psdPlatform || (psdPlatform !== "douyin" && psdPlatform !== "wechat")) return;
    psdBtn.setAttribute("disabled", "disabled");
    try {
      await exportCoverPlatformPsd(psdPlatform);
    } finally {
      psdBtn.removeAttribute("disabled");
    }
    return;
  }

  const btn = target.closest(".js-cover-platform-zip");
  if (!btn) return;
  const platform = btn.getAttribute("data-platform");
  if (!platform || (platform !== "douyin" && platform !== "wechat")) return;
  btn.setAttribute("disabled", "disabled");
  try {
    await downloadCoverPlatformZip(platform);
  } finally {
    btn.removeAttribute("disabled");
  }
});

loadConfig();
setWorkbenchMode("basic");
syncCategoryUi();
applyRecommendedShapeTemplates();
composePromptFromIntent();
renderPayloadPreview();
toggleDetailSixPanel();
syncModelShotCountUi();
renderSizeGuideThumb();
loadDetailTemplateInput();
loadSizeTableInput();
if (el.resultActionMsg) {
  el.resultActionMsg.textContent = "说明：默认下载最新一组5图。";
}
log("页面已就绪：请先填写上传接口地址并保存配置。");

const currentUser = {
  role: null,
  resolutions: [],
};

function applyResolutionPermissions() {
  if (!el.resolutionSelect) return;
  if (currentUser.role === "admin") {
    // Admin: enable all
    Array.from(el.resolutionSelect.options).forEach((opt) => {
      opt.disabled = false;
    });
    return;
  }

  // User: enable only allowed
  Array.from(el.resolutionSelect.options).forEach((opt) => {
    const val = opt.value;
    if (!currentUser.resolutions.includes(val)) {
      opt.disabled = true;
      opt.style.color = "#ccc";
    } else {
      opt.disabled = false;
      opt.style.color = "";
    }
  });

  // Ensure selected option is enabled; if not, select first enabled one
  const selected = el.resolutionSelect.selectedOptions[0];
  if (selected && selected.disabled) {
    const firstEnabled = Array.from(el.resolutionSelect.options).find((o) => !o.disabled);
    if (firstEnabled) {
      firstEnabled.selected = true;
      log("当前分辨率无权，已自动切换至可用分辨率。", "info");
      renderPayloadPreview();
    }
  }
}

// 初始化用户会话与权限
async function initSession() {
  try {
    const res = await fetch("/api/users/me");
    if (!res.ok) return;
    const data = await res.json();
    if (data.user) {
      currentUser.role = data.user.role;
      currentUser.resolutions = data.user.resolutions;
      
      // Show admin link
      if (currentUser.role === "admin" && el.adminLink) {
        el.adminLink.style.display = "inline-block";
      }

      // Apply resolution permissions
      applyResolutionPermissions();
    }
  } catch (_err) {}
}
initSession();

// Handle 403 Forbidden on task creation
const originalFetch = window.fetch;
window.fetch = async (...args) => {
  const res = await originalFetch(...args);
  // Clone response to read body without consuming it
  const clone = res.clone();
  if (res.status === 403) {
    try {
      const body = await clone.json();
      if (body.error) {
        log(`权限拒绝: ${body.error}`, "error");
      }
    } catch (_err) {}
  }
  return res;
};

