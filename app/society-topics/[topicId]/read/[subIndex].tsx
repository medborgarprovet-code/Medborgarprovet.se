import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ScrollView,
  View,
  Text,
  Image,
  ActivityIndicator,
  type ImageSourcePropType,
  type NativeSyntheticEvent,
  type NativeScrollEvent,
} from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Screen, TopBar, Card, Button, Progress } from '@/components/kit';
import { TextToSpeechPlayer } from '@/components/study/TextToSpeechPlayer';
import { useAuth } from '@/providers/AuthProvider';
import { useSubscription } from '@/providers/SubscriptionProvider';
import { useLanguage } from '@/providers/I18nProvider';
import { resolveStudyImage } from '@/data/studyImages';
import type { ContentBlock, CalloutVariant } from '@/data/societyContent';
import { useSocietySubtopic } from '@/hooks/useSocietySubtopic';
import { useTranslatedStudyContent } from '@/hooks/useTranslatedStudyContent';
import { markSubtopicRead } from '@/lib/studyProgress';
import { colors, theme } from '@/theme';

const CTA: Record<string, { title: string; btn: string }> = {
  sv: { title: 'Redo att testa dig själv?', btn: 'Starta quiz' },
  en: { title: 'Ready to test yourself?', btn: 'Start quiz' },
  ar: { title: 'هل أنت مستعد لاختبار نفسك؟', btn: 'ابدأ الاختبار' },
  so: { title: 'Ma diyaar u tahay inaad is-tijaabiso?', btn: 'Bilow imtixaanka' },
  fa: { title: 'آماده‌اید خودتان را امتحان کنید؟', btn: 'شروع آزمون' },
  tr: { title: 'Kendini test etmeye hazır mısın?', btn: 'Testi başlat' },
};

/** All readable text inside a block (for reading time + read-aloud). */
function blockText(b: ContentBlock): string {
  if (b.type === 'ul' || b.type === 'ol') return (b.items ?? []).join('. ');
  return b.text ?? '';
}

const CALLOUT_STYLES: Record<
  CalloutVariant,
  { box: string; accent: string; label: string; title: string }
> = {
  info: {
    box: 'border-primary/25 bg-primary/5',
    accent: 'bg-primary',
    label: 'text-primary',
    title: 'Bra att veta',
  },
  tip: {
    box: 'border-secondary/50 bg-secondary/10',
    accent: 'bg-secondary',
    label: 'text-foreground',
    title: 'Tips',
  },
  warning: {
    box: 'border-destructive/30 bg-destructive/5',
    accent: 'bg-destructive',
    label: 'text-destructive',
    title: 'Viktigt',
  },
};

function getInitialRatio(source: ImageSourcePropType): number | null {
  // Web: `require(...)` returns an object that often carries width/height.
  if (source && typeof source === 'object' && !Array.isArray(source)) {
    const s = source as { width?: number; height?: number };
    if (s.width && s.height) return s.width / s.height;
  }
  // Native: resolveAssetSource exists and returns real dimensions.
  const resolve = (Image as { resolveAssetSource?: (s: ImageSourcePropType) => { width?: number; height?: number } })
    .resolveAssetSource;
  if (typeof resolve === 'function') {
    const r = resolve(source);
    if (r?.width && r?.height) return r.width / r.height;
  }
  return null;
}

function getSourceUri(source: ImageSourcePropType): string | undefined {
  if (typeof source === 'string') return source;
  if (source && typeof source === 'object' && !Array.isArray(source)) {
    const s = source as { uri?: string };
    if (typeof s.uri === 'string') return s.uri;
  }
  return undefined;
}

function StudyImage({
  source,
  caption,
}: {
  source: ImageSourcePropType;
  caption?: string;
}) {
  const [ratio, setRatio] = useState<number | null>(() => getInitialRatio(source));

  // Web fallback: read the real dimensions from the resolved URI so the
  // container matches the image exactly (no empty white box).
  useEffect(() => {
    if (ratio != null) return;
    const uri = getSourceUri(source);
    if (!uri || typeof Image.getSize !== 'function') return;
    let active = true;
    Image.getSize(
      uri,
      (w, h) => {
        if (active && w && h) setRatio(w / h);
      },
      () => {},
    );
    return () => {
      active = false;
    };
  }, [source, ratio]);

  // Until the real ratio is known, render a slim placeholder instead of a
  // tall white box that wastes space.
  return (
    <View
      className="my-2 overflow-hidden rounded-xl border border-border/40 bg-card shadow-card"
      style={theme.shadow.md}
    >
      {ratio == null ? (
        <View className="h-24 items-center justify-center bg-muted/30">
          <ActivityIndicator color={colors.primary} />
        </View>
      ) : (
        <Image
          source={source}
          resizeMode="contain"
          onLoad={(e) => {
            const s = (e?.nativeEvent as { source?: { width?: number; height?: number } })?.source;
            if (s?.width && s?.height) setRatio(s.width / s.height);
          }}
          style={{ width: '100%', aspectRatio: ratio }}
        />
      )}
      {caption && (
        <Text className="border-t border-border bg-card px-4 py-3 text-sm italic text-muted-foreground">
          {caption}
        </Text>
      )}
    </View>
  );
}

export default function SocietySubtopicContentScreen() {
  const { topicId, subIndex } = useLocalSearchParams<{
    topicId: string;
    subIndex: string;
  }>();
  const { user } = useAuth();
  const { isPremium } = useSubscription();
  const { translations, currentLanguage, study: studyT } = useLanguage();

  const idx = parseInt(subIndex ?? '0', 10);
  const t = translations.societyTopicsPage ?? {};
  const topic = topicId ? t.topics?.[topicId] : null;
  const isLocked = (!user || !isPremium) && idx > 0;

  const { source: sourceContent, loading: loadingSource } = useSocietySubtopic(
    topicId,
    idx,
  );
  const { content, loading: translating } = useTranslatedStudyContent({
    topicId,
    subIndex: idx,
    language: currentLanguage,
    source: sourceContent,
  });
  const subtopics: string[] = topic?.subtopics ?? [];
  const [progress, setProgress] = useState(0);
  const markedRef = useRef(false);

  const readingMinutes = useMemo(() => {
    if (!content) return 0;
    const words = content.sections.reduce(
      (sum, s) =>
        sum +
        s.blocks.reduce((n, b) => n + blockText(b).split(/\s+/).filter(Boolean).length, 0),
      0,
    );
    return Math.max(1, Math.round(words / 200));
  }, [content]);

  const readAloudText = useMemo(() => {
    if (!content) return '';
    const parts: string[] = [content.title];
    content.sections.forEach((s) => {
      if (s.heading) parts.push(s.heading);
      s.blocks.forEach((b) => {
        const txt = blockText(b);
        if (txt) parts.push(txt);
      });
    });
    return parts.join('. ');
  }, [content]);

  useEffect(() => {
    markedRef.current = false;
    setProgress(0);
  }, [topicId, idx]);

  const onScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const { contentOffset, contentSize, layoutMeasurement } = e.nativeEvent;
    const total = contentSize.height - layoutMeasurement.height;
    const p = total > 0 ? Math.min(100, (contentOffset.y / total) * 100) : 100;
    setProgress(p);
    if (p > 90 && !markedRef.current && topicId && content) {
      markedRef.current = true;
      void markSubtopicRead(topicId, idx);
    }
  };

  if (!topic) {
    return (
      <Screen>
        <TopBar title={t.back ?? 'Tillbaka'} />
        <View className="flex-1 items-center justify-center">
          <Text className="text-muted-foreground">{t.subtitle ?? ''}</Text>
        </View>
      </Screen>
    );
  }

  const cta = CTA[currentLanguage] ?? CTA.sv;

  const goBackToTopic = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace(`/society-topics/${topicId}`);
    }
  };

  return (
    <Screen>
      <Progress value={progress} className="h-1 rounded-none" />
      <TopBar
        title={topic.title}
        subtitle={content?.title ?? subtopics[idx]}
        onBack={goBackToTopic}
      />

      {isLocked ? (
        <View className="flex-1 items-center justify-center p-8">
          <View className="h-16 w-16 items-center justify-center rounded-2xl bg-secondary">
            <Ionicons name="lock-closed" size={28} color={colors.text} />
          </View>
          <Text className="mt-4 text-2xl font-semibold text-foreground">
            {t.locked ?? 'Låst'}
          </Text>
          <Text className="mt-1 text-center text-muted-foreground">
            {t.upgradeRequired ?? studyT.upgradeRequired}
          </Text>
          <Button
            className="mt-6"
            variant="hero"
            onPress={() => router.push('/(tabs)/profile')}
          >
            {studyT.upgrade}
          </Button>
          {!user && (
            <Button
              className="mt-2"
              variant="outline"
              onPress={() => router.push('/(auth)/login')}
            >
              {studyT.login}
            </Button>
          )}
        </View>
      ) : !content ? (
        <View className="flex-1 items-center justify-center p-8">
          {translating || loadingSource ? (
            <ActivityIndicator color={colors.primary} />
          ) : (
            <Text className="text-muted-foreground">Innehåll kommer snart.</Text>
          )}
        </View>
      ) : (
        <ScrollView
          onScroll={onScroll}
          scrollEventThrottle={16}
          contentContainerClassName="p-4 pb-12"
        >
          <View className="mb-4">
            <Text className="text-xs font-semibold uppercase tracking-wider text-primary">
              {topic.title}
            </Text>
            <Text className="mt-2 text-2xl font-bold text-foreground">
              {content.title}
            </Text>
            <View className="mt-2 flex-row flex-wrap gap-4">
              <Text className="text-sm text-muted-foreground">
                {readingMinutes} min läsning
              </Text>
              <Text className="text-sm text-muted-foreground">
                {content.sections.length} avsnitt
              </Text>
              <Text className="text-sm text-muted-foreground">
                Del {idx + 1} av {subtopics.length}
              </Text>
            </View>
            {!!readAloudText && (
              <View className="mt-3">
                <TextToSpeechPlayer
                  text={readAloudText}
                  language={currentLanguage}
                />
              </View>
            )}
          </View>

          <Card elevation="lg">
            <View className="gap-8 p-5">
              {content.sections.map((section, i) => (
                <View key={i} className="gap-3">
                  {section.heading && (
                    <View className="flex-row items-center gap-3">
                      <View
                        className="h-8 w-8 items-center justify-center rounded-full border border-primary/20 bg-primary/10"
                        style={theme.shadow.sm}
                      >
                        <Text className="text-sm font-bold text-primary">
                          {i + 1}
                        </Text>
                      </View>
                      <Text className="flex-1 text-xl font-semibold text-foreground">
                        {section.heading}
                      </Text>
                    </View>
                  )}
                  {section.blocks.map((b, j) => {
                    if (b.type === 'heading') {
                      return (
                        <Text
                          key={j}
                          className={`font-semibold text-foreground ${
                            b.level === 2 ? 'mt-1 text-lg' : 'text-base'
                          }`}
                        >
                          {b.text}
                        </Text>
                      );
                    }
                    if (b.type === 'ul' || b.type === 'ol') {
                      return (
                        <View key={j} className="gap-2 pl-1">
                          {(b.items ?? []).map((item, k) => (
                            <View key={k} className="flex-row items-start gap-3">
                              {b.type === 'ol' ? (
                                <Text className="mt-px text-base font-semibold leading-7 text-primary">
                                  {k + 1}.
                                </Text>
                              ) : (
                                <View className="mt-3 h-1.5 w-1.5 rounded-full bg-primary" />
                              )}
                              <Text className="flex-1 text-base leading-7 text-foreground">
                                {item}
                              </Text>
                            </View>
                          ))}
                        </View>
                      );
                    }
                    if (b.type === 'callout') {
                      const style = CALLOUT_STYLES[b.variant ?? 'info'];
                      return (
                        <View
                          key={j}
                          className={`flex-row gap-3 overflow-hidden rounded-2xl border p-4 ${style.box}`}
                        >
                          <View className={`w-1 self-stretch rounded-full ${style.accent}`} />
                          <View className="flex-1 gap-1">
                            <Text
                              className={`text-xs font-bold uppercase tracking-wide ${style.label}`}
                            >
                              {style.title}
                            </Text>
                            <Text className="text-base leading-7 text-foreground">{b.text}</Text>
                          </View>
                        </View>
                      );
                    }
                    if (b.type === 'quote') {
                      return (
                        <View
                          key={j}
                          className="border-l-4 border-primary/40 bg-muted/30 py-2 pl-4 pr-3"
                        >
                          <Text className="text-base italic leading-7 text-foreground">
                            {b.text}
                          </Text>
                        </View>
                      );
                    }
                    if (b.type === 'image') {
                      const img = resolveStudyImage(b.src);
                      if (!img) return null;
                      return <StudyImage key={j} source={img} caption={b.caption} />;
                    }
                    return (
                      <Text
                        key={j}
                        className={`text-base leading-7 ${
                          b.emphasis ? 'font-semibold text-foreground' : 'text-foreground'
                        }`}
                      >
                        {b.text}
                      </Text>
                    );
                  })}
                </View>
              ))}
            </View>
          </Card>

          {/* Quiz CTA */}
          <Card elevation="md" className="mt-6 border-primary/20 bg-primary/5">
            <View className="flex-row items-center gap-3 p-5">
              <View
                className="h-12 w-12 items-center justify-center rounded-2xl bg-primary shadow-button"
                style={theme.shadow.button}
              >
                <Ionicons name="sparkles" size={22} color="#fff" />
              </View>
              <View className="flex-1 min-w-0">
                <Text className="text-base font-semibold text-foreground">
                  {cta.title}
                </Text>
              </View>
              <Button
                onPress={() =>
                  router.push(`/society-topics/${topicId}/quiz/${idx}`)
                }
              >
                {cta.btn}
              </Button>
            </View>
          </Card>

          {/* Bottom nav */}
          <View className="mt-4 flex-row gap-3">
            <Button
              variant="outline"
              className="flex-1"
              disabled={idx <= 0}
              onPress={() =>
                router.push(`/society-topics/${topicId}/read/${idx - 1}`)
              }
            >
              <Ionicons name="arrow-back" size={16} color={colors.text} />
              Föregående
            </Button>
            <Button
              variant="outline"
              className="flex-1"
              disabled={idx >= subtopics.length - 1}
              onPress={() =>
                router.push(`/society-topics/${topicId}/read/${idx + 1}`)
              }
            >
              Nästa
              <Ionicons name="arrow-forward" size={16} color={colors.text} />
            </Button>
          </View>
        </ScrollView>
      )}
    </Screen>
  );
}
