import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import * as Localization from 'expo-localization';

import sv from './locales/sv.json';
import en from './locales/en.json';
import ar from './locales/ar.json';
import fa from './locales/fa.json';
import so from './locales/so.json';
import tr from './locales/tr.json';
import { LanguageCode, languages } from './languages';

const resources = {
  sv: { translation: sv },
  en: { translation: en },
  ar: { translation: ar },
  fa: { translation: fa },
  so: { translation: so },
  tr: { translation: tr },
};

function resolveDeviceLanguage(): LanguageCode {
  const deviceLocales = Localization.getLocales();
  const deviceLang = deviceLocales[0]?.languageCode ?? 'sv';

  const match = languages.find((lang) => lang.code === deviceLang);
  if (match) return match.code;

  return 'sv';
}

export function initI18n(language?: LanguageCode) {
  const lng = language ?? resolveDeviceLanguage();

  if (i18n.isInitialized) {
    return i18n.changeLanguage(lng);
  }

  return i18n.use(initReactI18next).init({
    resources,
    lng,
    fallbackLng: 'sv',
    interpolation: { escapeValue: false },
    compatibilityJSON: 'v4',
  });
}

export default i18n;
