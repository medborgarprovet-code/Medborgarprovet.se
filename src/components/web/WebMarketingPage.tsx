import { useState, type ReactNode } from 'react';
import { View, ScrollView, Modal, Pressable, Text, Platform } from 'react-native';
import { router } from 'expo-router';
import { WebMarketingNav } from '@/components/web/WebMarketingNav';
import { WebMarketingFooter } from '@/components/web/WebMarketingFooter';
import { LanguageList } from '@/components/welcome/LanguageList';
import { useAuth } from '@/providers/AuthProvider';
import { useLanguage } from '@/providers/I18nProvider';
import { getLanguageInfo, type LanguageCode } from '@/i18n/languages';
import { useMarketingNavigation } from '@/hooks/useMarketingNavigation';
import { theme } from '@/theme';

const MAX_W = 1140;

type Props = {
  children: ReactNode;
};

/** Wraps marketing subpages on web with shared nav + footer. */
export function WebMarketingPage({ children }: Props) {
  const { session } = useAuth();
  const { language, landing } = useLanguage();
  const { handleNav, goHome } = useMarketingNavigation();
  const [langVisible, setLangVisible] = useState(false);

  if (Platform.OS !== 'web') return <>{children}</>;

  return (
    <View className="min-h-screen bg-[#F7F9FC]">
      <WebMarketingNav
        variant="light"
        labels={landing.nav}
        app={landing.app}
        authLabel={landing.footer.loginRegister}
        myStudyLabel={landing.app.title}
        currentLanguage={getLanguageInfo(language).nativeLabel}
        isLoggedIn={!!session}
        onNav={handleNav}
        onLangOpen={() => setLangVisible(true)}
        onAuth={() => router.push('/landing')}
        onLoggedIn={() => router.push('/landing')}
        onHome={goHome}
      />
      <ScrollView contentContainerClassName="pb-10 pt-10 lg:pt-12">
        <View className="mx-auto w-full px-6" style={{ maxWidth: MAX_W }}>
          {children}
          <WebMarketingFooter footer={landing.footer} app={landing.app} onNav={handleNav} compact />
        </View>
      </ScrollView>

      <Modal visible={langVisible} transparent animationType="fade">
        <View className="flex-1 items-center justify-center p-6">
          <Pressable className="absolute inset-0 bg-black/50" onPress={() => setLangVisible(false)} />
          <View
            className="relative w-full rounded-3xl bg-card p-6"
            style={{ maxWidth: 420, ...theme.shadow.lg }}
          >
            <Text className="mb-5 text-center text-lg font-bold text-foreground">
              {landing.chooseLanguage}
            </Text>
            <LanguageList
              selected={language as LanguageCode}
              onSelect={() => setLangVisible(false)}
            />
          </View>
        </View>
      </Modal>
    </View>
  );
}
