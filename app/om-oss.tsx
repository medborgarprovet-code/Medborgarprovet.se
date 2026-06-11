import { View, Text, Platform } from 'react-native';
import { Card } from '@/components/kit';
import { MarketingPageShell } from '@/components/web/MarketingPageShell';
import { WebPageHeader } from '@/components/web/WebPageHeader';
import { useLanguage } from '@/providers/I18nProvider';

function OmOssWeb() {
  const { marketing } = useLanguage();
  const m = marketing.omOss;

  return (
    <View className="w-full self-center gap-10" style={{ maxWidth: 920 }}>
      <WebPageHeader title={m.title} subtitle={m.subtitle} />

      <View className="gap-3">
        <Text className="text-2xl font-bold text-foreground">{m.missionTitle}</Text>
        <Text className="text-[15px] leading-7 text-muted-foreground">{m.missionText}</Text>
      </View>

      <View className="gap-5">
        <Text className="text-xl font-bold text-foreground lg:text-2xl">{m.valuesTitle}</Text>
        <View className="flex-row flex-wrap gap-5">
          {m.values.map((v, i) => (
            <View
              key={i}
              className="min-w-[260px] flex-1 rounded-2xl border border-border/40 bg-white p-6 shadow-card"
            >
              <Text className="text-lg font-semibold text-foreground">{v.title}</Text>
              <Text className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{v.text}</Text>
            </View>
          ))}
        </View>
      </View>

      <View className="rounded-2xl border border-border/40 bg-muted/40 p-8">
        <Text className="text-xl font-bold text-foreground">{m.contactTitle}</Text>
        <Text className="mt-2 text-muted-foreground">{m.contactSubtitle}</Text>
        <Text className="mt-3 font-medium text-primary">info@medborgarprovet.se</Text>
      </View>
    </View>
  );
}

function OmOssNative() {
  const { marketing } = useLanguage();
  const m = marketing.omOss;

  return (
    <>
      <View className="rounded-2xl bg-primary p-8">
        <Text className="text-center text-3xl font-bold text-primary-foreground">{m.title}</Text>
        <Text className="mt-2 text-center text-base text-primary-foreground/80">{m.subtitle}</Text>
      </View>

      <View className="items-center gap-3 px-2">
        <Text className="text-center text-2xl font-bold text-foreground">{m.missionTitle}</Text>
        <Text className="text-center text-base leading-7 text-muted-foreground">{m.missionText}</Text>
      </View>

      <Text className="text-center text-2xl font-bold text-foreground">{m.valuesTitle}</Text>
      <View className="gap-4">
        {m.values.map((v, i) => (
          <Card key={i}>
            <View className="gap-3 p-6">
              <Text className="text-xl font-semibold text-foreground">{v.title}</Text>
              <Text className="text-center text-base leading-7 text-muted-foreground">{v.text}</Text>
            </View>
          </Card>
        ))}
      </View>

      <Card className="bg-muted">
        <View className="items-center gap-2 p-8">
          <Text className="text-xl font-bold text-foreground">{m.contactTitle}</Text>
          <Text className="text-center text-muted-foreground">{m.contactSubtitle}</Text>
          <Text className="font-medium text-primary">info@medborgarprovet.se</Text>
        </View>
      </Card>
    </>
  );
}

export default function OmOssScreen() {
  const { marketing } = useLanguage();

  return (
    <MarketingPageShell title={marketing.omOss.title}>
      {Platform.OS === 'web' ? <OmOssWeb /> : <OmOssNative />}
    </MarketingPageShell>
  );
}
