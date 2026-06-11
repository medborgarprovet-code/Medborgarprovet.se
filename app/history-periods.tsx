import { ScrollView, View, Text, Pressable } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Screen, TopBar, Card, Badge, Button, Progress } from '@/components/kit';
import { useAuth } from '@/providers/AuthProvider';
import { useLanguage } from '@/providers/I18nProvider';
import { colors } from '@/theme';

type PeriodMeta = {
  id: string;
  icon: keyof typeof Ionicons.glyphMap;
  tint: string;
  progress: number;
};

const PERIODS: PeriodMeta[] = [
  { id: 'prehistoric-early', icon: 'document-text', tint: '#d97706', progress: 25 },
  { id: 'medieval-empire', icon: 'ribbon', tint: '#7c3aed', progress: 60 },
  { id: 'modern-era', icon: 'book', tint: '#2563eb', progress: 10 },
];

const FALLBACKS: Record<string, { title: string; topics: { id: string; title: string }[] }> = {
  'prehistoric-early': {
    title: 'Förhistoria och tidiga epoker',
    topics: [
      { id: 'ice-age', title: 'Istid' },
      { id: 'stone-age', title: 'Stenåldern' },
      { id: 'bronze-age', title: 'Bronsåldern' },
      { id: 'iron-age', title: 'Järnåldern' },
      { id: 'viking-age', title: 'Vikingatiden' },
    ],
  },
  'medieval-empire': {
    title: 'Medeltiden till stormaktstiden',
    topics: [
      { id: 'medieval', title: 'Formandet av riket' },
      { id: 'great-power', title: 'Stormaktstiden' },
    ],
  },
  'modern-era': {
    title: 'Nya Tiden till modern tid',
    topics: [
      { id: 'freedom-era', title: 'Frihetstiden och Gustavianska tiden' },
      { id: '1800s', title: '1800-talet' },
      { id: 'modern', title: 'Modern tid' },
    ],
  },
};

export default function HistoryPeriodsScreen() {
  const { user } = useAuth();
  const { study: t } = useLanguage();
  const isFreeTier = !user;

  return (
    <Screen>
      <TopBar
        title={t.history.title}
        subtitle={t.history.subtitle}
        onBack={() => router.push('/subject-selection')}
      />
      <ScrollView contentContainerClassName="p-4 gap-4 pb-12">
        {PERIODS.map((period) => {
          const periodTrans = (t.periods as any)?.[period.id];
          const fallback = FALLBACKS[period.id];
          const title = periodTrans?.title ?? fallback.title;
          const topics = fallback.topics.map((fb) => ({
            id: fb.id,
            title: periodTrans?.topics?.[fb.id]?.title ?? fb.title,
          }));
          return (
            <Card key={period.id}>
              <View className="p-5">
                <View className="flex-row items-center gap-4">
                  <View
                    className="h-12 w-12 items-center justify-center rounded-lg"
                    style={{ backgroundColor: `${period.tint}1a` }}
                  >
                    <Ionicons name={period.icon} size={24} color={period.tint} />
                  </View>
                  <View className="flex-1 min-w-0">
                    <Text className="text-lg font-semibold text-foreground">
                      {title}
                    </Text>
                    <Text numberOfLines={2} className="mt-1 text-sm text-muted-foreground">
                      {t.history.contains(
                        topics.length,
                        topics.map((tp) => tp.title).join(', '),
                      )}
                    </Text>
                  </View>
                </View>

                <View className="mt-4 gap-2">
                  {topics.map((topic, index) => {
                    const isLocked = isFreeTier && index > 0;
                    return (
                      <Pressable
                        key={topic.id}
                        disabled={isLocked}
                        onPress={() =>
                          router.push(`/topic/${period.id}/${topic.id}`)
                        }
                        className={`flex-row items-center justify-between rounded-lg border border-border bg-muted/40 p-3 ${
                          isLocked ? 'opacity-60' : ''
                        }`}
                      >
                        <Text className="flex-1 text-sm font-medium text-foreground">
                          {topic.title}
                        </Text>
                        {isLocked ? (
                          <Ionicons name="lock-closed" size={14} color={colors.textMuted} />
                        ) : index === 0 && isFreeTier ? (
                          <Badge variant="secondary">{t.free}</Badge>
                        ) : null}
                      </Pressable>
                    );
                  })}
                </View>

                <View className="mt-4 flex-row items-center gap-3">
                  <View className="flex-1">
                    <Text className="mb-1 text-xs text-muted-foreground">
                      {t.progress} {period.progress}%
                    </Text>
                    <Progress value={period.progress} />
                  </View>
                  <Button onPress={() => router.push(`/period/${period.id}`)}>
                    {t.history.selectEpoch}
                  </Button>
                </View>
              </View>
            </Card>
          );
        })}
      </ScrollView>
    </Screen>
  );
}
