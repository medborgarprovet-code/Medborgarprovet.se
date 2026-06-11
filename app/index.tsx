import { Redirect, useLocalSearchParams } from 'expo-router';
import { View, ActivityIndicator, StyleSheet, Platform } from 'react-native';
import { useAuth } from '@/providers/AuthProvider';
import { Logo } from '@/components/Logo';
import { colors } from '@/theme';

const BLUE = colors.brandBlue;

export default function Index() {
  const { session, loading } = useAuth();
  const { checkout, payment } = useLocalSearchParams<{
    checkout?: string;
    payment?: string;
  }>();

  if (loading) {
    return (
      <View style={styles.loading}>
        <Logo size="md" />
        <ActivityIndicator size="small" color={colors.brandYellow} style={styles.spinner} />
      </View>
    );
  }

  if (session) {
    if (Platform.OS === 'web') {
      return <Redirect href="/(tabs)/study" />;
    }
    return <Redirect href="/(tabs)" />;
  }

  // Web visitors get the marketing landing page; native keeps the app's
  // welcome/login flow.
  if (Platform.OS === 'web') {
    if (checkout || payment) {
      return (
        <Redirect
          href={{
            pathname: '/landing',
            params: {
              ...(checkout ? { checkout: String(checkout) } : {}),
              ...(payment ? { payment: String(payment) } : {}),
            },
          }}
        />
      );
    }
    return <Redirect href="/landing" />;
  }

  return <Redirect href="/(auth)/login" />;
}

const styles = StyleSheet.create({
  loading: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: BLUE,
    gap: 24,
  },
  spinner: {
    marginTop: 8,
  },
});
