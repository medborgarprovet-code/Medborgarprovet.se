import { router } from 'expo-router';
import { TopicGrid, type GridItem } from '@/components/study/TopicGrid';
import { useAuth } from '@/providers/AuthProvider';
import { useSubscription } from '@/providers/SubscriptionProvider';
import { useLanguage } from '@/providers/I18nProvider';

const ITEMS: GridItem[] = [
  { id: 'demokrati', icon: 'people-circle', tint: '#dc2626', parts: 4, duration: '1h 30min' },
  { id: 'sveriges-statsskick', icon: 'business', tint: '#2563eb', parts: 5, duration: '2h 0min' },
  { id: 'riksdagen', icon: 'people', tint: '#4f46e5', parts: 4, duration: '1h 45min' },
  { id: 'regeringen', icon: 'shield', tint: '#7c3aed', parts: 3, duration: '1h 15min' },
  { id: 'kommuner-regioner', icon: 'business', tint: '#0d9488', parts: 4, duration: '1h 30min' },
  { id: 'val-i-sverige', icon: 'people-circle', tint: '#16a34a', parts: 3, duration: '1h 20min' },
  { id: 'grundlagar', icon: 'book', tint: '#d97706', parts: 4, duration: '1h 45min' },
  { id: 'manskliga-rattigheter', icon: 'heart', tint: '#db2777', parts: 5, duration: '2h 0min' },
  { id: 'fri-rattigheter', icon: 'shield', tint: '#0891b2', parts: 4, duration: '1h 40min' },
  { id: 'skyldigheter', icon: 'hand-left', tint: '#ea580c', parts: 3, duration: '1h 10min' },
  { id: 'diskriminering-likabehandling', icon: 'warning', tint: '#ca8a04', parts: 4, duration: '1h 30min' },
  { id: 'rattssystemet', icon: 'hammer', tint: '#475569', parts: 5, duration: '2h 0min' },
  { id: 'minoriteter-i-sverige', icon: 'person', tint: '#e11d48', parts: 4, duration: '1h 30min' },
];

export default function DemocracyTopicsScreen() {
  const { user } = useAuth();
  const { isPremium } = useSubscription();
  const { translations } = useLanguage();
  const t = translations.democracyTopics ?? {};
  return (
    <TopicGrid
      title={t.title ?? 'Demokrati och rättigheter'}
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
