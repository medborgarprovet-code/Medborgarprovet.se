import { Platform } from 'react-native';

/** Shared max width for website content columns. */
export const WEB_CONTENT_MAX_W = 1240;

/** Nav bar uses full viewport width; content sits inside WEB_CONTENT_MAX_W. */
export const WEB_NAV_MAX_W = 1280;

/** True when we should apply desktop website layout tweaks. */
export function isWebDesktopLayout() {
  return Platform.OS === 'web';
}
