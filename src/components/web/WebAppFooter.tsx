import { View, Text, Pressable } from 'react-native';
import { router } from 'expo-router';
import { useLanguage } from '@/providers/I18nProvider';
import { WEB_CONTENT_MAX_W } from '@/lib/web-layout';

/** Slim footer on logged-in web pages — not the large marketing footer. */
export function WebAppFooter() {
  const { landing } = useLanguage();
  const footer = landing.footer;

  return (
    <View className="mt-auto border-t border-border/40 bg-white px-6 py-5">
      <View
        className="mx-auto w-full flex-row flex-wrap items-center justify-between gap-x-6 gap-y-2"
        style={{ maxWidth: WEB_CONTENT_MAX_W }}
      >
        <Text className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} Medborgarprovet
        </Text>
        <View className="flex-row flex-wrap gap-x-5 gap-y-1">
          <Pressable onPress={() => router.push('/om-oss')}>
            <Text className="text-xs text-muted-foreground">{footer.aboutUs}</Text>
          </Pressable>
          <Pressable onPress={() => router.push('/villkor')}>
            <Text className="text-xs text-muted-foreground">{footer.terms}</Text>
          </Pressable>
          <Pressable onPress={() => router.push('/integritetspolicy')}>
            <Text className="text-xs text-muted-foreground">{footer.privacy}</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}
