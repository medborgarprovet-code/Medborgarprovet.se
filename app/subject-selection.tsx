import { useEffect, useState } from 'react';
import { ScrollView, View, Text, Pressable } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Screen, TopBar, Card, Badge, Button, Progress } from '@/components/kit';
import { useAuth } from '@/providers/AuthProvider';
import { useSubscription } from '@/providers/SubscriptionProvider';
import { useLanguage } from '@/providers/I18nProvider';
import { useStudyProgress } from '@/hooks/useStudyProgress';
import { getReadCount } from '@/lib/studyProgress';
import { supabase } from '@/lib/supabase';
import { SOCIETY_TOPICS } from '@/data/societyTopicsMeta';
import { colors } from '@/theme';

export default function SubjectSelectionScreen() {
  const { user } = useAuth();
  const { isPremium } = useSubscription();
  const { translations } = useLanguage();
  useStudyProgress(); // re-render when reading progress changes
  const [quizMap, setQuizMap] = useState<Record<string, number>>({});

  const t = translations.societyTopicsPage ?? {};
  const isFreeTier = !user || !isPremium;

  useEffect(() => {
    if (!user) {
      setQuizMap({});
      return;
    }
    (async () => {
      const { data } = await supabase
        .from('quiz_results')
        .select('topic, score_percentage');
      if (!data) return;
      const best: Record<string, number> = {};
      data.forEach((r: any) => {
        const key = String(r.topic ?? '').trim();
        const score = Number(r.score_percentage) || 0;
        if (!(key in best) || score > best[key]) best[key] = score;
      });
      setQuizMap(best);
    })();
  }, [user]);

  return (
    <Screen>
      <TopBar
        title={translations.chooseSubject ?? 'Välj ämne'}
        subtitle={translations.whichSubject}
        onBack={() => router.replace('/(tabs)')}
      />
      <ScrollView contentContainerClassName="p-4 gap-3 pb-12">
        <Text className="mb-1 text-center text-muted-foreground">
          {user
            ? isPremium
              ? translations.premiumUserDesc
              : translations.standardUserDesc
            : translations.freeUserDesc}
        </Text>

        {SOCIETY_TOPICS.map((topic, index) => {
          const isLocked = isFreeTier && index > 0;
          const tt =
            t.topics?.[topic.id] ?? { title: topic.id, description: '', subtopics: [] };
          const subCount = tt.subtopics?.length ?? 0;
          const readCount = getReadCount(topic.id);
          const readPct =
            subCount > 0 ? Math.min(100, Math.round((readCount / subCount) * 100)) : 0;
          const quizPct = Math.round(quizMap[tt.title] ?? 0);
          const totalPct = Math.round((readPct + quizPct) / 2);

          return (
            <Pressable
              key={topic.id}
              disabled={isLocked}
              onPress={() => router.push(`/society-topics/${topic.id}`)}
            >
              <Card className={`border-2 ${isLocked ? 'opacity-60' : ''}`}>
                <View className="p-4">
                  <View className="flex-row items-start gap-3">
                    <View
                      className="h-12 w-12 items-center justify-center rounded-full"
                      style={{ backgroundColor: `${topic.tint}1a` }}
                    >
                      <Ionicons name={topic.icon} size={24} color={topic.tint} />
                    </View>
                    <View className="flex-1 min-w-0">
                      <View className="flex-row items-center gap-2 flex-wrap">
                        <Text className="text-base font-semibold text-foreground">
                          {tt.title}
                        </Text>
                        {isLocked && (
                          <Ionicons name="lock-closed" size={14} color={colors.textMuted} />
                        )}
                        {isFreeTier && index === 0 && (
                          <Badge variant="secondary">{t.free ?? 'Gratis'}</Badge>
                        )}
                      </View>
                      <Text numberOfLines={2} className="mt-1 text-sm text-muted-foreground">
                        {isLocked
                          ? t.upgradeRequired ?? 'Uppgradera för att låsa upp'
                          : tt.description}
                      </Text>
                    </View>
                  </View>

                  {!isLocked && user && (
                    <View className="mt-3 gap-1.5">
                      <View className="flex-row items-center justify-between">
                        <Text className="text-xs text-muted-foreground">
                          {translations.progress?.title ?? 'Framsteg'}
                        </Text>
                        <Text className="text-xs font-semibold text-foreground">
                          {totalPct}%
                        </Text>
                      </View>
                      <Progress
                        value={totalPct}
                        barClassName={totalPct >= 100 ? 'bg-primary' : 'bg-secondary'}
                      />
                    </View>
                  )}

                  <Button
                    className="mt-3 w-full"
                    disabled={isLocked}
                    onPress={() => router.push(`/society-topics/${topic.id}`)}
                  >
                    {isLocked
                      ? t.locked ?? 'Låst'
                      : translations.startPractice ?? 'Börja öva'}
                  </Button>
                </View>
              </Card>
            </Pressable>
          );
        })}

        <Card className="mt-2 bg-muted/50">
          <View className="p-5">
            <Text className="mb-1 font-semibold text-foreground">
              {translations.tipsTitle}
            </Text>
            <Text className="text-sm text-muted-foreground">{translations.tipsDesc}</Text>
          </View>
        </Card>
      </ScrollView>
    </Screen>
  );
}
