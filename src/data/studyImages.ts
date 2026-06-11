import type { ImageSourcePropType } from 'react-native';

// Static registry mapping the web `src` strings used in study content
// to bundled React Native image assets. React Native requires static
// `require` calls, so dynamic string paths are resolved through this map.
export const studyImages: Record<string, ImageSourcePropType> = {
  '/src/assets/study/norden-map.png': require('../../assets/study/norden-map.png'),
  '/src/assets/study/sveriges-kust-hav.png': require('../../assets/study/sveriges-kust-hav.png'),
  '/src/assets/study/sverige-istiden.jpg': require('../../assets/study/sverige-istiden.jpg'),
  '/src/assets/study/skogar-sverige.png': require('../../assets/study/skogar-sverige.png'),
  '/src/assets/study/skargard.jpg': require('../../assets/study/skargard.jpg'),
  '/src/assets/study/sverige-landsdelar.png': require('../../assets/study/sverige-landsdelar.png'),
  '/src/assets/ice-age.png': require('../../assets/study/ice-age.png'),
  '/src/assets/stone-tools.png': require('../../assets/study/stone-tools.png'),
  '/src/assets/segerbo.png': require('../../assets/study/segerbo.png'),
};

export function resolveStudyImage(
  src?: string,
): ImageSourcePropType | undefined {
  if (!src) return undefined;
  // Uploaded images are stored as full remote URLs (Supabase Storage).
  if (/^https?:\/\//i.test(src)) return { uri: src };
  return studyImages[src];
}
