import { useState } from 'react';
import { View, Text, Pressable, Modal, Platform } from 'react-native';
import { router, usePathname } from 'expo-router';
import { Logo } from '@/components/Logo';
import { LanguageList } from '@/components/welcome/LanguageList';
import { useAuth } from '@/providers/AuthProvider';
import { useLanguage } from '@/providers/I18nProvider';
import { getLanguageInfo, type LanguageCode } from '@/i18n/languages';
import { getWebAppNavActive } from '@/lib/platform-routing';
import { WEB_NAV_MAX_W } from '@/lib/web-layout';
import { theme } from '@/theme';

const HOME_LABEL: Record<string, string> = {
  sv: 'Hem',
  en: 'Home',
  ar: 'الرئيسية',
  fa: 'خانه',
  so: 'Bogga hore',
  tr: 'Ana sayfa',
};

const PROGRESS_LABEL: Record<string, string> = {
  sv: 'Framsteg',
  en: 'Progress',
  ar: 'التقدم',
  fa: 'پیشرفت',
  so: 'Horumar',
  tr: 'İlerleme',
};

const PROFILE_LABEL: Record<string, string> = {
  sv: 'Profil',
  en: 'Profile',
  ar: 'الملف',
  fa: 'پروفایل',
  so: 'Profile',
  tr: 'Profil',
};

type NavItem = { key: string; label: string; href: string };

/** Website-style top navigation for the logged-in web app. */
export function WebAppNav() {
  const pathname = usePathname();
  const active = getWebAppNavActive(pathname);
  const { signOut, user } = useAuth();
  const { language, landing, translations: tr } = useLanguage();
  const header = tr?.header ?? {};
  const [menuOpen, setMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const currentLanguage = getLanguageInfo(language).nativeLabel;
  const displayName = user?.email?.split('@')[0] ?? '';
  const initial = displayName ? displayName[0].toUpperCase() : '?';

  const items: NavItem[] = [
    { key: 'home', label: HOME_LABEL[language] ?? HOME_LABEL.sv, href: '/(tabs)' },
    {
      key: 'study',
      label: header.studyMaterial ?? landing.nav.study,
      href: '/(tabs)/study',
    },
    { key: 'forum', label: header.forum ?? landing.nav.forum, href: '/(tabs)/forum' },
    {
      key: 'progress',
      label: tr?.nav?.progress ?? PROGRESS_LABEL[language] ?? PROGRESS_LABEL.sv,
      href: '/(tabs)/progress',
    },
    {
      key: 'profile',
      label: tr?.nav?.profile ?? PROFILE_LABEL[language] ?? PROFILE_LABEL.sv,
      href: '/(tabs)/profile',
    },
  ];

  function go(href: string) {
    setMenuOpen(false);
    router.push(href as never);
  }

  async function logout() {
    setMenuOpen(false);
    await signOut();
    router.replace('/landing');
  }

  return (
    <>
      <View
        className="w-full border-b border-border/25 bg-white/95"
        style={
          Platform.OS === 'web'
            ? ({
                position: 'sticky',
                top: 0,
                zIndex: 50,
                backdropFilter: 'blur(10px)',
                WebkitBackdropFilter: 'blur(10px)',
                boxShadow: '0 1px 0 rgba(27,110,194,0.07), 0 8px 32px rgba(27,110,194,0.05)',
              } as object)
            : theme.shadow.sm
        }
      >
        <View
          className="mx-auto w-full flex-row items-center px-4 sm:px-6 lg:px-8"
          style={{ maxWidth: WEB_NAV_MAX_W, height: 68 }}
        >
          <Pressable onPress={() => go('/(tabs)')} className="shrink-0 active:opacity-85">
            <Logo size="sm" />
          </Pressable>

          <View className="hidden min-w-0 flex-1 flex-row items-center justify-center lg:flex">
            {items.map((item) => {
              const isActive = active === item.key;
              return (
                <Pressable
                  key={item.key}
                  className={`web-nav-link mx-0.5 px-3.5 py-2 ${isActive ? 'web-nav-link-active' : ''}`}
                  onPress={() => go(item.href)}
                >
                  <Text
                    className={`text-[15px] ${
                      isActive
                        ? 'font-semibold text-primary'
                        : 'font-medium text-foreground/70'
                    }`}
                  >
                    {item.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          <View className="ml-auto shrink-0 flex-row items-center gap-2 sm:gap-3">
            {displayName ? (
              <Pressable
                className="hidden flex-row items-center gap-2 rounded-full border border-border/40 bg-muted/30 py-1 pl-1 pr-3 md:flex active:bg-muted/50"
                onPress={() => go('/(tabs)/profile')}
              >
                <View className="h-7 w-7 items-center justify-center rounded-full bg-primary/15">
                  <Text className="text-xs font-bold text-primary">{initial}</Text>
                </View>
                <Text className="max-w-[120px] truncate text-sm font-medium text-foreground">
                  {displayName}
                </Text>
              </Pressable>
            ) : null}
            <Pressable
              className="hidden rounded-lg border border-border/50 px-3 py-2 sm:flex active:bg-muted/50"
              onPress={() => setLangOpen(true)}
            >
              <Text className="text-sm font-medium text-foreground">{currentLanguage}</Text>
            </Pressable>
            <Pressable
              className="hidden rounded-lg bg-primary px-4 py-2 md:flex active:opacity-90"
              onPress={logout}
            >
              <Text className="text-sm font-semibold text-primary-foreground">
                {header.logout ?? 'Logga ut'}
              </Text>
            </Pressable>
            <Pressable
              className="rounded-lg border border-border/40 p-2 lg:hidden"
              onPress={() => setMenuOpen(true)}
              accessibilityLabel="Meny"
            >
              <Text className="text-lg font-bold text-foreground">☰</Text>
            </Pressable>
          </View>
        </View>
      </View>

      <Modal visible={menuOpen} transparent animationType="slide">
        <Pressable className="flex-1 bg-black/40" onPress={() => setMenuOpen(false)} />
        <View className="absolute bottom-0 left-0 right-0 rounded-t-3xl bg-white p-6 pb-10">
          <View className="mb-4 h-1 w-10 self-center rounded-full bg-muted" />
          {items.map((item) => (
            <Pressable
              key={item.key}
              className="border-b border-border/30 py-4"
              onPress={() => go(item.href)}
            >
              <Text
                className={`text-base font-medium ${active === item.key ? 'text-primary' : 'text-foreground'}`}
              >
                {item.label}
              </Text>
            </Pressable>
          ))}
          <Pressable className="mt-4 py-3" onPress={() => setLangOpen(true)}>
            <Text className="text-base text-foreground">{currentLanguage}</Text>
          </Pressable>
          <Pressable
            className="mt-4 items-center rounded-xl bg-primary py-3.5"
            onPress={logout}
          >
            <Text className="font-semibold text-primary-foreground">
              {header.logout ?? 'Logga ut'}
            </Text>
          </Pressable>
        </View>
      </Modal>

      <Modal visible={langOpen} transparent animationType="fade">
        <View className="flex-1 items-center justify-center p-6">
          <Pressable className="absolute inset-0 bg-black/50" onPress={() => setLangOpen(false)} />
          <View className="relative w-full rounded-3xl bg-card p-6" style={{ maxWidth: 420 }}>
            <Text className="mb-5 text-center text-lg font-bold text-foreground">
              {landing.chooseLanguage}
            </Text>
            <LanguageList
              selected={language as LanguageCode}
              onSelect={() => setLangOpen(false)}
            />
          </View>
        </View>
      </Modal>
    </>
  );
}
