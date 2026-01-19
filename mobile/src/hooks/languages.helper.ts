export const LANGUAGES = {
  EN: { code: 'en', name: 'English', nativeName: 'English', flag: 'us' },
  VI: { code: 'vi', name: 'Vietnamese', nativeName: 'Tiếng Việt', flag: 'vn' },
  ES: { code: 'es', name: 'Spanish', nativeName: 'Español', flag: 'es' },
  JA: { code: 'ja', name: 'Japanese', nativeName: '日本語', flag: 'jp' },
  ZH: { code: 'zh', name: 'Chinese', nativeName: '中文', flag: 'cn' },
  RU: { code: 'ru', name: 'Russian', nativeName: 'Русский', flag: 'ru' },
  KO: { code: 'ko', name: 'Korean', nativeName: '한국어', flag: 'kr' },
  FR: { code: 'fr', name: 'French', nativeName: 'Français', flag: 'fr' },
  DE: { code: 'de', name: 'German', nativeName: 'Deutsch', flag: 'de' },
} as const;

export type LanguageKey = keyof typeof LANGUAGES;
export type Language = typeof LANGUAGES[LanguageKey];
export type LanguageCode = Language['code'];

export const LANGUAGE_LIST: readonly Language[] = Object.values(LANGUAGES).sort((a, b) =>
  a.name.localeCompare(b.name),
);
export const LANGUAGE_CODES: readonly LanguageCode[] = LANGUAGE_LIST.map(l => l.code);

export const isValidLanguageCode = (code: unknown): code is LanguageCode => {
  return typeof code === 'string' && LANGUAGE_CODES.includes(code as LanguageCode);
};

// Lookup helpers
export const getLanguageByCode = (code: string): Language | undefined => {
  return LANGUAGE_LIST.find(lang => lang.code === code);
};


export const getLanguageOrDefault = (code: string, fallback = LANGUAGES.EN): Language => {
  return getLanguageByCode(code) ?? fallback;
};

export const DEFAULT_LANGUAGE = LANGUAGES.EN;
export const SUPPORTED_CODES = LANGUAGE_CODES as readonly string[];

// Validation helper for runtime
export const validateLanguageCode = (code: unknown): LanguageCode => {
  if (!isValidLanguageCode(code)) {
    console.log('Unsupported app language code:', code);
    return DEFAULT_LANGUAGE.code;
  }
  return code;
};

export default LANGUAGE_LIST;