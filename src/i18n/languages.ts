export const LANGUAGE_STORAGE_KEY = '@medborgarprovet/language';

export const languages = [
  { code: 'sv', label: 'Svenska', nativeLabel: 'Svenska', rtl: false },
  { code: 'en', label: 'English', nativeLabel: 'English', rtl: false },
  { code: 'ar', label: 'Arabic', nativeLabel: 'العربية', rtl: true },
  { code: 'fa', label: 'Persian', nativeLabel: 'فارسی', rtl: true },
  { code: 'so', label: 'Somali', nativeLabel: 'Soomaali', rtl: false },
  { code: 'tr', label: 'Turkish', nativeLabel: 'Türkçe', rtl: false },
] as const;

export type LanguageCode = (typeof languages)[number]['code'];

export function isRtlLanguage(code: string): boolean {
  return languages.some((lang) => lang.code === code && lang.rtl);
}

export function getLanguageInfo(code: string) {
  return languages.find((lang) => lang.code === code) ?? languages[0];
}
