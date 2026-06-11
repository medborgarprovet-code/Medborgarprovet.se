import { useState } from 'react';
import { startStripeCheckout, startStripeCustomerPortal } from '@/lib/stripe-checkout';
import { useTranslation } from 'react-i18next';
import { ScrollView, View, Text, Modal, Alert, Linking, Platform, Pressable } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Screen, Card, Badge, Button, Input } from '@/components/kit';
import type { PurchasesPackage } from 'react-native-purchases';
import { LanguagePicker } from '@/components/LanguagePicker';
import { WebPageHeader } from '@/components/web/WebPageHeader';
import { useAuth } from '@/providers/AuthProvider';
import { useUserRole } from '@/hooks/useUserRole';
import { useSubscription } from '@/providers/SubscriptionProvider';
import { useLanguage } from '@/providers/I18nProvider';
import { supabase } from '@/lib/supabase';
import { config } from '@/lib/config';
import { toast } from '@/lib/toast';
import { colors, theme } from '@/theme';

const LOCALE_MAP: Record<string, string> = {
  sv: 'sv-SE',
  en: 'en-GB',
  ar: 'ar',
  so: 'so-SO',
  fa: 'fa-IR',
  tr: 'tr-TR',
};

function MenuRow({
  icon,
  tint,
  label,
  onPress,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  tint: string;
  label: string;
  onPress: () => void;
}) {
  return (
    <Pressable
      className="flex-row items-center gap-3 px-4 py-3.5 active:bg-muted/40"
      onPress={onPress}
    >
      <View
        className="h-10 w-10 items-center justify-center rounded-xl"
        style={{ backgroundColor: `${tint}18` }}
      >
        <Ionicons name={icon} size={20} color={tint} />
      </View>
      <Text className="flex-1 text-base font-medium text-foreground">{label}</Text>
      <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
    </Pressable>
  );
}

export default function ProfileScreen() {
  const { user, signOut } = useAuth();
  const { isAdmin } = useUserRole();
  const {
    plan,
    subscribed,
    subscription_end,
    access_end,
    cancel_at_period_end,
    isPremium,
    packages,
    purchase,
    restore,
  } = useSubscription();
  const { currentLanguage, ui } = useLanguage();
  const { t: i18nT } = useTranslation();
  const t = ui.welcome;

  const [checkoutLoading, setCheckoutLoading] = useState<'premium' | 'fourmonth' | null>(
    null,
  );
  const [portalLoading, setPortalLoading] = useState(false);
  const [purchasingId, setPurchasingId] = useState<string | null>(null);
  const [restoring, setRestoring] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState('');
  const [deleting, setDeleting] = useState(false);
  const [signOutOpen, setSignOutOpen] = useState(false);
  const [signingOut, setSigningOut] = useState(false);

  const fmtDate = (iso: string) =>
    new Date(iso).toLocaleDateString(LOCALE_MAP[currentLanguage] || 'sv-SE');

  const handleCheckout = async (which: 'premium' | 'fourmonth') => {
    setCheckoutLoading(which);
    try {
      await startStripeCheckout(which, 'profile');
    } catch (e) {
      Alert.alert(e instanceof Error ? e.message : t.cantStartCheckout);
    } finally {
      setCheckoutLoading(null);
    }
  };

  const handleManageSubscription = async () => {
    setPortalLoading(true);
    try {
      await startStripeCustomerPortal();
    } catch (e) {
      Alert.alert(e instanceof Error ? e.message : t.cantOpenPortal);
    } finally {
      setPortalLoading(false);
    }
  };

  const handlePurchasePackage = async (pkg: PurchasesPackage) => {
    setPurchasingId(pkg.identifier);
    try {
      await purchase(pkg);
      toast.success(t.thanksForPurchase);
    } catch (e: any) {
      if (!e?.userCancelled) {
        toast.error(e instanceof Error ? e.message : t.cantStartCheckout);
      }
    } finally {
      setPurchasingId(null);
    }
  };

  const handleRestore = async () => {
    setRestoring(true);
    try {
      await restore();
      toast.success('Köp återställda');
    } catch (e) {
      toast.error(e instanceof Error ? e.message : 'Kunde inte återställa köp');
    } finally {
      setRestoring(false);
    }
  };

  const handleDeleteAccount = async () => {
    if (deleteConfirm !== 'RADERA') {
      Alert.alert('Skriv RADERA för att bekräfta');
      return;
    }
    setDeleting(true);
    try {
      const { error } = await supabase.functions.invoke('delete-account');
      if (error) throw error;
      setDeleteOpen(false);
      await signOut();
      router.replace('/(auth)/login');
    } catch (e) {
      Alert.alert(e instanceof Error ? e.message : 'Kunde inte radera kontot');
      setDeleting(false);
    }
  };

  const confirmSignOut = async () => {
    setSigningOut(true);
    try {
      await signOut();
      router.replace('/(auth)/login');
    } finally {
      setSigningOut(false);
      setSignOutOpen(false);
    }
  };

  const planText =
    plan === 'premium' && isPremium
      ? t.premium
      : plan === 'fourmonth' && isPremium
        ? t.fourMonth
        : t.free;

  return (
    <Screen edges={['top']}>
      {Platform.OS === 'web' ? (
        <WebPageHeader title={t.yourProfile} subtitle={user?.email ?? ''} />
      ) : null}
      <ScrollView contentContainerClassName="pb-12">
        <View className={Platform.OS === 'web' ? 'flex-col gap-6 lg:flex-row lg:items-start' : 'gap-4'}>
          {/* Left column — identity & navigation */}
          <View className={Platform.OS === 'web' ? 'gap-5 lg:w-[320px] lg:shrink-0' : 'gap-4'}>
            {Platform.OS !== 'web' ? (
        <View className="items-center gap-2 py-2 p-4">
          <View className="h-20 w-20 items-center justify-center rounded-full bg-primary/10">
            <Text className="text-3xl font-bold text-primary">
              {user?.email?.[0]?.toUpperCase() ?? '?'}
            </Text>
          </View>
          <Text className="text-lg font-semibold text-foreground">{user?.email}</Text>
          <View className="flex-row items-center gap-2">
            <Badge variant={isPremium ? 'default' : 'secondary'}>{planText}</Badge>
            {user?.created_at && (
              <Text className="text-xs text-muted-foreground">
                {t.memberSince}: {fmtDate(user.created_at)}
              </Text>
            )}
          </View>
        </View>
        ) : (
          <View className="flex-row items-center gap-4 rounded-2xl border border-border/30 bg-muted/15 p-5">
            <View className="h-14 w-14 items-center justify-center rounded-2xl bg-primary/10">
              <Text className="text-xl font-bold text-primary">
                {user?.email?.[0]?.toUpperCase() ?? '?'}
              </Text>
            </View>
            <View className="min-w-0 flex-1">
              <Text className="font-semibold text-foreground">{user?.email}</Text>
              <View className="mt-2 flex-row flex-wrap items-center gap-2">
                <Badge variant={isPremium ? 'default' : 'secondary'}>{planText}</Badge>
                {user?.created_at ? (
                  <Text className="text-xs text-muted-foreground">
                    {t.memberSince}: {fmtDate(user.created_at)}
                  </Text>
                ) : null}
              </View>
            </View>
          </View>
        )}

            {Platform.OS === 'web' ? (
            <Card className="overflow-hidden">
              <MenuRow
                icon="bar-chart"
                tint={colors.primary}
                label={t.myProgress}
                onPress={() => router.push('/progress')}
              />
              <View className="h-px bg-border/50" />
              <MenuRow
                icon="chatbubbles"
                tint="#7c3aed"
                label={t.forum}
                onPress={() => router.push('/forum')}
              />
              <View className="h-px bg-border/50" />
              <MenuRow
                icon="information-circle"
                tint="#0891b2"
                label={t.aboutTest}
                onPress={() => router.push('/om-medborgarskapsprovet')}
              />
              {isAdmin && (
                <>
                  <View className="h-px bg-border/50" />
                  <MenuRow
                    icon="shield-checkmark"
                    tint="#16a34a"
                    label="Administration"
                    onPress={() => router.push('/admin')}
                  />
                </>
              )}
            </Card>
            ) : null}

            {Platform.OS === 'web' ? (
            <Card>
              <View className="p-4">
                <LanguagePicker />
              </View>
            </Card>
            ) : null}

            {Platform.OS === 'web' ? (
            <>
            <Button
              variant="outline"
              className="w-full border-destructive/40"
              textClassName="text-destructive"
              onPress={() => setSignOutOpen(true)}
            >
              <Ionicons name="log-out-outline" size={18} color="#dc2626" />
              {i18nT('profile.signOut')}
            </Button>

            <Pressable
              className="items-center py-2 active:opacity-70"
              onPress={() => setDeleteOpen(true)}
            >
              <Text className="text-sm text-muted-foreground underline">
                Radera mitt konto
              </Text>
            </Pressable>
            </>
            ) : null}
          </View>

          {/* Subscription + mobile menu */}
          <View className={Platform.OS === 'web' ? 'min-w-0 flex-1' : 'gap-4'}>
        {/* Subscription */}
        <Card elevation="lg" className="overflow-hidden border-primary/20">
          <View className="overflow-hidden bg-primary px-5 py-5" style={theme.shadow.md}>
            <View className="absolute -right-6 -top-6 h-28 w-28 rounded-full bg-white/10" />
            <View className="absolute -bottom-10 -left-4 h-32 w-32 rounded-full bg-secondary/15" />
            <View className="relative flex-row items-start justify-between gap-3">
              <View className="flex-1 flex-row items-center gap-3 min-w-0">
                <View
                  className="h-12 w-12 items-center justify-center rounded-2xl bg-white/15"
                  style={theme.shadow.sm}
                >
                  <Ionicons
                    name={isPremium ? 'star' : 'sparkles'}
                    size={24}
                    color={isPremium ? colors.brandYellow : '#fff'}
                  />
                </View>
                <View className="flex-1 min-w-0">
                  <Text className="text-lg font-bold text-primary-foreground">
                    {t.yourSubscription}
                  </Text>
                  <Text className="mt-1 text-sm leading-relaxed text-primary-foreground/80">
                    {t.manageSubscription}
                  </Text>
                </View>
              </View>
              <View
                className={`rounded-full px-3 py-1.5 ${
                  isPremium ? 'bg-secondary shadow-gold' : 'bg-white/20'
                }`}
                style={isPremium ? theme.shadow.gold : undefined}
              >
                <Text
                  className={`text-xs font-bold ${
                    isPremium ? 'text-secondary-foreground' : 'text-primary-foreground'
                  }`}
                >
                  {planText}
                </Text>
              </View>
            </View>
          </View>

          <View className="gap-4 p-5">
            {plan === 'premium' && subscribed && subscription_end ? (
              cancel_at_period_end ? (
                <View className="gap-1 rounded-xl border border-destructive/30 bg-destructive/10 p-4">
                  <View className="flex-row items-center gap-2">
                    <Ionicons name="alert-circle" size={18} color={colors.error ?? '#dc2626'} />
                    <Text className="text-sm font-semibold text-foreground">{t.cancelled}</Text>
                  </View>
                  <Text className="text-sm leading-relaxed text-muted-foreground">
                    {t.cancelledDesc(fmtDate(subscription_end))}
                  </Text>
                </View>
              ) : (
                <View className="flex-row items-center justify-between rounded-xl bg-muted/40 px-4 py-3">
                  <Text className="text-sm text-muted-foreground">{t.nextBilling}</Text>
                  <Text className="text-sm font-semibold text-foreground">
                    {fmtDate(subscription_end)}
                  </Text>
                </View>
              )
            ) : null}

            {plan === 'fourmonth' && access_end && (
              <View className="flex-row items-center justify-between rounded-xl bg-muted/40 px-4 py-3">
                <Text className="text-sm text-muted-foreground">{t.accessUntil}</Text>
                <Text className="text-sm font-semibold text-foreground">
                  {fmtDate(access_end)}
                </Text>
              </View>
            )}

            <View className="rounded-xl border border-border/40 bg-muted/20 p-4">
              <Text className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                {t.includedFeatures}
              </Text>
              <View className="gap-2.5">
                {(isPremium ? t.premiumFeatures : t.freeFeatures).map((feature, i) => (
                  <View key={i} className="flex-row items-start gap-2.5">
                    <View className="mt-0.5 h-5 w-5 items-center justify-center rounded-full bg-primary/10">
                      <Ionicons name="checkmark" size={12} color={colors.primary} />
                    </View>
                    <Text className="flex-1 text-sm leading-relaxed text-foreground">
                      {feature}
                    </Text>
                  </View>
                ))}
              </View>
            </View>

            {config.isWeb ? (
              !isPremium ? (
                <View className="gap-3">
                  <Button
                    variant="hero"
                    size="lg"
                    className="w-full"
                    loading={checkoutLoading === 'premium'}
                    disabled={checkoutLoading !== null}
                    onPress={() => handleCheckout('premium')}
                  >
                    {t.upgradeToPremium}
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full"
                    loading={checkoutLoading === 'fourmonth'}
                    disabled={checkoutLoading !== null}
                    onPress={() => handleCheckout('fourmonth')}
                  >
                    {t.buyFourMonth}
                  </Button>
                </View>
              ) : (
                <View className="gap-3">
                  <Button
                    variant="outline"
                    className="w-full"
                    loading={portalLoading}
                    onPress={handleManageSubscription}
                  >
                    {t.manageInStripe}
                  </Button>
                  <Text className="text-center text-xs leading-relaxed text-muted-foreground">
                    {t.stripePortalNote}
                  </Text>
                </View>
              )
            ) : (
              <View className="gap-3">
                {!isPremium &&
                  (packages.length === 0 ? (
                    <Text className="text-center text-sm text-muted-foreground">
                      Inga abonnemang tillgängliga just nu.
                    </Text>
                  ) : (
                    packages.map((pkg) => (
                      <Button
                        key={pkg.identifier}
                        variant="hero"
                        className="w-full"
                        loading={purchasingId === pkg.identifier}
                        disabled={purchasingId !== null}
                        onPress={() => handlePurchasePackage(pkg)}
                      >
                        {`${pkg.product.title} – ${pkg.product.priceString}`}
                      </Button>
                    ))
                  ))}
                <Button variant="outline" className="w-full" loading={restoring} onPress={handleRestore}>
                  Återställ köp
                </Button>
              </View>
            )}
          </View>
        </Card>

            {Platform.OS !== 'web' ? (
              <>
                <Card className="overflow-hidden">
                  <MenuRow
                    icon="bar-chart"
                    tint={colors.primary}
                    label={t.myProgress}
                    onPress={() => router.push('/progress')}
                  />
                  <View className="h-px bg-border/50" />
                  <MenuRow
                    icon="chatbubbles"
                    tint="#7c3aed"
                    label={t.forum}
                    onPress={() => router.push('/forum')}
                  />
                  <View className="h-px bg-border/50" />
                  <MenuRow
                    icon="information-circle"
                    tint="#0891b2"
                    label={t.aboutTest}
                    onPress={() => router.push('/om-medborgarskapsprovet')}
                  />
                  {isAdmin && (
                    <>
                      <View className="h-px bg-border/50" />
                      <MenuRow
                        icon="shield-checkmark"
                        tint="#16a34a"
                        label="Administration"
                        onPress={() => router.push('/admin')}
                      />
                    </>
                  )}
                </Card>

                <Card>
                  <View className="p-4">
                    <LanguagePicker />
                  </View>
                </Card>

                <Button
                  variant="outline"
                  className="w-full border-destructive/40"
                  textClassName="text-destructive"
                  onPress={() => setSignOutOpen(true)}
                >
                  <Ionicons name="log-out-outline" size={18} color="#dc2626" />
                  {i18nT('profile.signOut')}
                </Button>

                <Pressable
                  className="items-center py-2 active:opacity-70"
                  onPress={() => setDeleteOpen(true)}
                >
                  <Text className="text-sm text-muted-foreground underline">
                    Radera mitt konto
                  </Text>
                </Pressable>
              </>
            ) : null}
          </View>
        </View>
      </ScrollView>

      {/* Sign out confirm */}
      <Modal
        visible={signOutOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setSignOutOpen(false)}
      >
        <View className="flex-1 items-center justify-center bg-black/50 p-6">
          <Card className="w-full max-w-sm">
            <View className="items-center gap-3 p-6">
              <View className="h-14 w-14 items-center justify-center rounded-2xl bg-destructive/10">
                <Ionicons name="log-out-outline" size={28} color="#dc2626" />
              </View>
              <Text className="text-lg font-semibold text-foreground">
                {i18nT('profile.signOut')}
              </Text>
              <Text className="text-center text-sm leading-relaxed text-muted-foreground">
                {i18nT('profile.signOutConfirm')}
              </Text>
              <View className="mt-2 w-full gap-2">
                <Button variant="destructive" loading={signingOut} onPress={confirmSignOut}>
                  {i18nT('profile.signOut')}
                </Button>
                <Button
                  variant="ghost"
                  disabled={signingOut}
                  onPress={() => setSignOutOpen(false)}
                >
                  {ui.common.cancel}
                </Button>
              </View>
            </View>
          </Card>
        </View>
      </Modal>

      {/* Delete account confirm */}
      <Modal
        visible={deleteOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setDeleteOpen(false)}
      >
        <View className="flex-1 items-center justify-center bg-black/50 p-6">
          <Card className="w-full">
            <View className="gap-3 p-5">
              <Text className="text-lg font-semibold text-destructive">Är du helt säker?</Text>
              <Text className="text-sm text-muted-foreground">
                Följande raderas permanent: din profil, prenumeration, alla quiz-resultat,
                forum-inlägg, svar, gillningar och all övrig personlig data.
              </Text>
              <Text className="text-sm font-medium text-foreground">
                Skriv RADERA nedan för att bekräfta:
              </Text>
              <Input
                value={deleteConfirm}
                onChangeText={setDeleteConfirm}
                placeholder="RADERA"
                autoCapitalize="characters"
                autoComplete="off"
              />
              <View className="flex-row justify-end gap-2">
                <Button
                  variant="outline"
                  disabled={deleting}
                  onPress={() => {
                    setDeleteOpen(false);
                    setDeleteConfirm('');
                  }}
                >
                  Avbryt
                </Button>
                <Button
                  variant="destructive"
                  loading={deleting}
                  disabled={deleting || deleteConfirm !== 'RADERA'}
                  onPress={handleDeleteAccount}
                >
                  Radera permanent
                </Button>
              </View>
            </View>
          </Card>
        </View>
      </Modal>
    </Screen>
  );
}
