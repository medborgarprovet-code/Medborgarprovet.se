import { View, Text, Pressable, Platform } from 'react-native';
import type { ReactNode } from 'react';
import { SafeAreaView, type Edge } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { cn } from './cn';
import { WebPagePanel } from '@/components/web/WebPagePanel';
import { WEB_CONTENT_MAX_W } from '@/lib/web-layout';
import { colors, theme } from '@/theme';
import { useLanguage } from '@/providers/I18nProvider';

const BACK_LABEL: Record<string, string> = {
  sv: 'Tillbaka',
  en: 'Back',
  ar: 'رجوع',
  fa: 'بازگشت',
  so: 'Dib',
  tr: 'Geri',
};

export function Screen({
  children,
  className,
  edges = ['top'],
  webPanel,
}: {
  children: ReactNode;
  className?: string;
  edges?: Edge[];
  /** On web, wrap content in a white panel. Default is flush (open layout). */
  webPanel?: boolean;
}) {
  if (Platform.OS === 'web') {
    return (
      <View className={cn('flex-1 bg-transparent', className)}>
        <View
          className="mx-auto w-full flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8"
          style={{ maxWidth: WEB_CONTENT_MAX_W }}
        >
          <WebPagePanel flush={!webPanel}>{children}</WebPagePanel>
        </View>
      </View>
    );
  }

  return (
    <SafeAreaView edges={edges} className={cn('flex-1 bg-background', className)}>
      {children}
    </SafeAreaView>
  );
}

export function TopBar({
  title,
  subtitle,
  onBack,
  backLabel,
  right,
}: {
  title?: string;
  subtitle?: string;
  onBack?: () => void;
  backLabel?: string;
  right?: ReactNode;
}) {
  const { language, isRtl, ui } = useLanguage();
  const label =
    backLabel ?? ui.common.back ?? BACK_LABEL[language] ?? BACK_LABEL.sv;

  const handleBack =
    onBack ??
    (() => {
      if (router.canGoBack()) {
        router.back();
      } else {
        router.replace('/');
      }
    });

  if (Platform.OS === 'web') {
    const arrow = isRtl ? '→' : '←';
    return (
      <View className="mb-6">
        <View className="mb-4 flex-row items-center justify-between gap-4">
          <Pressable
            onPress={handleBack}
            className="flex-row items-center gap-1.5 self-start rounded-lg px-1 py-0.5 active:opacity-70"
            accessibilityRole="button"
            accessibilityLabel={label}
          >
            <Text className="text-sm font-medium text-muted-foreground">
              {arrow} {label}
            </Text>
          </Pressable>
          {right}
        </View>
        {(title || subtitle) && (
          <View className="min-w-0">
            {title ? (
              <Text numberOfLines={2} className="text-2xl font-bold tracking-tight text-foreground">
                {title}
              </Text>
            ) : null}
            {subtitle ? (
              <Text numberOfLines={3} className="mt-1 text-base text-muted-foreground">
                {subtitle}
              </Text>
            ) : null}
          </View>
        )}
      </View>
    );
  }

  return (
    <View
      className="border-b border-border/40 bg-card px-4 py-3 shadow-card"
      style={theme.shadow.sm}
    >
      <View className="flex-row items-center justify-between gap-3">
        <Pressable
          onPress={handleBack}
          hitSlop={8}
          accessibilityRole="button"
          accessibilityLabel={label}
          className="flex-row items-center gap-1.5 rounded-xl border border-border/50 bg-muted/30 px-3 py-2 active:bg-muted/60"
          style={theme.shadow.sm}
        >
          <Ionicons
            name={isRtl ? 'arrow-forward' : 'arrow-back'}
            size={18}
            color={colors.primary}
          />
          <Text className="text-sm font-semibold text-primary">{label}</Text>
        </Pressable>
        {right}
      </View>
      {(title || subtitle) && (
        <View className="mt-3 min-w-0">
          {title ? (
            <Text numberOfLines={2} className="text-xl font-bold text-foreground">
              {title}
            </Text>
          ) : null}
          {subtitle ? (
            <Text numberOfLines={2} className="mt-0.5 text-sm text-muted-foreground">
              {subtitle}
            </Text>
          ) : null}
        </View>
      )}
    </View>
  );
}
