import { Modal, Pressable, View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Card, Button } from '@/components/kit';
import { colors, theme } from '@/theme';

export function UpgradeModal({
  visible,
  title,
  message,
  upgradeLabel,
  cancelLabel,
  onUpgrade,
  onClose,
  guestMode = false,
  registerLabel,
  loginLabel,
  onRegister,
  onLogin,
}: {
  visible: boolean;
  title: string;
  message: string;
  upgradeLabel: string;
  cancelLabel: string;
  onUpgrade: () => void;
  onClose: () => void;
  guestMode?: boolean;
  registerLabel?: string;
  loginLabel?: string;
  onRegister?: () => void;
  onLogin?: () => void;
}) {
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <Pressable
        className="flex-1 items-center justify-center bg-black/50 p-6"
        onPress={onClose}
      >
        <Pressable onPress={(e) => e.stopPropagation()}>
          <Card elevation="lg" className="w-full max-w-sm overflow-hidden border-secondary/30">
            <View className="items-center bg-secondary px-6 py-8" style={theme.shadow.gold}>
              <View className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-black/5" />
              <View
                className="relative h-16 w-16 items-center justify-center rounded-2xl bg-white/40"
                style={theme.shadow.sm}
              >
                <Ionicons name="lock-closed" size={32} color={colors.text} />
              </View>
              <Text className="relative mt-4 text-center text-xl font-bold text-foreground">
                {title}
              </Text>
            </View>
            <View className="gap-4 p-6">
              <Text className="text-center text-base leading-relaxed text-muted-foreground">
                {message}
              </Text>
              {guestMode && registerLabel && loginLabel ? (
                <View className="gap-2">
                  <Button className="w-full" onPress={onRegister}>
                    {registerLabel}
                  </Button>
                  <Button className="w-full" variant="outline" onPress={onLogin}>
                    {loginLabel}
                  </Button>
                  <Button className="w-full" variant="ghost" onPress={onClose}>
                    {cancelLabel}
                  </Button>
                </View>
              ) : (
                <View className="gap-2">
                  <Button className="w-full" variant="hero" onPress={onUpgrade}>
                    {upgradeLabel}
                  </Button>
                  <Button className="w-full" variant="outline" onPress={onClose}>
                    {cancelLabel}
                  </Button>
                </View>
              )}
            </View>
          </Card>
        </Pressable>
      </Pressable>
    </Modal>
  );
}
