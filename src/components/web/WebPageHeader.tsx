import { Platform, View, Text } from 'react-native';

type Props = {
  title: string;
  subtitle?: string;
  eyebrow?: string;
};

/** Desktop page title block — hidden on native (screens use their own headers). */
export function WebPageHeader({ title, subtitle, eyebrow }: Props) {
  if (Platform.OS !== 'web') return null;

  return (
    <View className="mb-8 lg:mb-10">
      {eyebrow ? (
        <Text className="mb-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-primary">
          {eyebrow}
        </Text>
      ) : null}
      <Text
        className="max-w-2xl text-[1.875rem] font-bold tracking-tight text-foreground lg:text-[2.25rem]"
        style={Platform.OS === 'web' ? ({ letterSpacing: -0.8, lineHeight: 1.12 } as object) : undefined}
      >
        {title}
      </Text>
      {subtitle ? (
        <Text className="mt-3 max-w-xl text-base leading-relaxed text-muted-foreground lg:text-lg">
          {subtitle}
        </Text>
      ) : null}
    </View>
  );
}
