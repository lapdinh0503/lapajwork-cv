import { siteConfig, type Locale } from "@/config/siteConfig";

export const LOCALE_KEY = "lapaj-locale";
export const THEME_KEY = "lapaj-theme";
export const CHAT_COOLDOWN_KEY = "lapaj-chat-cooldown";
export const CHAT_COOLDOWN_MS = 30_000;

const TIMEZONE_LOCALE: Record<string, Locale> = {
  "Asia/Ho_Chi_Minh": "vi",
  "Asia/Saigon": "vi",
  "Europe/Paris": "fr",
  "Asia/Tokyo": "ja",
  "Asia/Seoul": "ko",
  "Asia/Pyongyang": "ko",
  "Asia/Shanghai": "zh",
  "Asia/Chongqing": "zh",
  "Asia/Harbin": "zh",
  "Asia/Urumqi": "zh",
  "Asia/Macau": "zh",
  "Asia/Hong_Kong": "zh",
  "Asia/Taipei": "zh",
};

const LANGUAGE_PREFIX: Array<[string, Locale]> = [
  ["vi", "vi"],
  ["fr", "fr"],
  ["ja", "ja"],
  ["ko", "ko"],
  ["zh", "zh"],
];

export function isLocale(value: string): value is Locale {
  return value in siteConfig.cvData;
}

export function detectLocale(): Locale {
  const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const fromZone = TIMEZONE_LOCALE[timeZone];
  if (fromZone) return fromZone;

  const language = navigator.language.toLowerCase();
  for (const [prefix, locale] of LANGUAGE_PREFIX) {
    if (language === prefix || language.startsWith(`${prefix}-`)) return locale;
  }

  return "en";
}

export function readStoredLocale(): Locale | null {
  const saved = localStorage.getItem(LOCALE_KEY);
  return saved && isLocale(saved) ? saved : null;
}

export function cooldownRemaining(now = Date.now()): number {
  const until = Number(localStorage.getItem(CHAT_COOLDOWN_KEY) || 0);
  if (!Number.isFinite(until)) return 0;
  return Math.max(0, until - now);
}

export function startCooldown(now = Date.now()): void {
  localStorage.setItem(CHAT_COOLDOWN_KEY, String(now + CHAT_COOLDOWN_MS));
}
