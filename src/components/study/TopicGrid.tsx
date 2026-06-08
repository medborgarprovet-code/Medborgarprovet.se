import { useState } from 'react';
import { ScrollView, View, Text, Pressable } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Screen, TopBar, Card, Badge } from '@/components/kit';
import { UpgradeModal } from '@/components/study/UpgradeModal';
import { useAuth } from '@/providers/AuthProvider';
import { useLanguage } from '@/providers/I18nProvider';
import { colors } from '@/theme';

export type GridItem = {
  id: string;
  icon: keyof typeof Ionicons.glyphMap;
  tint: string;
  parts: number;
  duration: string;
};

export function TopicGrid({
  title,
  subtitle,
  back,
  free,
  locked,
  parts,
  upgradeRequired,
  topics,
  items,
  isFreeTier,
  onBack,
  onSelect,
}: {
  title: string;
  subtitle: string;
  back?: () => void;
  free: string;
  locked: string;
  parts: string;
  upgradeRequired: string;
  topics: Record<string, { title: string; description: string }> | undefined;
  items: GridItem[];
  isFreeTier: boolean;
  onBack?: () => void;
  onSelect?: (id: string) => void;
}) {
  const { user } = useAuth();
  const { study: studyT, ui } = useLanguage();
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);

  const handleSelect = (id: string, isLocked: boolean) => {
    if (isLocked) {
      setShowUpgradeModal(true);
      return;
    }
    if (onSelect) {
      onSelect(id);
    }
  };

  return (
    <Screen>
      <TopBar title={title} subtitle={subtitle} onBack={onBack ?? back} />
      <ScrollView contentContainerClassName="p-4 gap-3 pb-12">
        {items.map((topic, index) => {
          const isLocked = isFreeTier && index > 0;
          const tr = topics?.[topic.id] ?? { title: topic.id, description: '' };
          return (
            <Pressable
              key={topic.id}
              onPress={() => handleSelect(topic.id, isLocked)}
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
                        <Ionicons
                          name="lock-closed"
                          size={14}
                          color={colors.textMuted}
                        />
                      )}
                      {isFreeTier && index === 0 && (
                        <Badge variant="secondary">{free}</Badge>
                      )}
                    </View>
                    <Text
                      numberOfLines={2}
                      className="mt-1 text-sm text-muted-foreground"
                    >
                      {isLocked ? upgradeRequired : tr.description}
                    </Text>
                    <View className="mt-3 flex-row items-center justify-between">
                      <Text className="text-xs text-muted-foreground">
                        {isLocked ? locked : `${topic.parts} ${parts}`}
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
        message={!user ? studyT.upgradeGuestMessage : upgradeRequired}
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
