import type { ReactNode } from 'react';
import { Platform, ScrollView } from 'react-native';
import { router } from 'expo-router';
import { Screen, TopBar } from '@/components/kit';
import { WebMarketingPage } from '@/components/web/WebMarketingPage';

type Props = {
  title: string;
  children: ReactNode;
  onBack?: () => void;
};

/** Native: Screen + TopBar + ScrollView. Web: shared marketing nav/footer shell. */
export function MarketingPageShell({ title, children, onBack }: Props) {
  const back = onBack ?? (() => router.back());

  if (Platform.OS === 'web') {
    return <WebMarketingPage>{children}</WebMarketingPage>;
  }

  return (
    <Screen>
      <TopBar title={title} onBack={back} />
      <ScrollView contentContainerClassName="gap-6 p-4 pb-12">{children}</ScrollView>
    </Screen>
  );
}
