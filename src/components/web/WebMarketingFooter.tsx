import { View, Text, Pressable } from 'react-native';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Logo } from '@/components/Logo';
import { AppStoreBadges } from '@/components/web/AppStoreBadges';
import type { LandingStrings } from '@/i18n/landingStrings';

const MAX_W = 1140;

type Props = {
  footer: LandingStrings['footer'];
  app: LandingStrings['app'];
  onNav: (key: string) => void;
  /** Slim footer for inner marketing pages (not landing). */
  compact?: boolean;
};

export function WebMarketingFooter({ footer, app, onNav, compact = false }: Props) {
  if (compact) {
    return (
      <View className="mt-16 border-t border-border/50 pt-6">
        <View className="flex-row flex-wrap items-center justify-between gap-x-6 gap-y-2">
          <Text className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Medborgarprovet
          </Text>
          <View className="flex-row flex-wrap gap-x-5 gap-y-1">
            <Pressable onPress={() => onNav('study')}>
              <Text className="text-xs text-muted-foreground">{footer.studyMaterial}</Text>
            </Pressable>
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

  return (
    <LinearGradient colors={['#003D7A', '#005EB8']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}>
      <View className="mx-auto w-full px-6 py-14" style={{ maxWidth: MAX_W }}>
        <View className="flex-row flex-wrap items-start justify-between gap-8">
          <View className="min-w-[240px] flex-1 gap-4">
            <Logo size="sm" vivid />
            <Text className="max-w-xs text-sm leading-relaxed text-primary-foreground/70">
              {footer.tagline}
            </Text>
            <AppStoreBadges appStoreLabel={app.appStore} playStoreLabel={app.playStore} compact />
          </View>

          <View className="flex-row flex-wrap gap-x-12 gap-y-6">
            <View className="gap-2.5">
              <Text className="text-xs font-semibold uppercase tracking-wider text-primary-foreground/50">
                {footer.platform}
              </Text>
              <Pressable onPress={() => onNav('study')}>
                <Text className="text-sm text-primary-foreground/80">{footer.studyMaterial}</Text>
              </Pressable>
              <Pressable onPress={() => onNav('legal')}>
                <Text className="text-sm text-primary-foreground/80">{footer.legalAdvice}</Text>
              </Pressable>
              <Pressable onPress={() => onNav('forum')}>
                <Text className="text-sm text-primary-foreground/80">{footer.forum}</Text>
              </Pressable>
            </View>
            <View className="gap-2.5">
              <Text className="text-xs font-semibold uppercase tracking-wider text-primary-foreground/50">
                {footer.company}
              </Text>
              <Pressable onPress={() => router.push('/om-oss')}>
                <Text className="text-sm text-primary-foreground/80">{footer.aboutUs}</Text>
              </Pressable>
              <Pressable onPress={() => router.push('/om-medborgarskapsprovet')}>
                <Text className="text-sm text-primary-foreground/80">{footer.aboutTest}</Text>
              </Pressable>
            </View>
            <View className="gap-2.5">
              <Text className="text-xs font-semibold uppercase tracking-wider text-primary-foreground/50">
                {footer.legal}
              </Text>
              <Pressable onPress={() => router.push('/villkor')}>
                <Text className="text-sm text-primary-foreground/80">{footer.terms}</Text>
              </Pressable>
              <Pressable onPress={() => router.push('/integritetspolicy')}>
                <Text className="text-sm text-primary-foreground/80">{footer.privacy}</Text>
              </Pressable>
            </View>
          </View>
        </View>

        <View className="mt-12 border-t border-white/10 pt-8">
          <Text className="text-sm text-primary-foreground/50">
            © {new Date().getFullYear()} Medborgarprovet. {footer.copyright}
          </Text>
        </View>
      </View>
    </LinearGradient>
  );
}
