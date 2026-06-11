import { useState, useEffect, useRef, useCallback } from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  Dimensions,
  NativeSyntheticEvent,
  NativeScrollEvent,
  Animated,
} from 'react-native';
import { router, type Href } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import { Button, Text } from '@/components/ui';
import { Logo } from '@/components/Logo';
import { BackgroundDecor } from '@/components/onboarding/BackgroundDecor';
import { LanguageGrid } from '@/components/onboarding/LanguageGrid';
import { OnboardingSlide } from '@/components/onboarding/OnboardingSlide';
import { PaginationDots } from '@/components/onboarding/PaginationDots';
import { useOnboarding } from '@/hooks/useOnboarding';
import { useLanguage } from '@/providers/I18nProvider';
import { LanguageCode } from '@/i18n/languages';
import { colors, spacing } from '@/theme';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

type Step = 'splash' | 'language' | 'slides';

const SLIDE_KEYS = [
  { emoji: '📚', titleKey: 'onboarding.slide1Title', descKey: 'onboarding.slide1Description', accent: false },
  { emoji: '📈', titleKey: 'onboarding.slide2Title', descKey: 'onboarding.slide2Description', accent: false },
  { emoji: '💬', titleKey: 'onboarding.slide3Title', descKey: 'onboarding.slide3Description', accent: true },
] as const;

export default function OnboardingScreen() {
  const { t } = useTranslation();
  const { markComplete } = useOnboarding();
  const { language } = useLanguage();
  const [step, setStep] = useState<Step>('splash');
  const [slideIndex, setSlideIndex] = useState(0);
  const [selectedLang, setSelectedLang] = useState<LanguageCode>(language);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const listRef = useRef<FlatList>(null);

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
    }).start();
  }, [fadeAnim]);

  useEffect(() => {
    if (step !== 'splash') return;
    const timer = setTimeout(() => setStep('language'), 2200);
    return () => clearTimeout(timer);
  }, [step]);

  const finish = useCallback(async () => {
    await markComplete();
    router.replace('/(auth)/login' as Href);
  }, [markComplete]);

  function goToSlides() {
    setStep('slides');
  }

  function handleNextSlide() {
    if (slideIndex < SLIDE_KEYS.length - 1) {
      listRef.current?.scrollToIndex({ index: slideIndex + 1, animated: true });
      setSlideIndex(slideIndex + 1);
    } else {
      finish();
    }
  }

  function onScrollEnd(e: NativeSyntheticEvent<NativeScrollEvent>) {
    const index = Math.round(e.nativeEvent.contentOffset.x / SCREEN_WIDTH);
    setSlideIndex(index);
  }

  if (step === 'splash') {
    return (
      <View style={styles.root}>
        <BackgroundDecor />
        <Animated.View style={[styles.splash, { opacity: fadeAnim }]}>
          <Logo size="lg" />
          <Text variant="title" align="center" style={styles.splashTitle}>
            {t('common.appName')}
          </Text>
          <Text variant="body" color="textSecondary" align="center" style={styles.splashTagline}>
            {t('onboarding.splashTagline')}
          </Text>
        </Animated.View>
      </View>
    );
  }

  if (step === 'language') {
    return (
      <View style={styles.root}>
        <BackgroundDecor />
        <SafeAreaView style={styles.safe}>
          <Animated.View style={[styles.languageStep, { opacity: fadeAnim }]}>
            <View style={styles.languageHeader}>
              <Logo size="sm" />
              <Text variant="heading" align="center">
                {t('onboarding.chooseLanguage')}
              </Text>
              <Text variant="body" color="textSecondary" align="center">
                {t('onboarding.chooseLanguageSubtitle')}
              </Text>
            </View>

            <LanguageGrid selected={selectedLang} onSelect={setSelectedLang} />

            <View style={styles.languageFooter}>
              <Button title={t('onboarding.continue')} fullWidth onPress={goToSlides} />
            </View>
          </Animated.View>
        </SafeAreaView>
      </View>
    );
  }

  return (
    <View style={styles.root}>
      <BackgroundDecor />
      <SafeAreaView style={styles.safe}>
        <View style={styles.slidesHeader}>
          <Logo size="sm" />
          {slideIndex < SLIDE_KEYS.length - 1 && (
            <Button
              title={t('onboarding.skip')}
              variant="ghost"
              onPress={finish}
              style={styles.skipBtn}
            />
          )}
        </View>

        <FlatList
          ref={listRef}
          data={SLIDE_KEYS}
          keyExtractor={(_, i) => String(i)}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onMomentumScrollEnd={onScrollEnd}
          renderItem={({ item }) => (
            <View style={{ width: SCREEN_WIDTH }}>
              <OnboardingSlide
                emoji={item.emoji}
                title={t(item.titleKey)}
                description={t(item.descKey)}
                accent={item.accent}
              />
            </View>
          )}
        />

        <View style={styles.slidesFooter}>
          <PaginationDots count={SLIDE_KEYS.length} activeIndex={slideIndex} />
          <Button
            title={
              slideIndex === SLIDE_KEYS.length - 1
                ? t('onboarding.getStarted')
                : t('onboarding.next')
            }
            fullWidth
            onPress={handleNextSlide}
            variant={slideIndex === SLIDE_KEYS.length - 1 ? 'accent' : 'primary'}
          />
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.background,
  },
  safe: {
    flex: 1,
  },
  splash: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.md,
    paddingHorizontal: spacing.xl,
  },
  splashTitle: {
    marginTop: spacing.lg,
  },
  splashTagline: {
    maxWidth: 280,
    marginTop: spacing.xs,
  },
  languageStep: {
    flex: 1,
    paddingHorizontal: spacing.lg,
    justifyContent: 'space-between',
    paddingBottom: spacing.lg,
    paddingTop: spacing.xxl,
  },
  languageHeader: {
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.lg,
  },
  languageFooter: {
    marginTop: spacing.xl,
  },
  slidesHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    minHeight: 56,
  },
  skipBtn: {
    minHeight: 40,
    paddingVertical: spacing.sm,
  },
  slidesFooter: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.lg,
    gap: spacing.lg,
  },
});
