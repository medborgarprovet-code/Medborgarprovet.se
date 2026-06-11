import { useState, type ComponentProps } from 'react';
import { View, Text, Pressable, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Button } from '@/components/kit';
import { theme } from '@/theme';

type Props = {
  tint: string;
  title: string;
  description: string;
  cta: string;
  icon?: ComponentProps<typeof Ionicons>['name'];
  meta?: string[];
  comingSoon?: boolean;
  comingSoonLabel?: string;
  onPress: () => void;
};

/** Polished desktop subject card: tinted header, icon badge, feature list, CTA. */
export function WebCategoryCard({
  tint,
  title,
  description,
  cta,
  icon = 'book-outline',
  meta = [],
  comingSoon,
  comingSoonLabel = 'Kommer snart',
  onPress,
}: Props) {
  const [hovered, setHovered] = useState(false);
  const lift = Platform.OS === 'web' && hovered && !comingSoon;

  return (
    <Pressable
      className="web-subject-card"
      onPress={comingSoon ? undefined : onPress}
      disabled={comingSoon}
      onHoverIn={() => setHovered(true)}
      onHoverOut={() => setHovered(false)}
      style={lift ? ({ transform: [{ translateY: -6 }] } as object) : undefined}
    >
      {/* Tinted header band with icon badge */}
      <View style={{ backgroundColor: `${tint}12` }} className="px-7 pb-6 pt-7">
        <View className="flex-row items-start justify-between">
          <View
            className="h-14 w-14 items-center justify-center rounded-2xl"
            style={{
              backgroundColor: tint,
              ...(Platform.OS === 'web' ? (theme.shadow.button as object) : {}),
            }}
          >
            <Ionicons name={icon} size={28} color="#fff" />
          </View>
          {comingSoon ? (
            <View
              className="rounded-full bg-white px-3 py-1"
              style={{ borderWidth: 1, borderColor: `${tint}40` }}
            >
              <Text className="text-xs font-semibold" style={{ color: tint }}>
                {comingSoonLabel}
              </Text>
            </View>
          ) : null}
        </View>
      </View>

      {/* Body */}
      <View className="flex-1 px-7 pb-7 pt-5">
        <Text className="text-[1.4rem] font-bold tracking-tight text-foreground">{title}</Text>
        <Text className="mt-2 text-[15px] leading-relaxed text-muted-foreground">
          {description}
        </Text>

        {meta.length > 0 ? (
          <View className="mt-5 gap-2.5">
            {meta.map((label) => (
              <View key={label} className="flex-row items-center gap-2.5">
                <Ionicons name="checkmark-circle" size={18} color={tint} />
                <Text className="text-sm font-medium text-foreground/80">{label}</Text>
              </View>
            ))}
          </View>
        ) : null}

        <View className="mt-auto pt-6">
          {comingSoon ? (
            <Button variant="outline" className="w-full opacity-70" disabled>
              {comingSoonLabel}
            </Button>
          ) : (
            <Button
              className="w-full"
              onPress={onPress}
              style={Platform.OS === 'web' ? (theme.shadow.button as object) : undefined}
            >
              {cta}
            </Button>
          )}
        </View>
      </View>
    </Pressable>
  );
}
