import { useEffect, type ReactNode } from 'react';
import { View, Platform, ActivityIndicator } from 'react-native';
import { useRouter, useSegments } from 'expo-router';
import { useAuth } from '@/providers/AuthProvider';
import { isWebAuthRoute, isWebMarketingRoute } from '@/lib/platform-routing';
import { WebAppNav } from '@/components/web/WebAppNav';
import { WebAppFooter } from '@/components/web/WebAppFooter';
import { colors } from '@/theme';

/**
 * Web layout: marketing pages stay bare; logged-in app routes get website nav + slim footer.
 * Content scrolls naturally — footer sits below content, not half the viewport.
 */
export function WebPlatformShell({ children }: { children: ReactNode }) {
  const segments = useSegments();
  const router = useRouter();
  const { session, loading } = useAuth();

  const root = segments[0] as string | undefined;
  const isMarketing = isWebMarketingRoute(root);
  const isAuth = isWebAuthRoute(root);
  const needsAppShell = Platform.OS === 'web' && !isMarketing && !isAuth;

  useEffect(() => {
    if (Platform.OS !== 'web' || typeof document === 'undefined') return;
    if (needsAppShell && session) {
      document.body.classList.add('web-app-shell');
    } else {
      document.body.classList.remove('web-app-shell');
    }
    return () => document.body.classList.remove('web-app-shell');
  }, [needsAppShell, session]);

  useEffect(() => {
    if (!needsAppShell || loading) return;
    if (!session) {
      router.replace('/landing');
    }
  }, [needsAppShell, loading, session, router]);

  if (Platform.OS !== 'web') return children;
  if (!needsAppShell) return children;

  if (loading) {
    return (
      <View className="flex-1 items-center justify-center bg-background">
        <ActivityIndicator color={colors.brandYellow} />
      </View>
    );
  }

  if (!session) return null;

  return (
    <View
      className="flex min-h-full flex-col"
      style={Platform.OS === 'web' ? ({ minHeight: '100vh' } as object) : undefined}
    >
      <WebAppNav />
      <View className="flex-grow">{children}</View>
      <WebAppFooter />
    </View>
  );
}
