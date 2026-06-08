import { useState } from 'react';
import { ScrollView, View, Text, Pressable } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Screen, TopBar, Card, Badge } from '@/components/kit';
import { UpgradeModal } from '@/components/study/UpgradeModal';
import { useAuth } from '@/providers/AuthProvider';
import { useSubscription } from '@/providers/SubscriptionProvider';
import { useLanguage } from '@/providers/I18nProvider';
import { colors } from '@/theme';

type TopicMeta = {
  id: string;
  icon: keyof typeof Ionicons.glyphMap;
  tint: string;
  parts: number;
  duration: string;
};

const TOPICS: TopicMeta[] = [
  { id: 'landet-sverige', icon: 'flag', tint: '#2563eb', parts: 4, duration: '1h 30min' },
  { id: 'demokratiska-systemet', icon: 'people-circle', tint: '#16a34a', parts: 4, duration: '1h 30min' },
  { id: 'sa-styrs-sverige', icon: 'business', tint: '#d97706', parts: 4, duration: '1h 30min' },
  { id: 'politiska-val-partier', icon: 'people', tint: '#db2777', parts: 4, duration: '1h 30min' },
  { id: 'lag-och-ratt', icon: 'hammer', tint: '#4f46e5', parts: 4, duration: '1h 30min' },
  { id: 'mediernas-roll', icon: 'newspaper', tint: '#7c3aed', parts: 3, duration: '1h 15min' },
  { id: 'manskliga-rattigheter', icon: 'heart-circle', tint: '#dc2626', parts: 4, duration: '1h 30min' },
  { id: 'arbetsmarknad-privatekonomi', icon: 'briefcase', tint: '#059669', parts: 5, duration: '2h 0min' },
  { id: 'valfardssamhallet', icon: 'heart', tint: '#e11d48', parts: 4, duration: '1h 30min' },
  { id: 'moderna-historia', icon: 'time', tint: '#ea580c', parts: 4, duration: '1h 30min' },
  { id: 'sverige-omvarlden', icon: 'globe', tint: '#0891b2', parts: 4, duration: '1h 30min' },
  { id: 'sekular-mangreligios', icon: 'library', tint: '#7c3aed', parts: 3, duration: '1h 15min' },
  { id: 'traditioner-hogtider', icon: 'gift', tint: '#ca8a04', parts: 4, duration: '1h 30min' },
];

export default function SocietyTopicsScreen() {
  const { user } = useAuth();
  const { isPremium } = useSubscription();
  const { translations, study: studyT, ui } = useLanguage();
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const t = translations.societyTopicsPage ?? {};
  const isFreeTier = !user || !isPremium;

  const openTopic = (topicId: string, isLocked: boolean) => {
    if (isLocked) {
      setShowUpgradeModal(true);
      return;
    }
    router.push(`/society-topics/${topicId}`);
  };

  return (
    <Screen>
      <TopBar
        title={t.title ?? 'Samhälle och politik'}
        subtitle={t.subtitle ?? 'Välj ett kapitel att studera'}
        onBack={() => router.push('/subject-selection')}
      />
      <ScrollView contentContainerClassName="p-4 gap-3 pb-12">
        {TOPICS.map((topic, index) => {
          const isFirst = index === 0;
          const isLocked = isFreeTier && !isFirst;
          const tr = t.topics?.[topic.id] ?? { title: topic.id, description: '' };
          return (
            <Pressable
              key={topic.id}
              onPress={() => openTopic(topic.id, isLocked)}
            >
              <Card className={isLocked ? 'opacity-60' : ''}>
                <View className="flex-row items-start gap-3 p-4">
                  <View
                    className="h-11 w-11 items-center justify-center rounded-xl"
                    style={{ backgroundColor: `${topic.tint}1a` }}
                  >
                    <Ionicons name={topic.icon} size={22} color={topic.tint} />
                  </View>
                  <View className="flex-1 min-w-0">
                    <View className="flex-row items-center gap-2 flex-wrap">
                      <Text className="text-base font-semibold text-foreground">
                        {tr.title}
                      </Text>
                      {isLocked && (
                        <Ionicons name="lock-closed" size={14} color={colors.textMuted} />
                      )}
                      {isFreeTier && isFirst && (
                        <Badge variant="secondary">{t.free ?? 'Gratis'}</Badge>
                      )}
                    </View>
                    <Text
                      numberOfLines={2}
                      className="mt-1 text-sm text-muted-foreground"
                    >
                      {isLocked
                        ? t.upgradeRequired ?? 'Uppgradera för att låsa upp'
                        : tr.description}
                    </Text>
                    <View className="mt-3 flex-row items-center justify-between">
                      <Text className="text-xs text-muted-foreground">
                        {isLocked
                          ? t.locked ?? 'Låst'
                          : `${topic.parts} ${t.parts ?? 'delar'}`}
                      </Text>
                      {!isLocked && (
                        <Text className="text-xs text-muted-foreground">
                          {topic.duration}
                        </Text>
                      )}
                    </View>
                  </View>
                </View>
              </Card>
            </Pressable>
          );
        })}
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
