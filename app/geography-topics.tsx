import { router } from 'expo-router';
import { TopicGrid, type GridItem } from '@/components/study/TopicGrid';
import { useAuth } from '@/providers/AuthProvider';
import { useSubscription } from '@/providers/SubscriptionProvider';
import { useLanguage } from '@/providers/I18nProvider';

const ITEMS: GridItem[] = [
  { id: 'geografi', icon: 'map', tint: '#ea580c', parts: 4, duration: '1h 30min' },
  { id: 'sverige-i-varlden', icon: 'globe', tint: '#2563eb', parts: 5, duration: '2h 0min' },
  { id: 'sveriges-landskap', icon: 'triangle', tint: '#16a34a', parts: 6, duration: '2h 30min' },
  { id: 'sveriges-lan', icon: 'location', tint: '#7c3aed', parts: 5, duration: '2h 0min' },
  { id: 'natur-i-sverige', icon: 'leaf', tint: '#059669', parts: 4, duration: '1h 40min' },
  { id: 'sveriges-klimat', icon: 'thermometer', tint: '#0ea5e9', parts: 3, duration: '1h 15min' },
  { id: 'sveriges-naturresurser', icon: 'diamond', tint: '#d97706', parts: 4, duration: '1h 30min' },
  { id: 'sveriges-floder', icon: 'water', tint: '#0891b2', parts: 3, duration: '1h 10min' },
  { id: 'sveriges-befolkning', icon: 'people', tint: '#e11d48', parts: 4, duration: '1h 30min' },
];

export default function GeographyTopicsScreen() {
  const { user } = useAuth();
  const { isPremium } = useSubscription();
  const { translations } = useLanguage();
  const t = translations.geographyTopics ?? {};
  return (
    <TopicGrid
      title={t.title ?? 'Geografi'}
      subtitle={t.subtitle ?? 'Välj ett kapitel att studera'}
      free={t.free ?? 'Gratis'}
      locked={t.locked ?? 'Låst'}
      parts={t.parts ?? 'delar'}
      upgradeRequired={t.upgradeRequired ?? 'Uppgradera för att låsa upp'}
      topics={t.topics}
      items={ITEMS}
      isFreeTier={!user || !isPremium}
      onBack={() => router.push('/subject-selection')}
    />
  );
}
