import { router } from 'expo-router';
import { TopicGrid, type GridItem } from '@/components/study/TopicGrid';
import { useAuth } from '@/providers/AuthProvider';
import { useSubscription } from '@/providers/SubscriptionProvider';
import { useLanguage } from '@/providers/I18nProvider';

const ITEMS: GridItem[] = [
  { id: 'kultur-traditioner', icon: 'color-palette', tint: '#7c3aed', parts: 4, duration: '1h 30min' },
  { id: 'svenska-hogtider', icon: 'gift', tint: '#dc2626', parts: 4, duration: '1h 45min' },
  { id: 'svenska-traditioner', icon: 'flame', tint: '#ea580c', parts: 4, duration: '1h 30min' },
  { id: 'svenska-varderingar', icon: 'heart', tint: '#db2777', parts: 4, duration: '1h 40min' },
  { id: 'religion-i-sverige', icon: 'library', tint: '#4f46e5', parts: 3, duration: '1h 15min' },
  { id: 'mat-och-kultur', icon: 'restaurant', tint: '#d97706', parts: 3, duration: '1h 10min' },
  { id: 'traditioner-i-vardagen', icon: 'cafe', tint: '#0d9488', parts: 3, duration: '1h 0min' },
  { id: 'familj-sociala-normer', icon: 'people', tint: '#16a34a', parts: 3, duration: '1h 15min' },
  { id: 'hogtider-under-aret', icon: 'calendar', tint: '#2563eb', parts: 4, duration: '1h 30min' },
  { id: 'fritid-foreningsliv', icon: 'leaf', tint: '#059669', parts: 4, duration: '1h 20min' },
];

export default function CultureTopicsScreen() {
  const { user } = useAuth();
  const { isPremium } = useSubscription();
  const { translations } = useLanguage();
  const t = translations.cultureTopicsPage ?? {};
  return (
    <TopicGrid
      title={t.title ?? 'Kultur och traditioner'}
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
