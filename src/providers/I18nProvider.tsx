import { Platform, I18nManager, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  type ReactNode,
} from 'react';
import { I18nextProvider } from 'react-i18next';
import i18n, { initI18n } from '@/i18n';
import {
  LanguageCode,
  LANGUAGE_STORAGE_KEY,
  isRtlLanguage,
  getLanguageInfo,
} from '@/i18n/languages';
import { legacyTranslations } from '@/i18n/legacyTranslations';
import { getUIStrings, type UIStrings } from '@/i18n/uiStrings';
import { getStudyStrings, type StudyStrings } from '@/i18n/studyStrings';
import { getLandingStrings, type LandingStrings } from '@/i18n/landingStrings';
import { getMarketingStrings, type MarketingStrings } from '@/i18n/marketingStrings';

interface I18nContextValue {
  language: LanguageCode;
  isRtl: boolean;
  ready: boolean;
  changeLanguage: (code: LanguageCode) => Promise<void>;
  // Legacy-compatible API consumed by ported Svenska Institutet+ screens.
  currentLanguage: LanguageCode;
  setCurrentLanguage: (code: LanguageCode) => Promise<void>;
  dir: 'ltr' | 'rtl';
  translations: any;
  ui: UIStrings;
  study: StudyStrings;
  landing: LandingStrings;
  marketing: MarketingStrings;
}

const I18nContext = createContext<I18nContextValue | null>(null);

function applyRtl(isRtl: boolean) {
  if (Platform.OS === 'web') {
    if (typeof document !== 'undefined') {
      document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
      document.documentElement.lang = i18n.language;
    }
    return false;
  }

  const needsReload = I18nManager.isRTL !== isRtl;
  I18nManager.allowRTL(isRtl);
  I18nManager.forceRTL(isRtl);
  return needsReload;
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<LanguageCode>('sv');
  const [ready, setReady] = useState(false);

  useEffect(() => {
    async function load() {
      const saved = await AsyncStorage.getItem(LANGUAGE_STORAGE_KEY);
      const code = (saved as LanguageCode | null) ?? undefined;
      await initI18n(code);
      const lng = (i18n.language as LanguageCode) || 'sv';
      setLanguage(lng);
      applyRtl(isRtlLanguage(lng));
      setReady(true);
    }

    load();
  }, []);

  const changeLanguage = useCallback(async (code: LanguageCode) => {
    await i18n.changeLanguage(code);
    await AsyncStorage.setItem(LANGUAGE_STORAGE_KEY, code);
    setLanguage(code);

    const needsReload = applyRtl(isRtlLanguage(code));

    if (needsReload && Platform.OS !== 'web') {
      Alert.alert(
        getLanguageInfo(code).nativeLabel,
        i18n.t('profile.restartRequired'),
      );
    }
  }, []);

  if (!ready) return null;

  const isRtl = isRtlLanguage(language);

  return (
    <I18nContext.Provider
      value={{
        language,
        isRtl,
        ready,
        changeLanguage,
        currentLanguage: language,
        setCurrentLanguage: changeLanguage,
        dir: isRtl ? 'rtl' : 'ltr',
        translations: legacyTranslations[language] ?? legacyTranslations.sv,
        ui: getUIStrings(language),
        study: getStudyStrings(language),
        landing: getLandingStrings(language),
        marketing: getMarketingStrings(language),
      }}
    >
      <I18nextProvider i18n={i18n}>{children}</I18nextProvider>
    </I18nContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(I18nContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within I18nProvider');
  }
  return ctx;
}
