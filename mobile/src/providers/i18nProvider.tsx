import React, { createContext, useContext, useState } from 'react';
import { getLocales } from 'expo-localization';
import { i18n } from '@/i18n';
import { storageService } from '@/services/storage';
import { validateLanguageCode, DEFAULT_LANGUAGE, getLanguageOrDefault } from '@/hooks/languages.helper';
i18n.enableFallback = true;
i18n.defaultLocale = DEFAULT_LANGUAGE.code;

const initializeLocale = async () => {
  const savedLocale = await storageService.getItem(storageService.keys.locale);  
  const deviceLocale = getLocales()[0]?.languageCode;
  i18n.locale = getLanguageOrDefault(savedLocale || deviceLocale).code;
};

initializeLocale();

type I18nContextType = {
  locale: string;
  setLocale: (lng: string) => void;
  t: (key: string, options?: any) => string;
};

const I18nContext = createContext<I18nContextType>({
  locale: i18n.locale,
  setLocale: () => {},
  t: (key: string) => key,
});

export const I18nProvider = ({ children }: { children: React.ReactNode }) => {
  const [locale, setLocaleState] = useState(i18n.locale);

  const setLocale = async (lng: string) => {
    if (!validateLanguageCode(lng)) {
      lng = DEFAULT_LANGUAGE.code;
    }

    i18n.locale = lng;
    await storageService.setItem(storageService.keys.locale, lng);
    setLocaleState(lng);
  };

  const t = (key: string, options?: any) => {
    return i18n.t(key, { locale, ...options });
  };

  return <I18nContext.Provider value={{ locale, setLocale, t }}>{children}</I18nContext.Provider>;
};

export const useI18n = () => useContext(I18nContext);

export { i18n };
export default i18n;
