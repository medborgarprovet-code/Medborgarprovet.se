import { Redirect, Stack } from 'expo-router';
import { Platform } from 'react-native';
import { colors } from '@/theme';

export default function AuthLayout() {
  if (Platform.OS === 'web') {
    return <Redirect href="/landing" />;
  }

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: colors.background },
      }}
    />
  );
}
