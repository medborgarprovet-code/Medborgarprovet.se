import { useEffect, useMemo, useState } from 'react';
import { ScrollView, View, Text, Pressable, Platform } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Screen, Card, Button, Progress } from '@/components/kit';
import { useAuth } from '@/providers/AuthProvider';
import { useSubscription } from '@/providers/SubscriptionProvider';
import { useLanguage } from '@/providers/I18nProvider';
import { supabase } from '@/lib/supabase';
import { colors, theme } from '@/theme';

const LOCALE_MAP: Record<string, string> = {
  sv: 'sv-SE',
  en: 'en-GB',
  ar: 'ar',
  so: 'so-SO',
  fa: 'fa-IR',
  tr: 'tr-TR',
};

const STATS_LABELS: Record<string, { attempts: string; avg: string; best: string; noData: string }> = {
  sv: { attempts: 'Försök', avg: 'Snitt', best: 'Bäst', noData: 'Gör ditt första quiz för att se din statistik här.' },
  en: { attempts: 'Attempts', avg: 'Average', best: 'Best', noData: 'Take your first quiz to see your stats here.' },
  ar: { attempts: 'محاولات', avg: 'المعدل', best: 'الأفضل', noData: 'أجرِ أول اختبار لك لرؤية إحصائياتك هنا.' },
  fa: { attempts: 'تلاش‌ها', avg: 'میانگین', best: 'بهترین', noData: 'اولین آزمون خود را انجام دهید تا آمارتان را اینجا ببینید.' },
  so: { attempts: 'Isku dayo', avg: 'Celcelis', best: 'Ugu fiican', noData: 'Samee imtixaankaaga ugu horreeya si aad halkan ugu aragto tirakoobkaaga.' },
  tr: { attempts: 'Deneme', avg: 'Ortalama', best: 'En iyi', noData: 'İstatistiklerini burada görmek için ilk sınavını yap.' },
};

const GREETINGS: Record<string, { morning: string; afternoon: string; evening: string }> = {
  sv: { morning: 'God morgon', afternoon: 'God eftermiddag', evening: 'God kväll' },
  en: { morning: 'Good morning', afternoon: 'Good afternoon', evening: 'Good evening' },
  ar: { morning: 'صباح الخير', afternoon: 'مساء الخير', evening: 'مساء الخير' },
  fa: { morning: 'صبح بخیر', afternoon: 'عصر بخیر', evening: 'شب بخیر' },
  so: { morning: 'Subax wanaagsan', afternoon: 'Galab wanaagsan', evening: 'Habeen wanaagsan' },
  tr: { morning: 'Günaydın', afternoon: 'İyi günler', evening: 'İyi akşamlar' },
};

const SUBJECTS: Record<
  string,
  { civics: string; swedish: string; civicsDesc: string; swedishDesc: string; soon: string; chooseSubject: string }
> = {
  sv: { civics: 'Samhällskunskap', swedish: 'Svenska', civicsDesc: 'Samhälle, demokrati & historia', swedishDesc: 'Läs- och hörförståelse', soon: 'Kommer snart', chooseSubject: 'Vad vill du öva på?' },
  en: { civics: 'Civics', swedish: 'Swedish', civicsDesc: 'Society, democracy & history', swedishDesc: 'Reading & listening', soon: 'Coming soon', chooseSubject: 'What do you want to practice?' },
  ar: { civics: 'التربية الوطنية', swedish: 'السويدية', civicsDesc: 'المجتمع والديمقراطية والتاريخ', swedishDesc: 'القراءة والاستماع', soon: 'قريبًا', chooseSubject: 'ماذا تريد أن تتدرب عليه؟' },
  fa: { civics: 'جامعه‌شناسی', swedish: 'سوئدی', civicsDesc: 'جامعه، دموکراسی و تاریخ', swedishDesc: 'خواندن و شنیدن', soon: 'به‌زودی', chooseSubject: 'می‌خواهید چه چیزی را تمرین کنید؟' },
  so: { civics: 'Bulshada', swedish: 'Iswiidhish', civicsDesc: 'Bulshada, dimuqraadiyada & taariikhda', swedishDesc: 'Akhris & dhageysi', soon: 'Dhawaan', chooseSubject: 'Maxaad rabtaa inaad ku tababarato?' },
  tr: { civics: 'Vatandaşlık', swedish: 'İsveççe', civicsDesc: 'Toplum, demokrasi & tarih', swedishDesc: 'Okuma & dinleme', soon: 'Yakında', chooseSubject: 'Ne pratiği yapmak istersin?' },
};

type Stats = { attempts: number; avg: number; best: number };

export default function HomeScreen() {
  const { user } = useAuth();
  const { isPremium } = useSubscription();
  const { ui, language } = useLanguage();
  const w = ui.welcome;
  const labels = STATS_LABELS[language] ?? STATS_LABELS.sv;
  const subjects = SUBJECTS[language] ?? SUBJECTS.sv;
  const [stats, setStats] = useState<Stats | null>(null);

  const greeting = useMemo(() => {
    const g = GREETINGS[language] ?? GREETINGS.sv;
    const h = new Date().getHours();
    if (h < 11) return g.morning;
    if (h < 18) return g.afternoon;
    return g.evening;
  }, [language]);

  const today = useMemo(() => {
    const locale = LOCALE_MAP[language] || 'sv-SE';
    const str = new Date().toLocaleDateString(locale, {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
    });
    return str.charAt(0).toUpperCase() + str.slice(1);
  }, [language]);

  useEffect(() => {
    if (!user) return;
    let active = true;
    (async () => {
      const { data } = await supabase
        .from('quiz_results')
        .select('score_percentage')
        .eq('user_id', user.id);
      if (!active) return;
      const rows = data ?? [];
      const scores = rows
        .map((r: any) => Number(r.score_percentage) || 0)
        .filter((n) => !Number.isNaN(n));
      if (scores.length === 0) {
        setStats({ attempts: 0, avg: 0, best: 0 });
        return;
      }
      const avg = Math.round(scores.reduce((a, b) => a + b, 0) / scores.length);
      setStats({ attempts: scores.length, avg, best: Math.max(...scores) });
    })();
    return () => {
      active = false;
    };
  }, [user]);

  const displayName = user?.email ? user.email.split('@')[0] : '';
  const initial = displayName ? displayName[0].toUpperCase() : '?';
  const hasStats = !!stats && stats.attempts > 0;

  return (
    <Screen>
      <ScrollView contentContainerClassName="gap-5 pb-12">
        {Platform.OS === 'web' ? (
          <View className="gap-8">
            {/* Premium hero */}
            <View className="overflow-hidden rounded-[28px]" style={theme.shadow.hero}>
              <LinearGradient
                colors={['#012F63', '#0A5BB0', '#0E7BDC']}
                locations={[0, 0.55, 1]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={{ padding: 36 }}
              >
                <View className="absolute -right-20 -top-24 h-72 w-72 rounded-full bg-white/10" />
                <View className="absolute -bottom-28 right-32 h-60 w-60 rounded-full bg-secondary/15" />
                <View className="absolute -left-12 -bottom-16 h-44 w-44 rounded-full bg-white/5" />

                <View className="relative">
                  <View className="flex-row items-start justify-between gap-4">
                    <View className="min-w-0 flex-1">
                      <Text className="text-xs font-semibold uppercase tracking-[3px] text-primary-foreground/70">
                        {greeting}
                      </Text>
                      <Text className="mt-2 text-[2rem] font-extrabold tracking-tight text-primary-foreground lg:text-[2.6rem]">
                        {displayName || w.welcome}
                      </Text>
                      <Text className="mt-2 text-sm text-primary-foreground/60">{today}</Text>
                    </View>
                    <View
                      className={`flex-row items-center gap-1.5 rounded-full px-4 py-2 ${
                        isPremium ? 'bg-secondary' : 'border border-white/25 bg-white/10'
                      }`}
                      style={isPremium ? theme.shadow.gold : undefined}
                    >
                      {isPremium ? <Ionicons name="star" size={13} color={colors.text} /> : null}
                      <Text
                        className={`text-xs font-bold uppercase tracking-wide ${
                          isPremium ? 'text-secondary-foreground' : 'text-primary-foreground'
                        }`}
                      >
                        {isPremium ? w.premium : w.free}
                      </Text>
                    </View>
                  </View>

                  <View className="mt-9 flex-row flex-wrap items-center gap-5">
                    <View className="min-w-[300px] flex-1 flex-row items-center rounded-2xl border border-white/15 bg-white/10 px-2 py-4">
                      <HeroStatWeb value={hasStats ? `${stats!.attempts}` : '0'} label={labels.attempts} />
                      <View className="h-10 w-px bg-white/15" />
                      <HeroStatWeb value={hasStats ? `${stats!.avg}%` : '–'} label={labels.avg} />
                      <View className="h-10 w-px bg-white/15" />
                      <HeroStatWeb value={hasStats ? `${stats!.best}%` : '–'} label={labels.best} />
                    </View>
                    <Button
                      variant="hero"
                      className="shrink-0 px-8"
                      onPress={() => router.push('/(tabs)/study')}
                    >
                      {w.startPracticing}
                    </Button>
                  </View>
                </View>
              </LinearGradient>
            </View>

            {/* Structured body */}
            <View className="flex-col gap-8 lg:flex-row lg:items-start">
              <View className="gap-4 lg:flex-1">
                <Text className="text-xs font-semibold uppercase tracking-[2px] text-muted-foreground">
                  {subjects.chooseSubject}
                </Text>
                <View className="flex-row flex-wrap gap-5">
                  <WebHomeSubjectCard
                    tint="#1B6EC2"
                    title={subjects.civics}
                    desc={subjects.civicsDesc}
                    onPress={() => router.push('/subject-selection')}
                  />
                  <WebHomeSubjectCard
                    tint="#059669"
                    title={subjects.swedish}
                    desc={subjects.swedishDesc}
                    badge={subjects.soon}
                    onPress={() => router.push('/swedish-selection')}
                  />
                </View>
              </View>

              <View className="gap-4 lg:w-[360px] lg:shrink-0">
                <View className="web-content-panel p-6">
                  <Text className="text-base font-semibold text-foreground">{w.myProgress}</Text>
                  <View className="mt-5 items-center gap-4">
                    <ProgressRing value={hasStats ? stats!.avg : 0} />
                    {hasStats ? (
                      <View className="w-full flex-row justify-center gap-8">
                        <View className="items-center">
                          <Text className="text-lg font-bold text-foreground">{stats!.attempts}</Text>
                          <Text className="text-xs text-muted-foreground">{labels.attempts}</Text>
                        </View>
                        <View className="items-center">
                          <Text className="text-lg font-bold text-foreground">{stats!.best}%</Text>
                          <Text className="text-xs text-muted-foreground">{labels.best}</Text>
                        </View>
                      </View>
                    ) : (
                      <Text className="text-center text-sm leading-relaxed text-muted-foreground">
                        {labels.noData}
                      </Text>
                    )}
                    <Button
                      variant="outline"
                      className="w-full"
                      onPress={() => router.push('/(tabs)/progress')}
                    >
                      {w.viewProgress}
                    </Button>
                  </View>
                </View>

                <View className="web-content-panel overflow-hidden">
                  <SidebarLink
                    title={w.forum}
                    desc={w.forumDesc}
                    onPress={() => router.push('/(tabs)/forum')}
                  />
                  <View className="h-px bg-border/50" />
                  <SidebarLink
                    title={w.aboutTest}
                    desc={w.aboutTestDesc}
                    onPress={() => router.push('/om-medborgarskapsprovet')}
                  />
                </View>

                {!isPremium && (
                  <Pressable
                    onPress={() => router.push('/(tabs)/profile')}
                    className="overflow-hidden rounded-2xl active:opacity-95"
                    style={theme.shadow.gold}
                  >
                    <LinearGradient
                      colors={['#FFD84D', '#FFCD00', '#E6B800']}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 1 }}
                      style={{ padding: 20 }}
                    >
                      <View className="absolute -right-8 -top-10 h-28 w-28 rounded-full bg-white/25" />
                      <View className="relative gap-1">
                        <Text className="text-base font-bold text-secondary-foreground">
                          {w.yourSubscription}
                        </Text>
                        <Text className="text-sm leading-relaxed text-secondary-foreground/80">
                          {w.manageSubscription}
                        </Text>
                        <View className="mt-3 flex-row items-center gap-1.5 self-start rounded-full bg-secondary-foreground px-4 py-2">
                          <Ionicons name="star" size={13} color="#FFCD00" />
                          <Text className="text-xs font-bold text-secondary">
                            {w.upgradeToPremium.split('(')[0].trim()}
                          </Text>
                        </View>
                      </View>
                    </LinearGradient>
                  </Pressable>
                )}
              </View>
            </View>
          </View>
        ) : (
        /* Hero greeting */
        <View className="overflow-hidden rounded-[28px]" style={theme.shadow.hero}>
          <LinearGradient
            colors={['#0A74D6', '#005EB8', '#003D7A']}
            locations={[0, 0.55, 1]}
            start={{ x: 0.05, y: 0 }}
            end={{ x: 0.95, y: 1 }}
            style={{ padding: 24 }}
          >
            <View className="absolute -right-12 -top-12 h-44 w-44 rounded-full bg-white/10" />
            <View className="absolute -bottom-16 -left-10 h-52 w-52 rounded-full bg-secondary/15" />
            <View className="absolute right-8 bottom-6 h-20 w-20 rounded-full bg-white/5" />

            <View className="relative flex-row items-center gap-4">
              <View
                className="h-14 w-14 items-center justify-center rounded-2xl border border-white/20 bg-white/15"
                style={theme.shadow.sm}
              >
                <Text className="text-2xl font-bold text-primary-foreground">{initial}</Text>
              </View>
              <View className="flex-1 min-w-0">
                <Text className="text-sm font-medium text-primary-foreground/75">
                  {greeting}
                </Text>
                <Text numberOfLines={1} className="text-2xl font-bold text-primary-foreground">
                  {displayName || w.welcome}
                </Text>
              </View>
              <View
                className={`flex-row items-center gap-1 rounded-full px-3 py-1.5 ${
                  isPremium ? 'bg-secondary' : 'border border-white/20 bg-white/10'
                }`}
                style={isPremium ? theme.shadow.gold : undefined}
              >
                {isPremium && <Ionicons name="star" size={11} color={colors.text} />}
                <Text
                  className={`text-xs font-bold ${
                    isPremium ? 'text-secondary-foreground' : 'text-primary-foreground'
                  }`}
                >
                  {isPremium ? w.premium : w.free}
                </Text>
              </View>
            </View>

            <Text className="relative mt-3 text-xs font-medium text-primary-foreground/60">
              {today}
            </Text>

            {/* Stats */}
            <View className="relative mt-5 flex-row items-center rounded-2xl border border-white/15 bg-white/10 px-2 py-3">
              <HeroStat
                icon="repeat"
                value={hasStats ? `${stats!.attempts}` : '0'}
                label={labels.attempts}
              />
              <View className="h-9 w-px bg-white/15" />
              <HeroStat
                icon="trending-up"
                value={hasStats ? `${stats!.avg}%` : '–'}
                label={labels.avg}
              />
              <View className="h-9 w-px bg-white/15" />
              <HeroStat
                icon="trophy"
                value={hasStats ? `${stats!.best}%` : '–'}
                label={labels.best}
              />
            </View>
          </LinearGradient>
        </View>
        )}

        {Platform.OS !== 'web' && (
        <Pressable onPress={() => router.push('/(tabs)/study')} className="active:opacity-95">
          <View className="overflow-hidden rounded-3xl" style={theme.shadow.button}>
            <LinearGradient
              colors={['#1B6EC2', '#155A9E']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={{ padding: 20 }}
            >
              <View className="absolute -right-6 -top-8 h-28 w-28 rounded-full bg-white/10" />
              <View className="relative flex-row items-center gap-4">
                <View className="h-14 w-14 items-center justify-center rounded-2xl border border-white/20 bg-white/15">
                  <Ionicons name="rocket" size={26} color="#fff" />
                </View>
                <View className="flex-1 min-w-0">
                  <Text className="text-lg font-bold text-primary-foreground">
                    {w.startTest}
                  </Text>
                  <Text className="mt-0.5 text-sm leading-relaxed text-primary-foreground/80">
                    {w.startTestDesc}
                  </Text>
                </View>
                <View className="h-9 w-9 items-center justify-center rounded-full bg-white/15">
                  <Ionicons name="arrow-forward" size={18} color="#fff" />
                </View>
              </View>
            </LinearGradient>
          </View>
        </Pressable>
        )}

        {Platform.OS !== 'web' && (
        <>
        {/* Subject shortcuts */}
        <View>
          <Text className="mb-3 text-xs font-semibold uppercase tracking-[1.5px] text-muted-foreground">
            {subjects.chooseSubject}
          </Text>
          <View className={`gap-3 ${Platform.OS === 'web' ? 'flex-row flex-wrap' : 'flex-row'}`}>
            <SubjectCard
              title={subjects.civics}
              desc={subjects.civicsDesc}
              onPress={() => router.push('/subject-selection')}
            />
            <SubjectCard
              title={subjects.swedish}
              desc={subjects.swedishDesc}
              badge={subjects.soon}
              onPress={() => router.push('/swedish-selection')}
            />
          </View>
        </View>

        {/* Progress overview */}
        <Card elevation="md">
          <View className="gap-4 p-5">
            <View className="flex-row items-center justify-between">
              <View className="flex-row items-center gap-2.5">
                <View className="h-9 w-9 items-center justify-center rounded-2xl bg-primary/10">
                  <Ionicons name="stats-chart" size={18} color={colors.primary} />
                </View>
                <Text className="text-base font-semibold text-foreground">
                  {w.myProgress}
                </Text>
              </View>
              {hasStats && (
                <Text className="text-2xl font-bold text-primary">{stats!.avg}%</Text>
              )}
            </View>

            {hasStats ? (
              <View className="gap-1.5">
                <Progress value={stats!.avg} />
                <View className="flex-row items-center justify-between">
                  <Text className="text-xs text-muted-foreground">
                    {labels.attempts}: {stats!.attempts}
                  </Text>
                  <Text className="text-xs text-muted-foreground">
                    {labels.best}: {stats!.best}%
                  </Text>
                </View>
              </View>
            ) : (
              <Text className="text-sm leading-relaxed text-muted-foreground">
                {labels.noData}
              </Text>
            )}

            <Button
              variant="outline"
              className="w-full"
              onPress={() => router.push('/(tabs)/progress')}
            >
              {w.viewProgress}
            </Button>
          </View>
        </Card>

        {/* Quick links */}
        <View className={`flex-row flex-wrap gap-3 ${Platform.OS === 'web' ? 'lg:gap-4' : ''}`}>
          <QuickLink
            title={w.forum}
            desc={w.forumDesc}
            onPress={() => router.push('/(tabs)/forum')}
          />
          <QuickLink
            title={w.aboutTest}
            desc={w.aboutTestDesc}
            onPress={() => router.push('/om-medborgarskapsprovet')}
          />
        </View>

        {/* Upgrade teaser */}
        {!isPremium && (
          <Pressable
            onPress={() => router.push('/(tabs)/profile')}
            className="active:opacity-95"
          >
            <View className="overflow-hidden rounded-3xl" style={theme.shadow.gold}>
              <LinearGradient
                colors={['#FFD84D', '#FFCD00', '#E6B800']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={{ padding: 20 }}
              >
                <View className="absolute -right-8 -top-10 h-28 w-28 rounded-full bg-white/25" />
                <View className="relative flex-row items-center gap-3">
                  <View className="h-12 w-12 items-center justify-center rounded-2xl bg-black/10">
                    <Ionicons name="star" size={22} color={colors.text} />
                  </View>
                  <View className="flex-1 min-w-0">
                    <Text className="text-base font-bold text-secondary-foreground">
                      {w.yourSubscription}
                    </Text>
                    <Text className="mt-0.5 text-sm text-secondary-foreground/80">
                      {w.manageSubscription}
                    </Text>
                  </View>
                  <View className="rounded-full bg-secondary-foreground px-4 py-2">
                    <Text className="text-xs font-bold text-secondary">
                      {w.upgradeToPremium.split('(')[0].trim()}
                    </Text>
                  </View>
                </View>
              </LinearGradient>
            </View>
          </Pressable>
        )}
        </>
        )}
      </ScrollView>
    </Screen>
  );
}

function HeroStatWeb({ value, label }: { value: string; label: string }) {
  return (
    <View className="flex-1 items-center px-2">
      <Text className="text-2xl font-extrabold text-primary-foreground lg:text-3xl">{value}</Text>
      <Text className="mt-1 text-[11px] uppercase tracking-wide text-primary-foreground/65">
        {label}
      </Text>
    </View>
  );
}

function WebHomeSubjectCard({
  tint,
  title,
  desc,
  badge,
  onPress,
}: {
  tint: string;
  title: string;
  desc: string;
  badge?: string;
  onPress: () => void;
}) {
  const [hovered, setHovered] = useState(false);
  return (
    <Pressable
      onPress={onPress}
      onHoverIn={() => setHovered(true)}
      onHoverOut={() => setHovered(false)}
      className="min-w-[240px] flex-1 overflow-hidden rounded-2xl border border-border/40 bg-white"
      style={[
        theme.shadow.md,
        hovered ? ({ transform: [{ translateY: -4 }] } as object) : undefined,
      ]}
    >
      <View className="h-1.5 w-full" style={{ backgroundColor: tint }} />
      <View className="gap-4 p-6">
        <View className="flex-row items-start justify-between gap-3">
          <Text className="flex-1 text-lg font-bold text-foreground">{title}</Text>
          {badge ? (
            <View className="rounded-full border border-secondary bg-secondary/20 px-2.5 py-1">
              <Text className="text-[10px] font-semibold text-secondary-foreground">{badge}</Text>
            </View>
          ) : null}
        </View>
        <Text className="text-sm leading-relaxed text-muted-foreground">{desc}</Text>
        {!badge ? (
          <View
            className="h-9 w-9 items-center justify-center rounded-full"
            style={{ backgroundColor: `${tint}14` }}
          >
            <Ionicons name="arrow-forward" size={17} color={tint} />
          </View>
        ) : null}
      </View>
    </Pressable>
  );
}

function ProgressRing({ value, size = 116 }: { value: number; size?: number }) {
  const pct = Math.max(0, Math.min(100, value));
  const inner = size - 20;
  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        alignItems: 'center',
        justifyContent: 'center',
        ...({
          backgroundImage: `conic-gradient(#1B6EC2 ${pct * 3.6}deg, rgba(27,110,194,0.12) 0deg)`,
        } as object),
      }}
    >
      <View
        className="items-center justify-center bg-white"
        style={{ width: inner, height: inner, borderRadius: inner / 2 }}
      >
        <Text className="text-2xl font-extrabold text-foreground">{pct}%</Text>
      </View>
    </View>
  );
}

function SidebarLink({
  title,
  desc,
  onPress,
}: {
  title: string;
  desc: string;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      className="flex-row items-center gap-3 px-5 py-4 active:bg-muted/30"
    >
      <View className="min-w-0 flex-1">
        <Text className="text-sm font-semibold text-foreground">{title}</Text>
        <Text className="mt-0.5 text-xs leading-relaxed text-muted-foreground">{desc}</Text>
      </View>
      <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
    </Pressable>
  );
}

function HeroStat({
  icon,
  value,
  label,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  value: string;
  label: string;
}) {
  return (
    <View className="flex-1 items-center gap-0.5">
      <Ionicons name={icon} size={14} color="rgba(255,255,255,0.7)" />
      <Text className="text-lg font-bold text-primary-foreground">{value}</Text>
      <Text className="text-[11px] text-primary-foreground/70">{label}</Text>
    </View>
  );
}

function SubjectCard({
  title,
  desc,
  badge,
  onPress,
}: {
  title: string;
  desc: string;
  badge?: string;
  onPress: () => void;
}) {
  return (
    <Pressable className="flex-1 active:opacity-90" onPress={onPress}>
      <Card elevation="md" className="h-full">
        <View className="gap-3 p-4">
          <View className="flex-row items-start justify-end">
            {badge ? (
              <View className="rounded-full border border-secondary bg-secondary/20 px-2 py-0.5">
                <Text className="text-[10px] font-semibold text-secondary-foreground">
                  {badge}
                </Text>
              </View>
            ) : null}
          </View>
          <View>
            <Text className="text-base font-semibold text-foreground">{title}</Text>
            <Text className="mt-1 text-xs leading-relaxed text-muted-foreground">
              {desc}
            </Text>
          </View>
        </View>
      </Card>
    </Pressable>
  );
}

function QuickLink({
  title,
  desc,
  onPress,
}: {
  title: string;
  desc: string;
  onPress: () => void;
}) {
  return (
    <Pressable className="min-w-[45%] flex-1 active:opacity-90" onPress={onPress}>
      <Card elevation="md" className="h-full">
        <View className="gap-3 p-4">
          <View>
            <Text className="text-base font-semibold text-foreground">{title}</Text>
            <Text className="mt-1 text-xs leading-relaxed text-muted-foreground">
              {desc}
            </Text>
          </View>
        </View>
      </Card>
    </Pressable>
  );
}
