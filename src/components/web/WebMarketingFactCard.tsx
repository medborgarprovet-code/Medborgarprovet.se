import { View, Text } from 'react-native';

type Props = {
  label: string;
  value: string;
  description: string;
};

/** Compact stat tile for marketing / info pages on desktop. */
export function WebMarketingFactCard({ label, value, description }: Props) {
  return (
    <View className="rounded-2xl border border-border/40 bg-white p-5 shadow-card">
      <Text className="text-sm font-medium text-muted-foreground">{label}</Text>
      <Text className="mt-0.5 text-2xl font-bold text-primary">{value}</Text>
      <Text className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</Text>
    </View>
  );
}

export function WebMarketingSectionTitle({
  children,
  className = '',
}: {
  children: string;
  className?: string;
}) {
  return (
    <Text
      className={`mb-4 text-xl font-bold tracking-tight text-foreground lg:text-2xl ${className}`}
    >
      {children}
    </Text>
  );
}

export function WebMarketingCheckList({ items }: { items: string[] }) {
  return (
    <View className="gap-2.5">
      {items.map((item) => (
        <Text key={item} className="text-[15px] leading-relaxed text-foreground">
          · {item}
        </Text>
      ))}
    </View>
  );
}
