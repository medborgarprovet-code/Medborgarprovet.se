import { useRef, useState, type ReactNode } from 'react';
import {
  View,
  Text,
  Pressable,
  ScrollView,
  TextInput,
  Modal,
  Platform,
  type NativeSyntheticEvent,
  type TextInputKeyPressEventData,
} from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { WebMarketingNav } from '@/components/web/WebMarketingNav';
import { WebMarketingFooter } from '@/components/web/WebMarketingFooter';
import { AppStoreBadges } from '@/components/web/AppStoreBadges';
import { useMarketingNavigation } from '@/hooks/useMarketingNavigation';
import { LandingRotatingTagline } from '@/components/landing/LandingRotatingTagline';
import { LanguageList } from '@/components/welcome/LanguageList';
import { useAuth } from '@/providers/AuthProvider';
import { useLanguage } from '@/providers/I18nProvider';
import { getLanguageInfo, type LanguageCode } from '@/i18n/languages';
import type { LandingStrings } from '@/i18n/landingStrings';
import { startStripeCheckout } from '@/lib/stripe-checkout';
import { supabase } from '@/lib/supabase';
import { toast } from '@/lib/toast';
import { isEmailNotConfirmedError } from '@/lib/oauth';
import { isGoogleWebSignInEnabled } from '@/lib/config';
import { GoogleWebSignInButton } from '@/components/auth/GoogleWebSignInButton';
import { colors, theme } from '@/theme';

const MAX_W = 1140;

const PLAN_META = [
  { id: 'free' as const, price: '0', popular: false },
  { id: 'flex' as const, price: '99', popular: true },
  { id: 'four' as const, price: '299', popular: false },
];

const TRUST_VALUES = ['6', '100+', '24h'] as const;

type AuthMode = 'login' | 'register';

type PostAuthAction = 'study' | 'forum' | 'checkout-flex' | 'checkout-four' | 'home';

function SectionLabel({ children }: { children: string }) {
  return (
    <Text className="text-center text-xs font-semibold uppercase tracking-[2.5px] text-primary/70">
      {children}
    </Text>
  );
}

function LandingHoverCard({
  emphasized = false,
  className = '',
  children,
}: {
  emphasized?: boolean;
  className?: string;
  children: ReactNode;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <Pressable
      className={`overflow-hidden rounded-[28px] bg-white p-8 ${className}`}
      style={[
        emphasized ? theme.shadow.lg : theme.shadow.md,
        hovered && (emphasized ? theme.shadow.hero : theme.shadow.lg),
        emphasized
          ? { borderWidth: 2, borderColor: 'rgba(245, 197, 24, 0.4)' }
          : { borderWidth: 1, borderColor: 'rgba(27, 110, 194, 0.08)' },
        Platform.OS === 'web' &&
          ({
            transitionProperty: 'transform, box-shadow',
            transitionDuration: '250ms',
            transitionTimingFunction: 'ease',
            transform: hovered ? 'translateY(-6px)' : 'translateY(0)',
            cursor: 'default',
          } as object),
      ]}
      onHoverIn={() => setHovered(true)}
      onHoverOut={() => setHovered(false)}
    >
      {children}
    </Pressable>
  );
}

export default function LandingScreen() {
  const { session, signIn, signUp, signInWithGoogle, resendVerificationEmail } = useAuth();
  const { language, landing, isRtl } = useLanguage();
  const currentLanguage = getLanguageInfo(language);

  const scrollRef = useRef<ScrollView>(null);
  const offsets = useRef<Record<string, number>>({});
  const postAuthAction = useRef<PostAuthAction>('home');

  const [authVisible, setAuthVisible] = useState(false);
  const [authMode, setAuthMode] = useState<AuthMode>('login');
  const [langVisible, setLangVisible] = useState(false);
  const [checkoutLoading, setCheckoutLoading] = useState<string | null>(null);

  function scrollToSection(key: string) {
    const y = offsets.current[key];
    if (typeof y === 'number') {
      scrollRef.current?.scrollTo({ y: Math.max(0, y - 24), animated: true });
    }
  }

  const { handleNav: marketingNav, goHome } = useMarketingNavigation(scrollToSection);

  function openAuth(mode: AuthMode, after: PostAuthAction = 'home') {
    postAuthAction.current = after;
    setAuthMode(mode);
    setAuthVisible(true);
  }

  function handleAuthSuccess() {
    const action = postAuthAction.current;
    postAuthAction.current = 'home';
    setAuthVisible(false);

    if (Platform.OS === 'web') {
      switch (action) {
        case 'checkout-flex':
          void runCheckout('flex');
          break;
        case 'checkout-four':
          void runCheckout('four');
          break;
        case 'study':
        case 'forum':
          scrollToSection('app');
          break;
        default:
          router.replace('/(tabs)/study');
          break;
      }
      return;
    }

    switch (action) {
      case 'study':
        router.replace('/(tabs)/study');
        break;
      case 'forum':
        router.replace('/(tabs)/forum');
        break;
      case 'checkout-flex':
        void runCheckout('flex');
        break;
      case 'checkout-four':
        void runCheckout('four');
        break;
      default:
        router.replace('/(tabs)');
    }
  }

  function goToStudy() {
    if (session) {
      if (Platform.OS === 'web') {
        scrollToSection('app');
      } else {
        router.push('/(tabs)/study');
      }
    } else {
      openAuth('register', 'study');
    }
  }

  function goToForum() {
    if (session) {
      if (Platform.OS === 'web') {
        scrollToSection('app');
      } else {
        router.push('/(tabs)/forum');
      }
    } else {
      openAuth('login', 'forum');
    }
  }

  async function runCheckout(planId: 'flex' | 'four') {
    if (!session) {
      openAuth('register', planId === 'flex' ? 'checkout-flex' : 'checkout-four');
      return;
    }
    setCheckoutLoading(planId);
    try {
      await startStripeCheckout(
        planId === 'flex' ? 'premium' : 'fourmonth',
        'landing',
      );
    } catch (e) {
      toast.error(e instanceof Error ? e.message : landing.checkoutError);
    } finally {
      setCheckoutLoading(null);
    }
  }

  function handleNav(key: string) {
    if (key === 'forum') {
      goToForum();
      return;
    }
    marketingNav(key);
  }

  function handlePlan(planId: 'free' | 'flex' | 'four') {
    if (planId === 'free') {
      goToStudy();
    } else {
      void runCheckout(planId);
    }
  }

  const trustLabels = [
    landing.trust.languages,
    landing.trust.quizQuestions,
    landing.trust.legalResponse,
  ];

  return (
    <View className="flex-1 bg-[#F7F9FC]" style={isRtl ? { direction: 'rtl' } : undefined}>
      <ScrollView
        ref={scrollRef}
        contentContainerClassName="pb-0"
        showsVerticalScrollIndicator={false}
      >
        {/* Hero — nav lives inside gradient for a seamless top */}
        <View className="overflow-hidden">
          <LinearGradient
            colors={['#003D7A', '#005EB8', '#0A74D6']}
            locations={[0, 0.5, 1]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <WebMarketingNav
              variant="hero"
              labels={landing.nav}
              app={landing.app}
              authLabel={landing.footer.loginRegister}
              myStudyLabel={landing.app.title}
              currentLanguage={currentLanguage.nativeLabel}
              isLoggedIn={!!session}
              onNav={handleNav}
              onLangOpen={() => setLangVisible(true)}
              onAuth={() => openAuth('login')}
              onLoggedIn={() => router.replace('/(tabs)/study')}
              onHome={() => scrollRef.current?.scrollTo({ y: 0, animated: true })}
            />

            <View
              className="relative mx-auto w-full items-center px-6 pb-28 pt-10"
              style={{ maxWidth: MAX_W }}
            >
              <Text className="text-center text-[2.75rem] font-extrabold leading-[1.1] tracking-tight text-primary-foreground">
                {landing.hero.titleLine1}{'\n'}
                <Text className="text-secondary">{landing.hero.titleHighlight}</Text>
              </Text>

              <LandingRotatingTagline />

              <View className="mt-10 flex-row flex-wrap items-center justify-center gap-4">
                <Pressable
                  className="rounded-full bg-secondary px-8 py-4 active:opacity-95"
                  style={theme.shadow.gold}
                  onPress={goToStudy}
                >
                  <Text className="text-base font-bold text-secondary-foreground">
                    {landing.hero.ctaStudy}
                  </Text>
                </Pressable>
                <Pressable
                  className="rounded-full bg-white/10 px-8 py-4 active:bg-white/15"
                  onPress={() => scrollToSection('pricing')}
                >
                  <Text className="text-base font-semibold text-primary-foreground">
                    {landing.hero.ctaPlans}
                  </Text>
                </Pressable>
              </View>

              <View className="mt-16 flex-row flex-wrap items-center justify-center gap-12">
                {TRUST_VALUES.map((value, i) => (
                  <View key={value} className="items-center">
                    <Text className="text-2xl font-bold text-primary-foreground">{value}</Text>
                    <Text className="mt-0.5 text-xs uppercase tracking-wider text-primary-foreground/60">
                      {trustLabels[i]}
                    </Text>
                  </View>
                ))}
              </View>
            </View>

            {/* Soft fade into page background */}
            <LinearGradient
              colors={['transparent', '#F7F9FC']}
              style={{ height: 80, width: '100%' }}
            />
          </LinearGradient>
        </View>

        {/* Features */}
        <View
          onLayout={(e) => {
            offsets.current.features = e.nativeEvent.layout.y;
          }}
          className="mx-auto w-full px-6 py-20"
          style={{ maxWidth: MAX_W }}
        >
          <SectionLabel>{landing.features.sectionLabel}</SectionLabel>
          <Text className="mt-3 text-center text-3xl font-bold tracking-tight text-foreground">
            {landing.features.title}
          </Text>

          <View className="mt-12 flex-row flex-wrap items-stretch justify-center gap-6">
            {landing.features.items.map((f) => (
              <LandingHoverCard key={f.title} className="min-w-[280px] flex-1">
                <Text className="text-lg font-bold text-foreground">{f.title}</Text>
                <Text className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {f.desc}
                </Text>
              </LandingHoverCard>
            ))}
          </View>
        </View>

        {/* Pricing */}
        <View
          onLayout={(e) => {
            offsets.current.pricing = e.nativeEvent.layout.y;
          }}
          className="py-24"
        >
          <View className="mx-auto w-full px-6" style={{ maxWidth: MAX_W }}>
            <SectionLabel>{landing.pricing.sectionLabel}</SectionLabel>
            <Text className="mt-3 text-center text-3xl font-bold tracking-tight text-foreground">
              {landing.pricing.title}
            </Text>
            <Text className="mx-auto mt-3 max-w-lg text-center text-base text-muted-foreground">
              {landing.pricing.subtitle}
            </Text>

            <View className="mt-14 flex-row flex-wrap items-stretch justify-center gap-6">
              {PLAN_META.map((meta) => {
                const plan = landing.pricing[meta.id];
                return (
                <LandingHoverCard key={meta.id} emphasized={meta.popular} className="min-w-[280px] flex-1 web:flex web:flex-col">
                  {meta.popular ? (
                    <View className="mb-4 self-start rounded-full bg-secondary/90 px-3.5 py-1">
                      <Text className="text-[11px] font-bold uppercase tracking-wide text-secondary-foreground">
                        {landing.pricing.popular}
                      </Text>
                    </View>
                  ) : (
                    <View className="mb-4 h-[26px]" />
                  )}

                  <Text className="text-xl font-bold text-foreground">{plan.name}</Text>
                  <Text className="mt-1 text-sm text-muted-foreground">{plan.tagline}</Text>

                  <View className="mt-6 flex-row items-end gap-1.5">
                    <Text className="text-5xl font-extrabold tracking-tight text-primary">
                      {meta.price}
                    </Text>
                    <Text className="mb-2 text-sm font-medium text-muted-foreground">
                      {plan.unit}
                    </Text>
                  </View>

                  <View className="mt-6 flex-1 gap-2.5">
                    {plan.features.map((feat) => (
                      <Text key={feat} className="text-sm leading-relaxed text-foreground/90">
                        · {feat}
                      </Text>
                    ))}
                  </View>

                  <Pressable
                    className={`mt-8 items-center rounded-full py-3.5 active:opacity-90 ${
                      meta.popular ? 'bg-primary' : 'bg-primary/8'
                    }`}
                    style={meta.popular ? theme.shadow.button : undefined}
                    disabled={checkoutLoading === meta.id}
                    onPress={() => handlePlan(meta.id)}
                  >
                    <Text
                      className={`text-sm font-bold ${
                        meta.popular ? 'text-primary-foreground' : 'text-primary'
                      }`}
                    >
                      {checkoutLoading === meta.id ? landing.pricing.openingCheckout : plan.cta}
                    </Text>
                  </Pressable>
                </LandingHoverCard>
              );
              })}
            </View>
          </View>
        </View>

        {/* Legal advice */}
        <View
          onLayout={(e) => {
            offsets.current.legal = e.nativeEvent.layout.y;
          }}
          className="py-24"
        >
          <View className="mx-auto w-full px-6" style={{ maxWidth: MAX_W }}>
            <View className="items-center">
              <SectionLabel>{landing.legal.sectionLabel}</SectionLabel>
              <Text className="mt-3 text-center text-3xl font-bold tracking-tight text-foreground">
                {landing.legal.title}
              </Text>
              <Text className="mx-auto mt-3 max-w-lg text-center text-base leading-relaxed text-muted-foreground">
                {landing.legal.subtitle}
              </Text>
            </View>

            <LandingHoverCard className="mx-auto mt-12 w-full max-w-[640px]">
              <LegalForm copy={landing.legal} />
            </LandingHoverCard>
          </View>
        </View>

        {/* App download */}
        <View
          onLayout={(e) => {
            offsets.current.app = e.nativeEvent.layout.y;
          }}
          className="bg-white py-24"
        >
          <View className="mx-auto w-full items-center px-6" style={{ maxWidth: MAX_W }}>
            <SectionLabel>{landing.app.sectionLabel}</SectionLabel>
            <Text className="mt-3 text-center text-3xl font-bold tracking-tight text-foreground">
              {landing.app.title}
            </Text>
            <Text className="mx-auto mt-3 max-w-lg text-center text-base leading-relaxed text-muted-foreground">
              {landing.app.subtitle}
            </Text>
            <View className="mt-10">
              <AppStoreBadges
                appStoreLabel={landing.app.appStore}
                playStoreLabel={landing.app.playStore}
              />
            </View>
          </View>
        </View>

        <WebMarketingFooter footer={landing.footer} app={landing.app} onNav={handleNav} />
      </ScrollView>

      <AuthModal
        visible={authVisible}
        mode={authMode}
        copy={landing.auth}
        onChangeMode={setAuthMode}
        onClose={() => {
          postAuthAction.current = 'home';
          setAuthVisible(false);
        }}
        onSuccess={handleAuthSuccess}
        signIn={signIn}
        signUp={signUp}
        signInWithGoogle={signInWithGoogle}
        resendVerificationEmail={resendVerificationEmail}
      />

      <Modal visible={langVisible} transparent animationType="fade">
        <View className="flex-1 items-center justify-center p-6">
          <Pressable
            className="absolute inset-0 bg-black/50"
            onPress={() => setLangVisible(false)}
          />
          <View
            className="relative w-full rounded-3xl bg-card p-6"
            style={{ maxWidth: 420, ...theme.shadow.lg }}
          >
            <Text className="mb-5 text-center text-lg font-bold text-foreground">
              {landing.chooseLanguage}
            </Text>
            <LanguageList
              selected={language as LanguageCode}
              onSelect={() => setLangVisible(false)}
            />
          </View>
        </View>
      </Modal>
    </View>
  );
}

function AuthModal({
  visible,
  mode,
  copy,
  onChangeMode,
  onClose,
  onSuccess,
  signIn,
  signUp,
  signInWithGoogle,
  resendVerificationEmail,
}: {
  visible: boolean;
  mode: AuthMode;
  copy: LandingStrings['auth'];
  onChangeMode: (m: AuthMode) => void;
  onClose: () => void;
  onSuccess: () => void;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string) => Promise<{ needsEmailVerification: boolean }>;
  signInWithGoogle: () => Promise<void>;
  resendVerificationEmail: (email: string) => Promise<void>;
}) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [info, setInfo] = useState('');
  const [showResendVerification, setShowResendVerification] = useState(false);
  const isLogin = mode === 'login';

  async function submit() {
    setError('');
    setInfo('');
    setShowResendVerification(false);
    setLoading(true);
    try {
      if (isLogin) {
        await signIn(email.trim(), password);
        onSuccess();
      } else {
        const { needsEmailVerification } = await signUp(email.trim(), password);
        if (needsEmailVerification) {
          setInfo(copy.verifyEmailSent);
        } else {
          onSuccess();
        }
      }
    } catch (e) {
      if (isLogin && isEmailNotConfirmedError(e)) {
        setError(copy.emailNotConfirmed);
        setShowResendVerification(true);
      } else {
        setError(e instanceof Error ? e.message : copy.errorGeneric);
      }
    } finally {
      setLoading(false);
    }
  }

  async function resendVerification() {
    if (!email.trim()) return;
    setError('');
    setLoading(true);
    try {
      await resendVerificationEmail(email.trim());
      setInfo(copy.verificationResent);
      setShowResendVerification(false);
    } catch (e) {
      setError(e instanceof Error ? e.message : copy.errorGeneric);
    } finally {
      setLoading(false);
    }
  }

  async function google() {
    setError('');
    setInfo('');
    try {
      await signInWithGoogle();
      if (Platform.OS !== 'web') {
        onSuccess();
      }
    } catch (e) {
      const msg = e instanceof Error ? e.message : copy.errorGeneric;
      if (msg !== 'OAuth cancelled') setError(msg);
    }
  }

  function onKeyPress(e: NativeSyntheticEvent<TextInputKeyPressEventData>) {
    if (e.nativeEvent.key === 'Enter') submit();
  }

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <Pressable
        className="flex-1 items-center justify-center bg-black/70 p-6"
        onPress={onClose}
      >
        <Pressable
          className="w-full overflow-hidden rounded-[32px] bg-card"
          style={{ maxWidth: 440, ...theme.shadow.lg }}
          onPress={(e) => e.stopPropagation()}
        >
          <LinearGradient
            colors={['#005EB8', '#003D7A']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={{ paddingHorizontal: 28, paddingTop: 28, paddingBottom: 20 }}
          >
            <View className="flex-row items-center justify-between">
              <View className="flex-1 flex-row rounded-full bg-white/10 p-1">
                <Pressable
                  className={`flex-1 items-center rounded-full py-2.5 ${isLogin ? 'bg-white' : ''}`}
                  onPress={() => onChangeMode('login')}
                >
                  <Text
                    className={`text-sm font-semibold ${
                      isLogin ? 'text-primary' : 'text-primary-foreground/70'
                    }`}
                  >
                    {copy.login}
                  </Text>
                </Pressable>
                <Pressable
                  className={`flex-1 items-center rounded-full py-2.5 ${!isLogin ? 'bg-white' : ''}`}
                  onPress={() => onChangeMode('register')}
                >
                  <Text
                    className={`text-sm font-semibold ${
                      !isLogin ? 'text-primary' : 'text-primary-foreground/70'
                    }`}
                  >
                    {copy.register}
                  </Text>
                </Pressable>
              </View>
              <Pressable className="ml-3 p-1" onPress={onClose} hitSlop={8}>
                <Ionicons name="close" size={22} color="rgba(255,255,255,0.7)" />
              </Pressable>
            </View>

            <Text className="mt-5 text-xl font-bold text-primary-foreground">
              {isLogin ? copy.welcomeBack : copy.createAccount}
            </Text>
            <Text className="mt-1 text-sm text-primary-foreground/70">
              {isLogin ? copy.loginSubtitle : copy.registerSubtitle}
            </Text>
          </LinearGradient>

          <View className="gap-4 p-7">
            <View className="gap-1.5">
              <Text className="text-sm font-medium text-foreground">{copy.email}</Text>
              <TextInput
                value={email}
                onChangeText={setEmail}
                placeholder={copy.emailPlaceholder}
                placeholderTextColor={colors.textMuted}
                autoCapitalize="none"
                keyboardType="email-address"
                inputMode="email"
                className="rounded-2xl bg-muted/50 px-4 py-3.5 text-base text-foreground"
              />
            </View>
            <View className="gap-1.5">
              <Text className="text-sm font-medium text-foreground">{copy.password}</Text>
              <TextInput
                value={password}
                onChangeText={setPassword}
                placeholder={copy.password}
                placeholderTextColor={colors.textMuted}
                secureTextEntry
                onKeyPress={onKeyPress}
                className="rounded-2xl bg-muted/50 px-4 py-3.5 text-base text-foreground"
              />
            </View>

            {error ? (
              <View className="rounded-2xl bg-destructive/5 px-4 py-3">
                <Text className="text-sm text-destructive">{error}</Text>
              </View>
            ) : null}

            {info ? (
              <View className="rounded-2xl bg-primary/5 px-4 py-3">
                <Text className="text-sm text-primary">{info}</Text>
              </View>
            ) : null}

            {showResendVerification ? (
              <Pressable className="items-center py-1 active:opacity-70" onPress={resendVerification}>
                <Text className="text-sm font-semibold text-primary">{copy.resendVerification}</Text>
              </Pressable>
            ) : null}

            <Pressable
              className="items-center rounded-full bg-primary py-3.5 active:opacity-90"
              style={theme.shadow.button}
              disabled={loading}
              onPress={submit}
            >
              <Text className="text-base font-bold text-primary-foreground">
                {loading ? copy.wait : isLogin ? copy.login : copy.register}
              </Text>
            </Pressable>

            <Text className="text-center text-xs font-medium text-muted-foreground">
              {copy.or}
            </Text>

            {Platform.OS === 'web' && isGoogleWebSignInEnabled() ? (
              <GoogleWebSignInButton
                label={copy.google}
                disabled={loading}
                onSuccess={onSuccess}
                onError={setError}
              />
            ) : (
              <Pressable
                className="flex-row items-center justify-center gap-2.5 rounded-full bg-muted/40 py-3.5 active:bg-muted/60"
                onPress={google}
              >
                <Ionicons name="logo-google" size={18} color={colors.text} />
                <Text className="text-base font-semibold text-foreground">
                  {copy.google}
                </Text>
              </Pressable>
            )}
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

function LegalForm({ copy }: { copy: LandingStrings['legal'] }) {
  const [question, setQuestion] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [contact, setContact] = useState<'email' | 'phone'>('email');
  const [lang, setLang] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);

  async function submit() {
    if (!question.trim() || !email.trim()) {
      toast.error(copy.fillRequired);
      return;
    }
    setSubmitting(true);
    try {
      await supabase.from('legal_questions').insert({
        question: question.trim(),
        email: email.trim(),
        phone: phone.trim() || null,
        contact_method: contact,
        preferred_language: lang || null,
      });
    } catch {
      // ignore
    } finally {
      setSubmitting(false);
      setSent(true);
    }
  }

  if (sent) {
    return (
      <View className="items-center py-4">
        <Ionicons name="checkmark-circle" size={40} color={colors.primary} />
        <Text className="mt-5 text-center text-xl font-bold text-foreground">
          {copy.successTitle}
        </Text>
        <Text className="mt-2 text-center text-sm leading-relaxed text-muted-foreground">
          {copy.successBody}
        </Text>
      </View>
    );
  }

  return (
    <View className="gap-5">
        <View className="gap-1.5">
          <Text className="text-sm font-semibold text-foreground">{copy.questionLabel}</Text>
          <TextInput
            value={question}
            onChangeText={setQuestion}
            placeholder={copy.questionPlaceholder}
            placeholderTextColor={colors.textMuted}
            multiline
            numberOfLines={4}
            className="min-h-[120px] border-b border-border/60 py-3 text-base text-foreground"
            style={{ textAlignVertical: 'top' }}
          />
        </View>

        <View className="flex-row flex-wrap gap-4">
          <View className="min-w-[200px] flex-1 gap-1.5">
            <Text className="text-sm font-semibold text-foreground">{copy.emailLabel}</Text>
            <TextInput
              value={email}
              onChangeText={setEmail}
              placeholder={copy.emailPlaceholder}
              placeholderTextColor={colors.textMuted}
              autoCapitalize="none"
              keyboardType="email-address"
              inputMode="email"
              className="border-b border-border/60 py-3 text-base text-foreground"
            />
          </View>
          <View className="min-w-[200px] flex-1 gap-1.5">
            <Text className="text-sm font-semibold text-foreground">{copy.phoneLabel}</Text>
            <TextInput
              value={phone}
              onChangeText={setPhone}
              placeholder={copy.phonePlaceholder}
              placeholderTextColor={colors.textMuted}
              keyboardType="phone-pad"
              inputMode="tel"
              className="border-b border-border/60 py-3 text-base text-foreground"
            />
          </View>
        </View>

        <View className="gap-2.5">
          <Text className="text-sm font-semibold text-foreground">
            {copy.contactLabel}
          </Text>
          <View className="flex-row gap-4">
            <Radio label={copy.contactEmail} selected={contact === 'email'} onPress={() => setContact('email')} />
            <Radio label={copy.contactPhone} selected={contact === 'phone'} onPress={() => setContact('phone')} />
          </View>
        </View>

        <View className="gap-2.5">
          <Text className="text-sm font-semibold text-foreground">{copy.replyLangLabel}</Text>
          <View className="flex-row flex-wrap gap-2">
            {copy.replyLangs.map((l) => (
              <Pressable
                key={l}
                className="px-1 py-1 active:opacity-70"
                onPress={() => setLang(l)}
              >
                <Text
                  className={`text-sm font-medium ${
                    lang === l ? 'text-primary underline' : 'text-muted-foreground'
                  }`}
                >
                  {l}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>

        <Pressable
          className="mt-2 items-center rounded-full bg-primary py-4 active:opacity-90"
          style={theme.shadow.button}
          disabled={submitting}
          onPress={submit}
        >
          <Text className="text-base font-bold text-primary-foreground">
            {submitting ? copy.submitting : copy.submit}
          </Text>
        </Pressable>
    </View>
  );
}

function Radio({
  label,
  selected,
  onPress,
}: {
  label: string;
  selected: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable className="flex-row items-center gap-2.5" onPress={onPress}>
      <View
        className={`h-5 w-5 items-center justify-center rounded-full ${
          selected ? 'bg-primary' : 'bg-muted/60'
        }`}
      >
        {selected && <Ionicons name="checkmark" size={12} color="#fff" />}
      </View>
      <Text className="text-sm font-medium text-foreground">{label}</Text>
    </Pressable>
  );
}
