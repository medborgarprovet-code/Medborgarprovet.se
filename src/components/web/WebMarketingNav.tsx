import { useState } from 'react';
import { View, Text, Pressable, Modal, Platform } from 'react-native';
import { Logo } from '@/components/Logo';
import type { LandingStrings } from '@/i18n/landingStrings';
import { theme } from '@/theme';

const MAX_W = 1140;

export type NavVariant = 'hero' | 'light';

type Props = {
  variant?: NavVariant;
  labels: LandingStrings['nav'];
  app: LandingStrings['app'];
  authLabel: string;
  myStudyLabel: string;
  currentLanguage: string;
  isLoggedIn: boolean;
  onNav: (key: string) => void;
  onLangOpen: () => void;
  onAuth: () => void;
  onLoggedIn: () => void;
  onHome: () => void;
};

export function WebMarketingNav({
  variant = 'hero',
  labels,
  app,
  authLabel,
  myStudyLabel,
  currentLanguage,
  isLoggedIn,
  onNav,
  onLangOpen,
  onAuth,
  onLoggedIn,
  onHome,
}: Props) {
  const [menuOpen, setMenuOpen] = useState(false);
  const isHero = variant === 'hero';

  const navLinks = [
    { key: 'study', label: labels.study },
    { key: 'about', label: labels.about },
    { key: 'legal', label: labels.legal },
    { key: 'app', label: app.sectionLabel },
    { key: 'omoss', label: labels.omoss },
  ] as const;

  const linkText = isHero ? 'text-primary-foreground/80' : 'text-foreground/70';
  const langBtn = isHero
    ? 'rounded-full bg-white/10 px-3.5 py-2 active:bg-white/15'
    : 'rounded-full bg-muted px-3.5 py-2 active:bg-muted/80';
  const langText = isHero ? 'text-primary-foreground/90' : 'text-foreground';

  function nav(key: string) {
    setMenuOpen(false);
    onNav(key);
  }

  function primaryAction() {
    setMenuOpen(false);
    if (isLoggedIn) {
      onLoggedIn();
    } else {
      onAuth();
    }
  }

  return (
    <>
      <View
        className={`relative z-20 px-6 pb-2 pt-5 ${variant === 'light' ? 'border-b border-border/40 bg-white/95' : ''}`}
        style={Platform.select({
          web: {
            position: variant === 'light' ? ('sticky' as const) : undefined,
            top: 0,
            backdropFilter: 'blur(12px)',
          },
          default: {},
        })}
      >
        <View
          className="mx-auto w-full flex-row items-center justify-between gap-3"
          style={{ maxWidth: MAX_W }}
        >
          <Pressable onPress={onHome} className="active:opacity-85">
            <Logo size="sm" vivid={isHero} />
          </Pressable>

          <View className="hidden flex-row items-center gap-x-8 lg:flex">
            {navLinks.map((l) => (
              <Pressable key={l.key} onPress={() => nav(l.key)} className="active:opacity-70">
                <Text className={`text-[13px] font-medium tracking-wide ${linkText}`}>
                  {l.label}
                </Text>
              </Pressable>
            ))}
          </View>

          <View className="flex-row items-center gap-2">
            <Pressable className={`hidden sm:flex ${langBtn}`} onPress={onLangOpen}>
              <Text className={`text-[13px] font-medium ${langText}`}>{currentLanguage}</Text>
            </Pressable>
            <Pressable
              className={`hidden sm:flex rounded-full px-4 py-2 active:opacity-90 ${
                isHero ? 'bg-secondary' : 'bg-primary'
              }`}
              style={isHero ? theme.shadow.gold : theme.shadow.button}
              onPress={primaryAction}
            >
              <Text
                className={`text-[13px] font-bold ${
                  isHero ? 'text-secondary-foreground' : 'text-primary-foreground'
                }`}
              >
                {isLoggedIn ? myStudyLabel : authLabel}
              </Text>
            </Pressable>
            <Pressable
              className={`rounded-lg p-2 lg:hidden ${isHero ? 'bg-white/10' : 'bg-muted'}`}
              onPress={() => setMenuOpen(true)}
              accessibilityLabel="Meny"
            >
              <Text className={`text-lg font-bold ${langText}`}>☰</Text>
            </Pressable>
          </View>
        </View>
      </View>

      <Modal visible={menuOpen} transparent animationType="slide">
        <Pressable className="flex-1 bg-black/40" onPress={() => setMenuOpen(false)} />
        <View className="absolute bottom-0 left-0 right-0 rounded-t-3xl bg-white p-6 pb-10">
          <View className="mb-4 h-1 w-10 self-center rounded-full bg-muted" />
          {navLinks.map((l) => (
            <Pressable key={l.key} className="border-b border-border/30 py-4" onPress={() => nav(l.key)}>
              <Text className="text-base font-medium text-foreground">{l.label}</Text>
            </Pressable>
          ))}
          <Pressable className="mt-4 flex-row items-center justify-between py-3" onPress={onLangOpen}>
            <Text className="text-base text-foreground">{currentLanguage}</Text>
            <Text className="text-sm text-primary">Byt språk</Text>
          </Pressable>
          <Pressable
            className="mt-4 items-center rounded-full bg-primary py-3.5"
            onPress={primaryAction}
          >
            <Text className="font-bold text-primary-foreground">
              {isLoggedIn ? myStudyLabel : authLabel}
            </Text>
          </Pressable>
        </View>
      </Modal>
    </>
  );
}
