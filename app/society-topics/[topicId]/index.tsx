import { useEffect, useState } from 'react';
import { ScrollView, View, Text, Pressable } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Screen, TopBar, Card, Badge, Button, Progress } from '@/components/kit';
import { UpgradeModal } from '@/components/study/UpgradeModal';
import { useAuth } from '@/providers/AuthProvider';
import { useSubscription } from '@/providers/SubscriptionProvider';
import { useLanguage } from '@/providers/I18nProvider';
import { supabase } from '@/lib/supabase';
import { colors, theme } from '@/theme';

const PROGRESS_LABEL: Record<string, string> = {
  sv: 'Din progress',
  en: 'Your progress',
  ar: 'تقدمك',
  fa: 'پیشرفت شما',
  so: 'Horumarkaaga',
  tr: 'İlerlemen',
};

const META = [
  { duration: '12 min', pages: 4 },
  { duration: '10 min', pages: 3 },
  { duration: '15 min', pages: 5 },
  { duration: '8 min', pages: 3 },
  { duration: '14 min', pages: 4 },
  { duration: '11 min', pages: 4 },
];

export default function SocietyTopicChaptersScreen() {
  const { topicId } = useLocalSearchParams<{ topicId: string }>();
  const { user } = useAuth();
  const { isPremium } = useSubscription();
  const { translations, language, study: studyT, ui } = useLanguage();
  const [passedSubs, setPassedSubs] = useState<Set<number>>(new Set());
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);

  const t = translations.societyTopicsPage ?? {};
  const topic = topicId ? t.topics?.[topicId] : null;
  const isFreeTier = !user || !isPremium;

  useEffect(() => {
    if (!user || !topicId) return;
    (async () => {
      const { data } = await supabase
        .from('quiz_results')
        .select('subtopic_index, score_percentage')
        .eq('user_id', user.id)
        .eq('subject', 'samhallskunskap')
        .eq('topic', topicId);
      const passed = new Set<number>();
      (data ?? []).forEach((r: any) => {
        if (
          r.subtopic_index !== null &&
          r.subtopic_index !== undefined &&
          Number(r.score_percentage) >= 70
        ) {
          passed.add(r.subtopic_index);
        }
      });
      setPassedSubs(passed);
    })();
  }, [user, topicId]);

  const goBackToSubjects = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/subject-selection');
    }
  };

  if (!topic) {
    return (
      <Screen>
        <TopBar
          title={t.title ?? 'Samhällskunskap'}
          onBack={goBackToSubjects}
        />
        <View className="flex-1 items-center justify-center">
          <Text className="text-muted-foreground">{t.subtitle ?? ''}</Text>
        </View>
      </Screen>
    );
  }

  const subtopics: string[] = topic.subtopics ?? [];
  const totalMinutes = subtopics.reduce(
    (sum, _, i) => sum + parseInt(META[i % META.length].duration, 10),
    0,
  );
  const rb = t.readBefore ?? {};
  const paragraphs: string[] = rb.paragraphs ?? [];
  const completedCount = subtopics.reduce(
    (sum, _, i) => (passedSubs.has(i) ? sum + 1 : sum),
    0,
  );
  const progressPct =
    subtopics.length > 0 ? (completedCount / subtopics.length) * 100 : 0;

  const openChapter = (index: number, isLocked: boolean) => {
    if (isLocked) {
      setShowUpgradeModal(true);
      return;
    }
    router.push(`/society-topics/${topicId}/read/${index}`);
  };

  const closeUpgradeModal = () => setShowUpgradeModal(false);

  const goToUpgrade = () => {
    setShowUpgradeModal(false);
    router.push('/(tabs)/profile');
  };

  const goToRegister = () => {
    setShowUpgradeModal(false);
    router.push('/(auth)/login?mode=register');
  };

  const goToLogin = () => {
    setShowUpgradeModal(false);
    router.push('/(auth)/login');
  };

  return (
    <Screen>
      <TopBar
        title={topic.title}
        subtitle={topic.description}
        onBack={goBackToSubjects}
      />
      <ScrollView contentContainerClassName="p-4 gap-4 pb-12">
        {/* Hero meta */}
        <View className="flex-row flex-wrap gap-2">
          <Pill icon="book" text={`${subtopics.length} ${t.parts ?? 'delar'}`} />
          <Pill
            icon="time"
            text={`${Math.floor(totalMinutes / 60)}h ${totalMinutes % 60}min`}
          />
        </View>

        {/* Progress indicator */}
        {subtopics.length > 0 && (
          <Card elevation="md">
            <View className="gap-3 p-4">
              <View className="flex-row items-center justify-between">
                <View className="flex-row items-center gap-2">
                  <View
                    className="h-9 w-9 items-center justify-center rounded-2xl bg-primary/10"
                    style={theme.shadow.sm}
                  >
                    <Ionicons name="trophy" size={18} color={colors.primary} />
                  </View>
                  <Text className="text-base font-semibold text-foreground">
                    {t.progress ?? PROGRESS_LABEL[language] ?? PROGRESS_LABEL.sv}
                  </Text>
                </View>
                <Text className="text-sm font-semibold text-primary">
                  {completedCount}/{subtopics.length}
                </Text>
              </View>
              <Progress value={progressPct} />
            </View>
          </Card>
        )}

        {/* Read before you start */}
        {(rb.title || paragraphs.length > 0) && (
          <Card elevation="md" className="border-secondary/30 bg-secondary/10">
            <View className="flex-row items-start gap-3 p-5">
              <View
                className="h-11 w-11 items-center justify-center rounded-2xl bg-secondary shadow-gold"
                style={theme.shadow.gold}
              >
                <Ionicons name="book" size={20} color={colors.text} />
              </View>
              <View className="flex-1 min-w-0">
                <Text className="text-base font-semibold text-foreground">
                  {rb.title ?? 'Så fungerar kapitlet'}
                </Text>
                <View className="mt-2 gap-2">
                  {paragraphs.map((p, i) => (
                    <Text key={i} className="text-sm leading-relaxed text-muted-foreground">
                      {p}
                    </Text>
                  ))}
                </View>
              </View>
            </View>
          </Card>
        )}

        {/* Subtopics */}
        {subtopics.map((sub, index) => {
          const isLocked = isFreeTier && index > 0;
          const isPassed = passedSubs.has(index);
          const m = META[index % META.length];
          return (
            <Pressable
              key={index}
              onPress={() => openChapter(index, isLocked)}
            >
              <Card elevation={isLocked ? 'sm' : 'lg'} className={isLocked ? 'opacity-70' : ''}>
                <View className="flex-row items-start gap-3 p-4">
                  <View
                    className={`h-11 w-11 items-center justify-center rounded-2xl ${
                      isLocked
                        ? 'bg-muted'
                        : isPassed
                          ? 'bg-[#16a34a]'
                          : 'bg-primary shadow-button'
                    }`}
                    style={!isLocked ? theme.shadow.button : undefined}
                  >
                    {isLocked ? (
                      <Ionicons name="lock-closed" size={18} color={colors.textMuted} />
                    ) : isPassed ? (
                      <Ionicons name="checkmark" size={20} color="#fff" />
                    ) : (
                      <Text className="text-base font-semibold text-primary-foreground">
                        {index + 1}
                      </Text>
                    )}
                  </View>
                  <View className="flex-1 min-w-0">
                    <View className="flex-row items-center gap-2 flex-wrap">
                      <Text className="text-base font-semibold text-foreground">
                        {sub}
                      </Text>
                      {isPassed && <Badge variant="success">Klarad</Badge>}
                    </View>
                    <View className="mt-2 flex-row items-center gap-4">
                      <Text className="text-xs text-muted-foreground">
                        {m.duration}
                      </Text>
                      <Text className="text-xs text-muted-foreground">
                        {m.pages} sidor
                      </Text>
                    </View>
                  </View>
                  <Button
                    size="sm"
                    variant={isLocked ? 'outline' : 'default'}
                    onPress={() => openChapter(index, isLocked)}
                  >
                    {isLocked ? (t.locked ?? studyT.locked) : 'Starta'}
                  </Button>
                </View>
              </Card>
            </Pressable>
          );
        })}

        {/* Locked CTA */}
        {isFreeTier && subtopics.length > 1 && (
          <Card className="border-secondary/40 bg-secondary/10">
            <View className="p-5 gap-2">
              <Text className="text-base font-semibold text-foreground">
                {!user ? 'Lås upp alla kapitel' : 'Uppgradera till Premium'}
              </Text>
              <Text className="text-sm leading-relaxed text-muted-foreground">
                {!user
                  ? 'Registrera dig eller logga in för att fortsätta läsa nästa kapitel.'
                  : 'Få obegränsad tillgång till alla kapitel, quiz och språkstöd.'}
              </Text>
              <View className="mt-3 flex-row gap-2">
                {!user ? (
                  <>
                    <Button size="sm" onPress={() => router.push('/(auth)/login?mode=register')}>
                      Registrera
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onPress={() => router.push('/(auth)/login')}
                    >
                      Logga in
                    </Button>
                  </>
                ) : (
                  <Button size="sm" variant="hero" onPress={() => router.push('/(tabs)/profile')}>
                    Uppgradera prisplan
                  </Button>
                )}
              </View>
            </View>
          </Card>
        )}

        {/* Quiz CTA */}
        {subtopics.length > 0 && (
          <Card elevation="md" className="border-primary/20 bg-primary/5">
            <View className="flex-row items-center gap-3 p-5">
              <View
                className="h-12 w-12 items-center justify-center rounded-2xl bg-primary shadow-button"
                style={theme.shadow.button}
              >
                <Ionicons name="sparkles" size={22} color="#fff" />
              </View>
              <View className="flex-1 min-w-0">
                <Text className="text-base font-semibold text-foreground">
                  Quiz – {topic.title}
                </Text>
                <Text className="text-sm text-muted-foreground">
                  Testa dina kunskaper från del 1
                </Text>
              </View>
              <Button
                size="sm"
                variant={isFreeTier ? 'outline' : 'default'}
                onPress={() =>
                  isFreeTier
                    ? setShowUpgradeModal(true)
                    : router.push(`/society-topics/${topicId}/quiz/0`)
                }
              >
                {isFreeTier ? (t.locked ?? studyT.locked) : 'Starta quiz'}
              </Button>
            </View>
          </Card>
        )}
      </ScrollView>

      <UpgradeModal
        visible={showUpgradeModal}
        title={studyT.upgradeToUnlock}
        message={!user ? studyT.upgradeGuestMessage : studyT.upgradeRequired}
        upgradeLabel={studyT.upgrade}
        cancelLabel={ui.common.cancel}
        guestMode={!user}
        registerLabel={studyT.register}
        loginLabel={studyT.login}
        onUpgrade={goToUpgrade}
        onRegister={goToRegister}
        onLogin={goToLogin}
        onClose={closeUpgradeModal}
      />
    </Screen>
  );
}

function Pill({
  icon,
  text,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  text: string;
}) {
  return (
    <View
      className="flex-row items-center gap-2 rounded-full border border-border/50 bg-card px-3 py-1.5 shadow-card"
      style={theme.shadow.sm}
    >
      <Ionicons name={icon} size={14} color={colors.primary} />
      <Text className="text-sm font-medium text-foreground">{text}</Text>
    </View>
  );
}
