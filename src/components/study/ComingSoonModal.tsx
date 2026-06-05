import { Modal, Pressable, View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Card, Button } from '@/components/kit';
import { theme } from '@/theme';

export function ComingSoonModal({
  visible,
  title,
  message,
  icon,
  iconTint,
  okLabel,
  onClose,
}: {
  visible: boolean;
  title: string;
  message: string;
  icon: keyof typeof Ionicons.glyphMap;
  iconTint: string;
  okLabel: string;
  onClose: () => void;
}) {
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <Pressable
        className="flex-1 items-center justify-center bg-black/50 p-6"
        onPress={onClose}
      >
        <Pressable onPress={(e) => e.stopPropagation()}>
          <Card elevation="lg" className="w-full max-w-sm overflow-hidden border-primary/20">
            <View className="items-center bg-primary px-6 py-8" style={theme.shadow.md}>
              <View className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-white/10" />
              <View
                className="relative h-16 w-16 items-center justify-center rounded-2xl bg-white/15"
                style={theme.shadow.sm}
              >
                <Ionicons name={icon} size={32} color={iconTint} />
              </View>
              <View className="relative mt-4 self-stretch rounded-full border border-secondary/50 bg-secondary/20 px-3 py-1">
                <Text className="text-center text-xs font-bold uppercase tracking-wider text-secondary-foreground">
                  {title}
                </Text>
              </View>
            </View>
            <View className="gap-5 p-6">
              <Text className="text-center text-base leading-relaxed text-muted-foreground">
                {message}
              </Text>
              <Button className="w-full" onPress={onClose}>
                {okLabel}
              </Button>
            </View>
          </Card>
        </Pressable>
      </Pressable>
    </Modal>
  );
}
