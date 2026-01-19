import { I18n } from 'i18n-js';
import en from './locales/en/translations.json';
import vi from './locales/vi/translations.json';
import es from './locales/es/translations.json';
import ja from './locales/ja/translations.json';
import zh from './locales/zh/translations.json';
import ru from './locales/ru/translations.json';
import ko from './locales/ko/translations.json';
import fr from './locales/fr/translations.json';
import de from './locales/de/translations.json';

export const i18n = new I18n({
  en,
  vi,
  es,
  ja,
  zh,
  ru,
  ko,
  fr,
  de
});

export default i18n;
