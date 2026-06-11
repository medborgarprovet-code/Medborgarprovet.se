// Compatibility shim for ported Svenska Institutet+ screens.
// The real implementation lives in the i18next-backed I18nProvider; this
// re-exports the same `useLanguage` hook (which now also exposes the legacy
// `currentLanguage` / `translations` / `ui` / `study` / `dir` fields).
export { useLanguage } from '@/providers/I18nProvider';
