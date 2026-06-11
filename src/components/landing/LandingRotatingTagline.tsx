import { useEffect, useState } from 'react';
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated';
import { useLanguage } from '@/providers/I18nProvider';
import { getHeroSubtitles, getHeroSubtitleIndex } from '@/i18n/landingStrings';

const INTERVAL_MS = 4000;

export function LandingRotatingTagline() {
  const { language } = useLanguage();
  const lines = getHeroSubtitles();
  const [index, setIndex] = useState(() => getHeroSubtitleIndex(language));

  useEffect(() => {
    setIndex(getHeroSubtitleIndex(language));
  }, [language]);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % lines.length);
    }, INTERVAL_MS);
    return () => clearInterval(id);
  }, [lines.length]);

  const line = lines[index];
  const isRtl = index === 2 || index === 3;

  return (
    <Animated.Text
      key={index}
      entering={FadeIn.duration(500)}
      exiting={FadeOut.duration(400)}
      className="mt-6 max-w-2xl text-center text-lg leading-relaxed text-primary-foreground/75"
      style={isRtl ? { writingDirection: 'rtl' } : undefined}
    >
      {line}
    </Animated.Text>
  );
}
