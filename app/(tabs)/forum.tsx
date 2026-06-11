import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  FlatList,
  ScrollView,
  View,
  Text,
  Pressable,
  ActivityIndicator,
  RefreshControl,
  Platform,
} from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Screen, Card, Input, Button } from '@/components/kit';
import { ForumPostCard, type ForumPostCardData } from '@/components/forum/ForumPostCard';
import { ForumChip } from '@/components/forum/ForumChip';
import { WebPageHeader } from '@/components/web/WebPageHeader';
import { useAuth } from '@/providers/AuthProvider';
import { useUserRole } from '@/hooks/useUserRole';
import { useLanguage } from '@/providers/I18nProvider';
import { supabase } from '@/lib/supabase';
import {
  FORUM_LANGUAGES,
  type ForumCategory,
  type ForumLanguage,
  type ForumPostRow,
} from '@/lib/forum';
import { toast } from '@/lib/toast';
import { colors, theme } from '@/theme';

interface PostWithMeta extends ForumPostCardData {}

export default function ForumScreen() {
  const { user } = useAuth();
  const { isAdmin, isBanned } = useUserRole();
  const { currentLanguage, ui } = useLanguage();
  const t = ui.forum;

  const initialLang: ForumLanguage = FORUM_LANGUAGES.some(
    (l) => l.code === currentLanguage,
  )
    ? (currentLanguage as ForumLanguage)
    : 'sv';

  const [postingLanguage, setPostingLanguage] = useState<ForumLanguage>(initialLang);
  const [langFilter, setLangFilter] = useState<'all' | ForumLanguage>('all');
  const [categories, setCategories] = useState<ForumCategory[]>([]);
  const [categoryMap, setCategoryMap] = useState<Map<string, ForumCategory>>(new Map());
  const [activeCategoryId, setActiveCategoryId] = useState<string | 'all'>('all');
  const [posts, setPosts] = useState<PostWithMeta[]>([]);
  const [loadingPosts, setLoadingPosts] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState<'latest' | 'popular' | 'trending'>('latest');

  const categoryLang = langFilter === 'all' ? postingLanguage : langFilter;

  useEffect(() => {
    let cancelled = false;
    supabase
      .from('forum_categories')
      .select('*')
      .eq('language', categoryLang)
      .order('sort_order')
      .then(({ data }) => {
        if (!cancelled) {
          setCategories((data ?? []) as ForumCategory[]);
          setActiveCategoryId('all');
        }
      });
    return () => {
      cancelled = true;
    };
  }, [categoryLang]);

  useEffect(() => {
    supabase
      .from('forum_categories')
      .select('*')
      .then(({ data }) => {
        setCategoryMap(new Map((data ?? []).map((c) => [c.id, c as ForumCategory])));
      });
  }, []);

  const loadPosts = useCallback(async () => {
    let query = supabase
      .from('forum_posts')
      .select('*')
      .eq('is_hidden', false)
      .order('created_at', { ascending: false })
      .limit(200);
    if (langFilter !== 'all') query = query.eq('language', langFilter);
    if (activeCategoryId !== 'all') query = query.eq('category_id', activeCategoryId);

    const { data: postRows, error } = await query;
    if (error) {
      toast.error(t.loadError);
      return;
    }

    const postIds = (postRows ?? []).map((p) => p.id);
    const userIds = Array.from(new Set((postRows ?? []).map((p) => p.user_id)));

    const [{ data: replies }, { data: likes }, { data: profiles }] = await Promise.all([
      postIds.length
        ? supabase
            .from('forum_replies')
            .select('post_id')
            .in('post_id', postIds)
            .eq('is_hidden', false)
        : Promise.resolve({ data: [] as { post_id: string }[] }),
      postIds.length
        ? supabase.from('forum_likes').select('post_id').in('post_id', postIds)
        : Promise.resolve({ data: [] as { post_id: string | null }[] }),
      userIds.length
        ? supabase
            .from('profiles')
            .select('user_id, first_name, last_name')
            .in('user_id', userIds)
        : Promise.resolve({
            data: [] as {
              user_id: string;
              first_name: string | null;
              last_name: string | null;
            }[],
          }),
    ]);

    const replyCount = new Map<string, number>();
    (replies ?? []).forEach((r) =>
      replyCount.set(r.post_id, (replyCount.get(r.post_id) ?? 0) + 1),
    );
    const likeCount = new Map<string, number>();
    (likes ?? []).forEach((l) => {
      if (l.post_id) likeCount.set(l.post_id, (likeCount.get(l.post_id) ?? 0) + 1);
    });
    const profileMap = new Map<string, string>();
    (profiles ?? []).forEach((p) => {
      const name = [p.first_name, p.last_name].filter(Boolean).join(' ').trim();
      profileMap.set(p.user_id, name || 'Anonym');
    });

    setPosts(
      (postRows ?? []).map((p) => {
        const row = p as ForumPostRow;
        return {
          id: row.id,
          title: row.title,
          content: row.content,
          language: row.language,
          created_at: row.created_at,
          category_id: row.category_id,
          author_label: profileMap.get(row.user_id) ?? 'Anonym',
          reply_count: replyCount.get(row.id) ?? 0,
          like_count: likeCount.get(row.id) ?? 0,
        };
      }),
    );
  }, [langFilter, activeCategoryId, t.loadError]);

  const refresh = useCallback(async () => {
    setRefreshing(true);
    await loadPosts();
    setRefreshing(false);
    setLoadingPosts(false);
  }, [loadPosts]);

  useEffect(() => {
    setLoadingPosts(true);
    loadPosts().finally(() => setLoadingPosts(false));
  }, [loadPosts]);

  useEffect(() => {
    const channel = supabase
      .channel('forum-all')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'forum_posts' },
        () => loadPosts(),
      )
      .subscribe();
    return () => {
      supabase.removeChannel(channel);
    };
  }, [loadPosts]);

  const filteredSorted = useMemo(() => {
    let arr = [...posts];
    if (search.trim()) {
      const q = search.toLowerCase();
      arr = arr.filter(
        (p) =>
          p.title.toLowerCase().includes(q) || p.content.toLowerCase().includes(q),
      );
    }
    if (sortBy === 'popular') arr.sort((a, b) => b.like_count - a.like_count);
    else if (sortBy === 'trending') arr.sort((a, b) => b.reply_count - a.reply_count);
    return arr;
  }, [posts, search, sortBy]);

  const handleNew = () => {
    if (!user) {
      router.push('/(auth)/login');
      return;
    }
    if (isBanned) {
      toast.error(t.bannedToast);
      return;
    }
    router.push(`/create-post?lang=${postingLanguage}`);
  };

  const sortOptions = [
    { id: 'latest' as const, label: t.latest, icon: 'time-outline' as const },
    { id: 'popular' as const, label: t.popular, icon: 'star-outline' as const },
    { id: 'trending' as const, label: t.trending, icon: 'flame-outline' as const },
  ];

  const listHeader = (
    <View className={`gap-4 pb-2 ${Platform.OS === 'web' ? 'lg:gap-5' : ''}`}>
      {Platform.OS === 'web' ? (
        <View className="flex-row flex-wrap items-end justify-between gap-4 border-b border-border/20 pb-5">
          <View className="relative min-w-[240px] flex-1">
            <View className="absolute left-3 top-0 z-10 h-11 justify-center">
              <Ionicons name="search" size={18} color={colors.textMuted} />
            </View>
            <Input
              value={search}
              onChangeText={setSearch}
              placeholder={t.search}
              className="pl-10"
            />
          </View>
          <View className="flex-row flex-wrap gap-2">
            {sortOptions.map((opt) => (
              <Pressable
                key={opt.id}
                onPress={() => setSortBy(opt.id)}
                className={`flex-row items-center gap-1.5 rounded-lg border px-4 py-2.5 ${
                  sortBy === opt.id
                    ? 'border-primary bg-primary'
                    : 'border-border/60 bg-white'
                }`}
              >
                <Ionicons
                  name={opt.icon}
                  size={14}
                  color={sortBy === opt.id ? '#fff' : colors.textMuted}
                />
                <Text
                  className={`text-sm font-medium ${
                    sortBy === opt.id ? 'text-primary-foreground' : 'text-foreground'
                  }`}
                >
                  {opt.label}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>
      ) : null}
      {/* Language filter */}
      <View>
        <View className="mb-2 flex-row items-center gap-1.5">
          <Ionicons name="globe-outline" size={14} color={colors.textMuted} />
          <Text className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            {t.filterAll}
          </Text>
        </View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerClassName="gap-2"
        >
          <ForumChip
            label={t.filterAll}
            active={langFilter === 'all'}
            onPress={() => setLangFilter('all')}
          />
          {FORUM_LANGUAGES.map((lang) => (
            <ForumChip
              key={lang.code}
              label={`${lang.flag} ${lang.name}`}
              active={langFilter === lang.code}
              onPress={() => setLangFilter(lang.code)}
            />
          ))}
        </ScrollView>
      </View>

      {/* Search */}
      {Platform.OS !== 'web' ? (
      <View className="relative">
        <View className="absolute left-3 top-0 z-10 h-11 justify-center">
          <Ionicons name="search" size={18} color={colors.textMuted} />
        </View>
        <Input
          value={search}
          onChangeText={setSearch}
          placeholder={t.search}
          className="pl-10"
        />
      </View>
      ) : null}

      {/* Sort */}
      {Platform.OS !== 'web' ? (
      <View className="flex-row gap-2">
        {sortOptions.map((opt) => (
          <Pressable
            key={opt.id}
            onPress={() => setSortBy(opt.id)}
            className={`flex-1 flex-row items-center justify-center gap-1 rounded-xl border py-2.5 ${
              sortBy === opt.id
                ? 'border-primary bg-primary shadow-button'
                : 'border-border/60 bg-card shadow-card'
            }`}
            style={sortBy === opt.id ? theme.shadow.button : theme.shadow.sm}
          >
            <Ionicons
              name={opt.icon}
              size={14}
              color={sortBy === opt.id ? '#fff' : colors.textMuted}
            />
            <Text
              className={`text-xs font-semibold ${
                sortBy === opt.id ? 'text-primary-foreground' : 'text-foreground'
              }`}
            >
              {opt.label}
            </Text>
          </Pressable>
        ))}
      </View>
      ) : null}

      {/* Categories */}
      {categories.length > 0 && (
        <View>
          <Text className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            {t.categories}
          </Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerClassName="gap-2"
          >
            <ForumChip
              label={t.all}
              active={activeCategoryId === 'all'}
              onPress={() => setActiveCategoryId('all')}
              compact
            />
            {categories.map((cat) => (
              <ForumChip
                key={cat.id}
                label={cat.name}
                active={activeCategoryId === cat.id}
                onPress={() => setActiveCategoryId(cat.id)}
                compact
              />
            ))}
          </ScrollView>
        </View>
      )}

      {/* Posting language for new posts */}
      <View className="flex-row items-center justify-between rounded-2xl border border-border/40 bg-card px-4 py-3 shadow-card" style={theme.shadow.sm}>
        <Text className="text-sm text-muted-foreground">{t.newPost}</Text>
        <View className="flex-row gap-1.5">
          {FORUM_LANGUAGES.map((lang) => (
            <Pressable
              key={lang.code}
              onPress={() => setPostingLanguage(lang.code)}
              className={`h-8 w-8 items-center justify-center rounded-lg ${
                postingLanguage === lang.code
                  ? 'bg-primary/15 ring-2 ring-primary'
                  : 'bg-muted/40'
              }`}
            >
              <Text className="text-base">{lang.flag}</Text>
            </Pressable>
          ))}
        </View>
      </View>
    </View>
  );

  return (
    <Screen edges={['top']} className={Platform.OS === 'web' ? 'flex-1' : undefined}>
      {Platform.OS === 'web' ? (
        <View className="mb-6">
          <WebPageHeader title={t.pageTitle} subtitle={t.pageSubtitle} />
          <View className="flex-row flex-wrap items-center justify-between gap-3">
            <Button className="px-6" onPress={handleNew}>
              <Ionicons name="add-circle" size={18} color={colors.text} />
              {t.newPost}
            </Button>
            {isAdmin ? (
              <Pressable
                onPress={() => router.push('/forum/admin')}
                className="h-10 w-10 items-center justify-center rounded-xl border border-border/50 bg-card"
              >
                <Ionicons name="shield" size={18} color={colors.primary} />
              </Pressable>
            ) : null}
          </View>
        </View>
      ) : (
        <View
          className="overflow-hidden border-b border-primary/10 bg-primary px-4 pb-5 pt-3 shadow-hero"
          style={theme.shadow.hero}
        >
          <View className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10" />
          <View className="absolute -bottom-16 -left-8 h-48 w-48 rounded-full bg-secondary/15" />
          <View className="relative flex-row items-start justify-between gap-3">
            <View className="flex-1 min-w-0">
              <Text className="text-2xl font-bold text-primary-foreground">
                {t.pageTitle}
              </Text>
              <Text className="mt-1 text-sm leading-relaxed text-primary-foreground/80">
                {t.pageSubtitle}
              </Text>
            </View>
            {isAdmin && (
              <Pressable
                onPress={() => router.push('/forum/admin')}
                className="h-10 w-10 items-center justify-center rounded-xl border border-primary-foreground/30 bg-primary-foreground/10"
              >
                <Ionicons name="shield" size={18} color="#fff" />
              </Pressable>
            )}
          </View>
          <Button variant="hero" size="lg" className="relative mt-4 w-full" onPress={handleNew}>
            <Ionicons name="add-circle" size={20} color={colors.text} />
            {t.newPost}
          </Button>
        </View>
      )}

      <FlatList
        data={filteredSorted}
        keyExtractor={(item) => item.id}
        contentContainerClassName={`gap-3 pb-12 pt-4 ${Platform.OS === 'web' ? '' : 'px-4'}`}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={refresh}
            tintColor={colors.primary}
          />
        }
        ListHeaderComponent={listHeader}
        ListEmptyComponent={
          loadingPosts ? (
            <View className="items-center py-16">
              <ActivityIndicator color={colors.primary} size="large" />
            </View>
          ) : (
            <Card elevation="md" className="items-center border-dashed p-10">
              <View className="h-16 w-16 items-center justify-center rounded-full bg-muted/50">
                <Ionicons name="chatbubbles-outline" size={32} color={colors.textMuted} />
              </View>
              <Text className="mt-4 text-base font-semibold text-foreground">
                {t.noPosts}
              </Text>
              <Text className="mt-1 text-center text-sm text-muted-foreground">
                {t.beFirst}
              </Text>
              <Button className="mt-5" onPress={handleNew}>
                {t.createPost}
              </Button>
            </Card>
          )
        }
        renderItem={({ item }) => (
          <ForumPostCard
            post={item}
            category={categoryMap.get(item.category_id) ?? null}
            repliesLabel={t.replies}
            onPress={() => router.push(`/forum/post/${item.id}`)}
          />
        )}
      />
    </Screen>
  );
}
