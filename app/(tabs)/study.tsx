import { View, Text, Pressable, Platform } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Screen, Card, Button } from '@/components/kit';
import { WebPageHeader } from '@/components/web/WebPageHeader';
import { WebCategoryCard } from '@/components/web/WebCategoryCard';
import { useLanguage } from '@/providers/I18nProvider';
import { SOCIETY_TOPICS } from '@/data/societyTopicsMeta';

const WEB_GRID_MAX = 880;

export default function StudyScreen() {
  const { study: t } = useLanguage();

  const categories = [
    {
      id: 'samhallskunskap',
      title: t.category.samhallTitle,
      description: t.category.samhallDesc,
      icon: 'library-outline' as const,
      tint: '#1B6EC2',
      meta: [`${SOCIETY_TOPICS.length} ämnen`, '6 språk', 'Quiz efter varje kapitel'],
      onPress: () => router.push('/subject-selection'),
    },
    {
      id: 'svenska',
      title: t.category.swedishTitle,
      description: t.category.swedishDesc,
      icon: 'language-outline' as const,
      tint: '#059669',
      meta: ['Grammatik', 'Läsförståelse'],
      comingSoon: true,
      onPress: () => router.push('/swedish-selection'),
    },
  ];

  if (Platform.OS === 'web') {
    return (
      <Screen>
        <View className="w-full self-center" style={{ maxWidth: WEB_GRID_MAX }}>
          <WebPageHeader
            eyebrow={t.category.title}
            title={t.category.headline}
            subtitle={t.category.subtitle}
          />

          <View className="flex-row gap-5">
            {categories.map((cat) => (
              <View key={cat.id} className="min-w-0 flex-1">
                <WebCategoryCard
                  tint={cat.tint}
                  title={cat.title}
                  description={cat.description}
                  cta={t.startPractice}
                  icon={cat.icon}
                  meta={cat.meta}
                  comingSoon={cat.comingSoon}
                  onPress={cat.onPress}
                />
              </View>
            ))}
          </View>
        </View>
      </Screen>
    );
  }

  return (
    <Screen>
      <View className="gap-4 pb-12">
        <View className="px-1 pt-2">
          <Text className="text-xs font-semibold uppercase tracking-wider text-primary">
            {t.category.title}
          </Text>
          <Text className="mt-1 text-2xl font-bold text-foreground">{t.category.headline}</Text>
          <Text className="mt-1 text-sm text-muted-foreground">{t.category.subtitle}</Text>
        </View>

        <View className="gap-4">
          {categories.map((cat) => (
            <Pressable
              key={cat.id}
              onPress={cat.comingSoon ? undefined : cat.onPress}
              disabled={cat.comingSoon}
            >
              <Card className="overflow-hidden" elevation="md">
                <View style={{ backgroundColor: `${cat.tint}12` }} className="px-5 pb-5 pt-5">
                  <View className="flex-row items-start justify-between">
                    <View
                      className="h-14 w-14 items-center justify-center rounded-2xl"
                      style={{ backgroundColor: cat.tint }}
                    >
                      <Ionicons name={cat.icon} size={28} color="#fff" />
                    </View>
                    {cat.comingSoon && (
                      <View
                        className="rounded-full bg-card px-3 py-1"
                        style={{ borderWidth: 1, borderColor: `${cat.tint}40` }}
                      >
                        <Text className="text-xs font-semibold" style={{ color: cat.tint }}>
                          Kommer snart
                        </Text>
                      </View>
                    )}
                  </View>
                </View>

                <View className="gap-3 p-5">
                  <Text className="text-xl font-bold text-foreground">{cat.title}</Text>
                  <Text className="text-sm leading-relaxed text-muted-foreground">
                    {cat.description}
                  </Text>

                  <View className="mt-1 gap-2">
                    {cat.meta.map((label) => (
                      <View key={label} className="flex-row items-center gap-2.5">
                        <Ionicons name="checkmark-circle" size={18} color={cat.tint} />
                        <Text className="text-sm font-medium text-foreground/80">{label}</Text>
                      </View>
                    ))}
                  </View>

                  {cat.comingSoon ? (
                    <Button variant="outline" className="mt-2 w-full opacity-70" disabled>
                      Kommer snart
                    </Button>
                  ) : (
                    <Button className="mt-2 w-full" onPress={cat.onPress}>
                      {t.startPractice}
                    </Button>
                  )}
                </View>
              </Card>
            </Pressable>
          ))}
        </View>
      </View>
    </Screen>
  );
}
