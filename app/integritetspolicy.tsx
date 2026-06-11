import { View, Text, Platform } from 'react-native';
import { Card } from '@/components/kit';
import { MarketingPageShell } from '@/components/web/MarketingPageShell';
import { WebPageHeader } from '@/components/web/WebPageHeader';
import { useLanguage } from '@/providers/I18nProvider';

function IntegritetspolicyWeb() {
  const { marketing } = useLanguage();
  const m = marketing.privacy;

  return (
    <View className="w-full self-center gap-10" style={{ maxWidth: 920 }}>
      <WebPageHeader title={m.title} subtitle={m.updated} />

      <Text className="text-[15px] leading-7 text-muted-foreground">{m.intro}</Text>

      <View className="gap-5">
        {m.sections.map((s, i) => (
          <View
            key={i}
            className="rounded-2xl border border-border/40 bg-white p-6 shadow-card"
          >
            <Text className="mb-3 text-lg font-semibold text-foreground">{s.title}</Text>
            {s.paragraphs.map((p, j) => (
              <Text key={j} className="mb-2 text-[15px] leading-7 text-muted-foreground">
                {p}
              </Text>
            ))}
          </View>
        ))}
      </View>

      <View className="rounded-2xl border border-border/40 bg-muted/40 p-8">
        <Text className="text-xl font-bold text-foreground">{m.contactTitle}</Text>
        <Text className="mt-2 text-muted-foreground">{m.contactSubtitle}</Text>
        <Text className="mt-3 font-medium text-primary">info@medborgarprovet.se</Text>
      </View>
    </View>
  );
}

function IntegritetspolicyNative() {
  const { marketing } = useLanguage();
  const m = marketing.privacy;

  return (
    <>
      <View className="rounded-2xl bg-primary p-8">
        <Text className="text-center text-3xl font-bold text-primary-foreground">{m.title}</Text>
        <Text className="mt-2 text-center text-base text-primary-foreground/80">{m.updated}</Text>
      </View>

      <Text className="px-2 text-center text-base leading-7 text-muted-foreground">{m.intro}</Text>

      <View className="gap-4">
        {m.sections.map((s, i) => (
          <Card key={i}>
            <View className="gap-3 p-5">
              <Text className="text-lg font-semibold text-foreground">{s.title}</Text>
              {s.paragraphs.map((p, j) => (
                <Text key={j} className="text-base leading-7 text-muted-foreground">
                  {p}
                </Text>
              ))}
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

export default function IntegritetspolicyScreen() {
  const { marketing } = useLanguage();

  return (
    <MarketingPageShell title={marketing.privacy.title}>
      {Platform.OS === 'web' ? <IntegritetspolicyWeb /> : <IntegritetspolicyNative />}
    </MarketingPageShell>
  );
}
