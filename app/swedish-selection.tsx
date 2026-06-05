import { useState } from 'react';
import { ScrollView, View, Text, Pressable } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Screen, TopBar, Card, Button } from '@/components/kit';
import { ComingSoonModal } from '@/components/study/ComingSoonModal';
import { useLanguage } from '@/providers/I18nProvider';

type SwedishCategoryId = 'lasforstaelse' | 'horforstaelse';

export default function SwedishSelectionScreen() {
  const { study: t, ui } = useLanguage();
  const [soonCategory, setSoonCategory] = useState<SwedishCategoryId | null>(null);

  const categories: Array<{
    id: SwedishCategoryId;
    title: string;
    description: string;
    icon: 'book' | 'headset';
    tint: string;
    comingSoonMessage: string;
  }> = [
    {
      id: 'lasforstaelse',
      title: t.swedish.readingTitle,
      description: t.swedish.readingDesc,
      icon: 'book',
      tint: '#d97706',
      comingSoonMessage: t.swedish.readingComingSoon,
    },
    {
      id: 'horforstaelse',
      title: t.swedish.listeningTitle,
      description: t.swedish.listeningDesc,
      icon: 'headset',
      tint: '#7c3aed',
      comingSoonMessage: t.swedish.listeningComingSoon,
    },
  ];

  const activeCategory = soonCategory
    ? categories.find((cat) => cat.id === soonCategory)
    : null;

  return (
    <Screen>
      <TopBar
        title={t.swedish.title}
        onBack={() => router.replace('/(tabs)/study')}
      />
      <ScrollView contentContainerClassName="p-4 gap-6 pb-12">
        <View className="items-center gap-1">
          <Text className="text-2xl font-bold text-foreground text-center">
            {t.swedish.chooseCategory}
          </Text>
          <Text className="text-center text-muted-foreground">
            {t.swedish.whatPractice}
          </Text>
        </View>
        <View className="gap-4">
          {categories.map((cat) => (
            <Pressable key={cat.id} onPress={() => setSoonCategory(cat.id)}>
              <Card className="border-2">
                <View className="items-center gap-4 p-6">
                  <View className="self-end rounded-full border border-secondary bg-secondary/20 px-2.5 py-0.5">
                    <Text className="text-xs font-semibold text-secondary-foreground">
                      {t.comingSoon}
                    </Text>
                  </View>
                  <View
                    className="h-20 w-20 items-center justify-center rounded-full"
                    style={{ backgroundColor: `${cat.tint}1a` }}
                  >
                    <Ionicons name={cat.icon} size={40} color={cat.tint} />
                  </View>
                  <View className="items-center">
                    <Text className="text-xl font-semibold text-foreground">
                      {cat.title}
                    </Text>
                    <Text className="mt-2 text-center text-sm text-muted-foreground">
                      {cat.description}
                    </Text>
                  </View>
                  <Button
                    className="w-full"
                    onPress={() => setSoonCategory(cat.id)}
                  >
                    {t.startPractice}
                  </Button>
                </View>
              </Card>
            </Pressable>
          ))}
        </View>
      </ScrollView>

      {activeCategory ? (
        <ComingSoonModal
          visible
          title={t.comingSoon}
          message={activeCategory.comingSoonMessage}
          icon={activeCategory.icon}
          iconTint={activeCategory.tint}
          okLabel={ui.common.confirm}
          onClose={() => setSoonCategory(null)}
        />
      ) : null}
    </Screen>
  );
}
