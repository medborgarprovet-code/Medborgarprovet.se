import { View, Text, Platform } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Card, Button } from '@/components/kit';
import { MarketingPageShell } from '@/components/web/MarketingPageShell';
import { WebPageHeader } from '@/components/web/WebPageHeader';
import {
  WebMarketingCheckList,
  WebMarketingFactCard,
  WebMarketingSectionTitle,
} from '@/components/web/WebMarketingFactCard';
import { useAuth } from '@/providers/AuthProvider';
import { useLanguage } from '@/providers/I18nProvider';
import { MARKETING_FACT_ICONS } from '@/i18n/marketingStrings';
import { colors } from '@/theme';

const CONTENT_MAX = 920;

function OmMedborgarskapsprovetWeb() {
  const { session } = useAuth();
  const { marketing } = useLanguage();
  const m = marketing.omTest;

  function startStudying() {
    router.push(session ? '/(tabs)/study' : '/landing');
  }

  return (
    <View className="w-full self-center" style={{ maxWidth: CONTENT_MAX }}>
      <WebPageHeader title={m.title} subtitle={m.subtitle} />

      <View className="mb-10 rounded-2xl border border-border/40 bg-white p-6 shadow-card lg:p-8">
        <Text className="mb-4 text-lg font-semibold text-foreground">{m.whatTitle}</Text>
        <Text className="max-w-3xl text-[15px] leading-7 text-foreground">{m.whatP1}</Text>
        <Text className="mt-3 max-w-3xl text-[15px] leading-7 text-muted-foreground">{m.whatP2}</Text>
      </View>

      <View className="mb-10">
        <WebMarketingSectionTitle>{m.structureTitle}</WebMarketingSectionTitle>
        <View className="flex-row gap-4">
          {m.facts.map((f, i) => (
            <View key={f.title} className="min-w-0 flex-1">
            <WebMarketingFactCard
              key={f.title}
              label={f.title}
              value={f.value}
              description={f.desc}
            />
            </View>
          ))}
        </View>
      </View>

      <View className="mb-10">
        <WebMarketingSectionTitle>{m.coverageTitle}</WebMarketingSectionTitle>
        <View className="flex-row gap-5">
          <View className="min-w-0 flex-1 rounded-2xl border border-border/40 bg-white p-6 shadow-card">
            <Text className="mb-4 text-base font-semibold text-foreground">{m.societyTitle}</Text>
            <WebMarketingCheckList items={m.societyItems} />
          </View>
          <View className="min-w-0 flex-1 rounded-2xl border border-border/40 bg-white p-6 shadow-card">
            <Text className="mb-4 text-base font-semibold text-foreground">{m.historyTitle}</Text>
            <WebMarketingCheckList items={m.historyItems} />
          </View>
        </View>
      </View>

      <View className="flex-row flex-wrap items-center justify-between gap-6 rounded-2xl border border-primary/15 bg-primary/[0.06] px-6 py-7 lg:px-8">
        <View className="min-w-0 flex-1">
          <Text className="text-xl font-bold text-foreground">{m.ctaTitle}</Text>
          <Text className="mt-2 max-w-xl text-[15px] leading-relaxed text-muted-foreground">
            {m.ctaText}
          </Text>
        </View>
        <Button className="shrink-0 px-8" onPress={startStudying}>
          {m.ctaButton}
        </Button>
      </View>
    </View>
  );
}

function OmMedborgarskapsprovetNative() {
  const { marketing } = useLanguage();
  const m = marketing.omTest;

  function startStudying() {
    router.push('/');
  }

  return (
    <>
      <View className="items-center gap-3">
        <Text className="text-center text-3xl font-bold text-primary">{m.title}</Text>
        <Text className="text-center text-base text-muted-foreground">{m.subtitle}</Text>
      </View>

      <Card>
        <View className="gap-3 p-5">
          <View className="flex-row items-center gap-2">
            <Ionicons name="document-text" size={22} color={colors.primary} />
            <Text className="text-lg font-semibold text-foreground">{m.whatTitle}</Text>
          </View>
          <Text className="text-base leading-7 text-foreground">{m.whatP1}</Text>
          <Text className="text-base leading-7 text-muted-foreground">{m.whatP2}</Text>
        </View>
      </Card>

      <View className="gap-4">
        <Text className="text-center text-2xl font-bold text-foreground">{m.structureTitle}</Text>
        {m.facts.map((f, i) => (
          <Card key={f.title}>
            <View className="gap-1 p-5">
              <View className="flex-row items-center gap-2">
                <Ionicons name={MARKETING_FACT_ICONS[i]} size={18} color={colors.primary} />
                <Text className="font-semibold text-foreground">{f.title}</Text>
              </View>
              <Text className="text-2xl font-bold text-primary">{f.value}</Text>
              <Text className="text-sm text-muted-foreground">{f.desc}</Text>
            </View>
          </Card>
        ))}
      </View>

      <View className="gap-4">
        <Text className="text-center text-2xl font-bold text-foreground">{m.coverageTitle}</Text>
        <Card>
          <View className="gap-3 p-5">
            <Text className="font-semibold text-foreground">{m.societyTitle}</Text>
            {m.societyItems.map((item) => (
              <View key={item} className="flex-row items-start gap-2">
                <Ionicons name="checkmark-circle" size={16} color={colors.primary} />
                <Text className="flex-1 text-base text-foreground">{item}</Text>
              </View>
            ))}
          </View>
        </Card>
        <Card>
          <View className="gap-3 p-5">
            <Text className="font-semibold text-foreground">{m.historyTitle}</Text>
            {m.historyItems.map((item) => (
              <View key={item} className="flex-row items-start gap-2">
                <Ionicons name="checkmark-circle" size={16} color={colors.primary} />
                <Text className="flex-1 text-base text-foreground">{item}</Text>
              </View>
            ))}
          </View>
        </Card>
      </View>

      <Card>
        <View className="items-center gap-3 p-6">
          <Ionicons name="people" size={40} color={colors.primary} />
          <Text className="text-center text-2xl font-bold text-foreground">{m.ctaTitle}</Text>
          <Text className="text-center text-muted-foreground">{m.ctaText}</Text>
          <Button className="mt-1 w-full max-w-md" onPress={startStudying}>
            {m.ctaButton}
          </Button>
        </View>
      </Card>
    </>
  );
}

export default function OmMedborgarskapsprovetScreen() {
  const { marketing } = useLanguage();

  return (
    <MarketingPageShell title={marketing.omTest.title}>
      {Platform.OS === 'web' ? (
        <OmMedborgarskapsprovetWeb />
      ) : (
        <OmMedborgarskapsprovetNative />
      )}
    </MarketingPageShell>
  );
}
