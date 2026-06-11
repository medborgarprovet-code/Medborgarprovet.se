import { View, Text, Pressable, Platform } from 'react-native';
import { Logo } from '@/components/Logo';
import { theme } from '@/theme';

const MAX_W = 1140;

type TabRoute = { key: string; name: string };
type TabDescriptor = { options: { title?: string } };

type TabBarProps = {
  state: { index: number; routes: TabRoute[] };
  descriptors: Record<string, TabDescriptor>;
  navigation: {
    emit: (event: { type: string; target: string; canPreventDefault?: boolean }) => {
      defaultPrevented: boolean;
    };
    navigate: (name: string) => void;
  };
};

export function WebTopTabBar({ state, descriptors, navigation }: TabBarProps) {
  return (
    <View
      className="border-b border-border/50 bg-white px-6 py-3"
      style={Platform.OS === 'web' ? ({ position: 'sticky', top: 0, zIndex: 50 } as object) : theme.shadow.sm}
    >
      <View
        className="mx-auto w-full flex-row flex-wrap items-center justify-between gap-3"
        style={{ maxWidth: MAX_W }}
      >
        <Pressable onPress={() => navigation.navigate(state.routes[0]?.name ?? 'index')} className="active:opacity-85">
          <Logo size="sm" />
        </Pressable>

        <View className="flex-row flex-wrap items-center justify-center gap-x-1 gap-y-1 sm:gap-x-4">
          {state.routes.map((route, index) => {
            const { options } = descriptors[route.key];
            const label = options.title ?? route.name;
            const isFocused = state.index === index;

            return (
              <Pressable
                key={route.key}
                className={`rounded-full px-3 py-2 sm:px-4 ${isFocused ? 'bg-primary/10' : 'active:bg-muted/60'}`}
                onPress={() => {
                  const event = navigation.emit({
                    type: 'tabPress',
                    target: route.key,
                    canPreventDefault: true,
                  });
                  if (!isFocused && !event.defaultPrevented) {
                    navigation.navigate(route.name);
                  }
                }}
              >
                <Text
                  className={`text-[13px] font-medium ${isFocused ? 'text-primary' : 'text-muted-foreground'}`}
                >
                  {label}
                </Text>
              </Pressable>
            );
          })}
        </View>

        <View className="w-10" />
      </View>
    </View>
  );
}
