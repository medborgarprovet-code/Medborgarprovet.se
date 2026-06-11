import { View, Text, Pressable, Linking, Platform } from 'react-native';
import { config } from '@/lib/config';

type Props = {
  appStoreLabel: string;
  playStoreLabel: string;
  compact?: boolean;
};

export function AppStoreBadges({ appStoreLabel, playStoreLabel, compact }: Props) {
  const { iosUrl, androidUrl } = config.stores;

  async function open(url: string) {
    if (!url) return;
    if (Platform.OS === 'web') {
      window.open(url, '_blank', 'noopener,noreferrer');
    } else {
      await Linking.openURL(url);
    }
  }

  const btnClass = compact
    ? 'rounded-xl bg-[#1a1a1a] px-4 py-2.5 active:opacity-85'
    : 'rounded-xl bg-[#1a1a1a] px-5 py-3 active:opacity-85';

  return (
    <View className={`flex-row flex-wrap items-center ${compact ? 'gap-2' : 'gap-3'}`}>
      <Pressable
        className={btnClass}
        disabled={!iosUrl}
        style={{ opacity: iosUrl ? 1 : 0.45 }}
        onPress={() => open(iosUrl)}
      >
        <Text className="text-[10px] text-white/70">Download on the</Text>
        <Text className="text-sm font-semibold text-white">{appStoreLabel}</Text>
      </Pressable>
      <Pressable
        className={btnClass}
        disabled={!androidUrl}
        style={{ opacity: androidUrl ? 1 : 0.45 }}
        onPress={() => open(androidUrl)}
      >
        <Text className="text-[10px] text-white/70">Get it on</Text>
        <Text className="text-sm font-semibold text-white">{playStoreLabel}</Text>
      </Pressable>
    </View>
  );
}
