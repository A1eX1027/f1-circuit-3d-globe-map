export type Locale = "zh" | "en";

export const DEFAULT_LOCALE: Locale = "zh";
export const LOCALE_STORAGE_KEY = "f1-circuit-map-locale";

export function normalizeLocale(value: string | null | undefined): Locale {
  return value === "en" ? "en" : "zh";
}

export const INTRO_COPY = {
  zh: {
    badge: "F1赛道全球地图",
    cta: "开始探索"
  },
  en: {
    badge: "GLOBAL F1 CIRCUIT ATLAS",
    cta: "Start Exploring"
  }
} as const;

export const HOME_COPY = {
  zh: {
    languageLabel: "语言",
    modeTitle: "模式说明",
    globeDescription: "三维模式查看全球F1赛道分布。",
    showGlobe: "返回三维地球",
    dataNotice: "此版本展示F1历史赛道数据。"
  },
  en: {
    languageLabel: "Language",
    modeTitle: "Mode",
    globeDescription: "3D mode shows global F1 circuit distribution.",
    showGlobe: "Back To 3D Globe",
    dataNotice: "This version displays historical F1 circuit data."
  }
} as const;

export const MAP_CONTROL_COPY = {
  zh: {
    flylinesOn: "飞线已开",
    flylinesOff: "飞线已关",
    autoRotateOn: "自动旋转已开",
    autoRotateOff: "自动旋转已关",
    resetView: "重置视角",
    flylineDisclaimer: "飞线为模拟效果",
    renderError: "当前环境没有 WebGL 渲染上下文支持，无法启动 3D 地球。请在支持硬件加速的浏览器中打开页面。",
    rendererLabel: "渲染器"
  },
  en: {
    flylinesOn: "Flylines On",
    flylinesOff: "Flylines Off",
    autoRotateOn: "Auto-Rotate On",
    autoRotateOff: "Auto-Rotate Off",
    resetView: "Reset View",
    flylineDisclaimer: "Flylines are simulated",
    renderError: "No WebGL rendering context is available in this environment, so the 3D globe cannot start. Open the page in a browser with hardware acceleration enabled.",
    rendererLabel: "Renderer"
  }
} as const;

export const SIDEBAR_COPY = {
  zh: {
    close: "关闭",
    home: "主场",
    city: "城市",
    length: "长度",
    laps: "圈数",
    firstGrandPrix: "首次大奖赛",
    lapRecord: "最快圈速",
    location: "位置",
    about: "关于"
  },
  en: {
    close: "Close",
    home: "Home",
    city: "City",
    length: "Length",
    laps: "Laps",
    firstGrandPrix: "First Grand Prix",
    lapRecord: "Lap Record",
    location: "Location",
    about: "About"
  }
} as const;
