import { Tabs } from 'expo-router';
import { Platform, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useLanguage } from '@/providers/I18nProvider';
import { colors, typography, theme } from '@/theme';

const HOME_LABEL: Record<string, string> = {
  sv: 'Hem',
  en: 'Home',
  ar: 'الرئيسية',
  fa: 'خانه',
  so: 'Bogga hore',
  tr: 'Ana sayfa',
};

export default function TabsLayout() {
  const { translations: tr, language } = useLanguage();
  const nav = tr?.nav ?? {};

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarStyle: Platform.OS === 'web' ? { display: 'none' } : styles.tabBar,
        tabBarLabelStyle: styles.tabLabel,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: HOME_LABEL[language] ?? HOME_LABEL.sv,
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home-outline" color={color} size={size} />
          ),
        }}
      />
      <Tabs.Screen
        name="study"
        options={{
          title: nav.study ?? 'Studera',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="book-outline" color={color} size={size} />
          ),
        }}
      />
      <Tabs.Screen
        name="forum"
        options={{
          title: nav.forum ?? 'Forum',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="chatbubbles-outline" color={color} size={size} />
          ),
        }}
      />
      <Tabs.Screen
        name="progress"
        options={{
          title: nav.progress ?? 'Framsteg',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="stats-chart-outline" color={color} size={size} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: nav.profile ?? 'Profil',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="person-outline" color={color} size={size} />
          ),
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: colors.surface,
    borderTopWidth: 0,
    ...theme.shadow.tabBar,
    height: Platform.OS === 'ios' ? 88 : 64,
    paddingTop: 8,
  },
  tabLabel: {
    fontFamily: typography.fontFamily,
    fontSize: 12,
    fontWeight: '500',
  },
});
