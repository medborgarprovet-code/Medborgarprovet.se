import { View, Text, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

/**
 * Temporary placeholder used while routes are being filled in across the
 * migration phases. Replaced by the real screen in its phase.
 */
export function Placeholder({ title }: { title: string }) {
  return (
    <SafeAreaView className="flex-1 bg-background" edges={['top']}>
      <View className="flex-row items-center gap-2 px-4 py-3">
        {router.canGoBack() && (
          <Pressable onPress={() => router.back()} hitSlop={8}>
            <Ionicons name="arrow-back" size={24} color="#1B6EC2" />
          </Pressable>
        )}
        <Text className="text-lg font-semibold text-foreground">{title}</Text>
      </View>
      <View className="flex-1 items-center justify-center px-8">
        <Text className="text-center text-base text-muted-foreground">
          {title} — kommer snart.
        </Text>
      </View>
    </SafeAreaView>
  );
}
