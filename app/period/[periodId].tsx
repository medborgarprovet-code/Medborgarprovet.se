import { useState } from 'react';
import { ScrollView, View, Text, Pressable } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Screen, TopBar, Card, Badge, Button, Progress } from '@/components/kit';
import { UpgradeModal } from '@/components/study/UpgradeModal';
import { useAuth } from '@/providers/AuthProvider';
import { useLanguage } from '@/providers/I18nProvider';
import { colors } from '@/theme';

const TOPIC_META: Record<string, { duration: string; lockedFree: boolean; progress: number }> = {
  'ice-age': { duration: '45min', lockedFree: false, progress: 75 },
  'stone-age': { duration: '50min', lockedFree: true, progress: 45 },
  'bronze-age': { duration: '40min', lockedFree: true, progress: 20 },
  'iron-age': { duration: '55min', lockedFree: true, progress: 10 },
  'viking-age': { duration: '60min', lockedFree: true, progress: 0 },
};

export default function PeriodTopicsScreen() {
  const { periodId } = useLocalSearchParams<{ periodId: string }>();
  const { user } = useAuth();
  const { study: t, ui } = useLanguage();
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const isFreeTier = !user;

  const period = periodId ? (t.periods as any)?.[periodId] : null;

  if (!period) {
    return (
      <Screen>
        <TopBar title={t.back} onBack={() => router.push('/history-periods')} />
        <View className="flex-1 items-center justify-center">
          <Text className="text-muted-foreground">Period not found</Text>
        </View>
      </Screen>
    );
  }

  const topics = Object.entries(period.topics).map(([id, data]: [string, any]) => {
    const meta = TOPIC_META[id] ?? { duration: '45min', lockedFree: true, progress: 0 };
    return {
      id,
      title: data.title,
      description: data.description,
      parts: data.parts ?? [],
      duration: meta.duration,
      isLocked: meta.lockedFree && isFreeTier,
      progress: isFreeTier && meta.lockedFree ? 0 : meta.progress,
    };
  });

  const openTopic = (topic: (typeof topics)[number]) => {
    if (topic.isLocked) {
      setShowUpgradeModal(true);
      return;
    }
    router.push(`/topic/${periodId}/${topic.id}`);
  };

  return (
    <Screen>
      <TopBar
        title={period.title}
        subtitle={period.description}
        onBack={() => router.push('/history-periods')}
      />
      <ScrollView contentContainerClassName="p-4 gap-3 pb-12">
        <View className="mb-1">
          <Text className="text-xl font-bold text-foreground">
            {t.periodTopics.chooseTimePeriod}
          </Text>
          <Text className="mt-1 text-muted-foreground">
            {isFreeTier ? t.periodTopics.descFree : t.periodTopics.descPremium}
          </Text>
        </View>

        {topics.map((topic) => (
          <Pressable key={topic.id} onPress={() => openTopic(topic)}>
            <Card className={topic.isLocked ? 'opacity-60' : ''}>
              <View className="p-4">
                <View className="flex-row items-start justify-between">
                  <Text className="flex-1 text-lg font-semibold text-foreground">
                    {topic.title}
                  </Text>
                  {!topic.isLocked && <Badge variant="secondary">{t.free}</Badge>}
                </View>
                <Text numberOfLines={2} className="mt-1 text-sm text-muted-foreground">
                  {topic.isLocked ? t.upgradeRequired : topic.description}
                </Text>

                <View className="mt-3 flex-row items-center gap-4">
                  <View className="flex-row items-center gap-1">
                    <Ionicons name="book" size={14} color={colors.textMuted} />
                    <Text className="text-sm text-muted-foreground">
                      {topic.parts.length} {t.chapters}
                    </Text>
                  </View>
                  <View className="flex-row items-center gap-1">
                    <Ionicons name="time" size={14} color={colors.textMuted} />
                    <Text className="text-sm text-muted-foreground">
                      {topic.duration}
                    </Text>
                  </View>
                </View>

                <View className="mt-3 gap-1.5">
                  <Text className="text-xs text-muted-foreground">
                    {t.progress} {topic.progress}%
                  </Text>
                  <Progress value={topic.progress} />
                </View>

                <Button
                  className="mt-3 w-full"
                  variant={topic.isLocked ? 'outline' : 'default'}
                  onPress={() => openTopic(topic)}
                >
                  {topic.isLocked ? t.upgradeToUnlock : t.startStudying}
                </Button>
              </View>
            </Card>
          </Pressable>
        ))}
      </ScrollView>

      <UpgradeModal
        visible={showUpgradeModal}
        title={t.upgradeToUnlock}
        message={!user ? t.upgradeGuestMessage : t.upgradeRequired}
        upgradeLabel={t.upgrade}
        cancelLabel={ui.common.cancel}
        guestMode={!user}
        registerLabel={t.register}
        loginLabel={t.login}
        onUpgrade={() => {
          setShowUpgradeModal(false);
          router.push('/(tabs)/profile');
        }}
        onRegister={() => {
          setShowUpgradeModal(false);
          router.push('/(auth)/login?mode=register');
        }}
        onLogin={() => {
          setShowUpgradeModal(false);
          router.push('/(auth)/login');
        }}
        onClose={() => setShowUpgradeModal(false)}
      />
    </Screen>
  );
}
