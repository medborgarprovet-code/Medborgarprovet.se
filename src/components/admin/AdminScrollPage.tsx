import type { ReactNode } from 'react';
import { Platform, ScrollView, View } from 'react-native';
import { Screen } from '@/components/kit';
import { WEB_CONTENT_MAX_W } from '@/lib/web-layout';

type Props = {
  header: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
};

/**
 * Admin pages: fixed header + scrollable body + optional bottom bar.
 * Uses a real ScrollView on every platform (the app shell constrains height,
 * so document scroll does not engage — relying on it left content clipped).
 */
export function AdminScrollPage({ header, children, footer }: Props) {
  if (Platform.OS === 'web') {
    return (
      <View className="flex-1">
        <ScrollView
          className="flex-1"
          showsVerticalScrollIndicator
          contentContainerStyle={{ flexGrow: 1 }}
        >
          <View
            className="mx-auto w-full px-4 py-6 sm:px-6 lg:px-8 lg:py-8"
            style={{ maxWidth: WEB_CONTENT_MAX_W }}
          >
            {header}
            <View className="gap-6 pb-8 pt-2">{children}</View>
          </View>
        </ScrollView>
        {footer}
      </View>
    );
  }

  return (
    <Screen>
      <View className="flex-1">
        {header}
        <ScrollView
          className="flex-1"
          contentContainerClassName="gap-6 pb-8 pt-2"
          showsVerticalScrollIndicator
        >
          {children}
        </ScrollView>
        {footer}
      </View>
    </Screen>
  );
}
