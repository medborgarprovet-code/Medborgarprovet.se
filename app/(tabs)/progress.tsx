import { useEffect, useState } from 'react';
import { ScrollView, View, Text, ActivityIndicator, Platform } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Screen, Card, Badge, Button, Progress as ProgressBar } from '@/components/kit';
import { WebPageHeader } from '@/components/web/WebPageHeader';
import { useAuth } from '@/providers/AuthProvider';
import { useLanguage } from '@/providers/I18nProvider';
import { supabase } from '@/lib/supabase';
import { colors } from '@/theme';

interface QuizResult {
  id: string;
  subject: string;
  topic: string;
  correct_answers: number;
  total_questions: number;
  score_percentage: number;
  completed_at: string;
  chapter_id: string | null;
}

const DEFAULT_T = {
  title: 'Dina framsteg',
  subtitle: 'Följ din utveckling och se hur du förbättras över tid',
  noResults: 'Du har inte gjort några övningar ännu',
  startPractice: 'Börja öva',
  totalAttempts: 'Totala försök',
  avgScore: 'Snittpoäng',
  bestScore: 'Bästa resultat',
  lastActivity: 'Senaste aktivitet',
  perSubject: 'Resultat per ämne',
  overTime: 'Utveckling över tid',
  attempts: 'Försök',
  perChapter: 'Resultat per kapitel',
  bestResult: 'Bäst',
};

export default function ProgressScreen() {
  const { user, loading } = useAuth();
  const { translations } = useLanguage();
  const t = { ...DEFAULT_T, ...(translations.progress ?? {}) };

  const [results, setResults] = useState<QuizResult[]>([]);
  const [loadingResults, setLoadingResults] = useState(true);

  useEffect(() => {
    if (!user) return;
    supabase
      .from('quiz_results')
      .select('*')
      .order('completed_at', { ascending: true })
      .then(({ data }) => {
        setResults((data ?? []) as QuizResult[]);
        setLoadingResults(false);
      });
  }, [user]);

  if (loading || (user && loadingResults)) {
    return (
      <Screen>
        <View className="flex-1 items-center justify-center">
          <ActivityIndicator color={colors.primary} />
        </View>
      </Screen>
    );
  }

  if (!user) {
    return (
      <Screen>
        <View className="flex-1 items-center justify-center gap-4 px-8">
          <Ionicons name="stats-chart" size={48} color={colors.textMuted} />
          <Text className="text-center text-lg text-muted-foreground">
            Logga in för att se dina framsteg.
          </Text>
          <Button onPress={() => router.push('/(auth)/login')}>Logga in</Button>
        </View>
      </Screen>
    );
  }

  const overallAvg = results.length
    ? Math.round(
        results.reduce((s, r) => s + Number(r.score_percentage), 0) / results.length,
      )
    : 0;
  const bestOverall = results.length
    ? Math.round(Math.max(...results.map((r) => Number(r.score_percentage))))
    : 0;
  const lastDate = results.length
    ? new Date(results[results.length - 1].completed_at).toLocaleDateString('sv-SE', {
        month: 'short',
        day: 'numeric',
      })
    : '-';

  const subjectGroups: Record<string, QuizResult[]> = {};
  results.forEach((r) => {
    (subjectGroups[r.subject] ??= []).push(r);
  });
  const subjectStats = Object.entries(subjectGroups).map(([subject, items]) => ({
    subject,
    avgScore: Math.round(
      items.reduce((sum, i) => sum + Number(i.score_percentage), 0) / items.length,
    ),
    totalAttempts: items.length,
  }));

  const chapterGroups: Record<string, QuizResult[]> = {};
  results.forEach((r) => {
    if (!r.chapter_id) return;
    (chapterGroups[r.chapter_id] ??= []).push(r);
  });
  const chapterProgress = Object.entries(chapterGroups)
    .map(([chapterId, items]) => ({
      chapterId,
      topic: items[0].topic,
      subject: items[0].subject,
      bestScore: Math.round(Math.max(...items.map((i) => Number(i.score_percentage)))),
      attempts: items.length,
      lastAttempt: items[items.length - 1].completed_at,
    }))
    .sort(
      (a, b) =>
        new Date(b.lastAttempt).getTime() - new Date(a.lastAttempt).getTime(),
    );

  const timeline = results.slice(-12).map((r) => ({
    date: new Date(r.completed_at).toLocaleDateString('sv-SE', {
      month: 'short',
      day: 'numeric',
    }),
    score: Number(r.score_percentage),
  }));

  return (
    <Screen edges={['top']}>
      {Platform.OS === 'web' ? (
        <WebPageHeader title={t.title} subtitle={t.subtitle} />
      ) : (
        <View className="px-4 pt-2">
          <Text className="text-2xl font-bold text-foreground">{t.title}</Text>
          <Text className="mt-1 text-sm text-muted-foreground">{t.subtitle}</Text>
        </View>
      )}

      <ScrollView contentContainerClassName="pb-12 gap-4">
        {results.length === 0 ? (
          <Card>
            <View className="items-center gap-4 py-16">
              <Ionicons name="book-outline" size={56} color={colors.textMuted} />
              <Text className="text-lg text-muted-foreground">{t.noResults}</Text>
              <Button onPress={() => router.push('/')}>{t.startPractice}</Button>
            </View>
          </Card>
        ) : (
          <>
            <View className="flex-row flex-wrap gap-3 lg:gap-4">
              <StatCard icon="locate" value={`${overallAvg}%`} label={t.avgScore} wide />
              <StatCard icon="book" value={String(results.length)} label={t.totalAttempts} wide />
              <StatCard icon="trending-up" value={`${bestOverall}%`} label={t.bestScore} wide />
              <StatCard icon="calendar" value={lastDate} label={t.lastActivity} wide />
            </View>

            <Card>
              <View className="p-5 gap-5">
                <Text className="text-lg font-semibold text-foreground">{t.perSubject}</Text>
                {subjectStats.map((stat) => (
                  <View key={stat.subject} className="gap-2">
                    <View className="flex-row items-center justify-between">
                      <Text className="flex-1 font-medium text-foreground">
                        {stat.subject}
                      </Text>
                      <View className="flex-row items-center gap-2">
                        <Badge variant="secondary">
                          {`${stat.totalAttempts} ${t.attempts}`}
                        </Badge>
                        <Badge variant="outline">{`${stat.avgScore}%`}</Badge>
                      </View>
                    </View>
                    <ProgressBar value={stat.avgScore} />
                  </View>
                ))}
              </View>
            </Card>

            {chapterProgress.length > 0 && (
              <Card>
                <View className="p-5 gap-4">
                  <Text className="text-lg font-semibold text-foreground">
                    {t.perChapter}
                  </Text>
                  {chapterProgress.map((cp) => (
                    <View key={cp.chapterId} className="gap-2">
                      <View className="flex-row items-center justify-between gap-2">
                        <View className="flex-1 min-w-0">
                          <Text numberOfLines={1} className="font-medium text-foreground">
                            {cp.topic}
                          </Text>
                          <Text className="text-xs text-muted-foreground">{cp.subject}</Text>
                        </View>
                        <Badge variant="outline">{`${t.bestResult}: ${cp.bestScore}%`}</Badge>
                      </View>
                      <ProgressBar value={cp.bestScore} />
                    </View>
                  ))}
                </View>
              </Card>
            )}

            {timeline.length > 1 && (
              <Card>
                <View className="p-5">
                  <Text className="mb-4 text-lg font-semibold text-foreground">
                    {t.overTime}
                  </Text>
                  <View className="h-44 flex-row items-end gap-2">
                    {timeline.map((point, i) => (
                      <View key={i} className="flex-1 items-center gap-1">
                        <View className="w-full flex-1 justify-end">
                          <View
                            className="w-full rounded-t-md bg-primary"
                            style={{ height: `${Math.max(point.score, 2)}%` }}
                          />
                        </View>
                        <Text className="text-[9px] text-muted-foreground" numberOfLines={1}>
                          {point.score}%
                        </Text>
                        <Text className="text-[8px] text-muted-foreground" numberOfLines={1}>
                          {point.date}
                        </Text>
                      </View>
                    ))}
                  </View>
                </View>
              </Card>
            )}
          </>
        )}
      </ScrollView>
    </Screen>
  );
}

function StatCard({
  icon,
  value,
  label,
  wide,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  value: string;
  label: string;
  wide?: boolean;
}) {
  if (Platform.OS === 'web' && wide) {
    return (
      <View className="web-stat-tile min-w-[140px] flex-1 px-5 py-5">
        <Text className="text-2xl font-bold text-foreground">{value}</Text>
        <Text className="mt-0.5 text-sm text-muted-foreground">{label}</Text>
      </View>
    );
  }

  return (
    <Card className="min-w-[45%] flex-1">
      <View className="items-center gap-1 py-5">
        <Ionicons name={icon} size={26} color={colors.primary} />
        <Text className="text-2xl font-bold text-foreground">{value}</Text>
        <Text className="text-xs text-muted-foreground">{label}</Text>
      </View>
    </Card>
  );
}
