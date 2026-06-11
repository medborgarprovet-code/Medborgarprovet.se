import { useEffect, useState } from 'react';
import {
  ScrollView,
  View,
  Text,
  Pressable,
  ActivityIndicator,
  Modal,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Screen, TopBar, Card, Badge, Button, Input, Textarea } from '@/components/kit';
import { useAuth } from '@/providers/AuthProvider';
import { useUserRole } from '@/hooks/useUserRole';
import { useLanguage } from '@/providers/I18nProvider';
import { supabase } from '@/lib/supabase';
import { toast } from '@/lib/toast';
import {
  FORUM_LANGUAGES,
  type ForumCategory,
  type ForumPostRow,
  type ForumReplyRow,
  initialsFor,
  timeAgo,
} from '@/lib/forum';
import { colors, theme } from '@/theme';

interface ReplyWithMeta extends ForumReplyRow {
  author_label: string;
  like_count: number;
  liked_by_me: boolean;
}

export default function ForumPostScreen() {
  const { postId } = useLocalSearchParams<{ postId: string }>();
  const { user } = useAuth();
  const { isAdmin, isBanned } = useUserRole();
  const { ui } = useLanguage();
  const t = ui.forum;
  const c = ui.common;

  const [post, setPost] = useState<ForumPostRow | null>(null);
  const [category, setCategory] = useState<ForumCategory | null>(null);
  const [authorLabel, setAuthorLabel] = useState('Anonym');
  const [postLikes, setPostLikes] = useState(0);
  const [postLikedByMe, setPostLikedByMe] = useState(false);
  const [replies, setReplies] = useState<ReplyWithMeta[]>([]);
  const [loading, setLoading] = useState(true);
  const [replyText, setReplyText] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [editing, setEditing] = useState(false);
  const [editTitle, setEditTitle] = useState('');
  const [editContent, setEditContent] = useState('');
  const [reportTarget, setReportTarget] = useState<{
    type: 'post' | 'reply';
    id: string;
  } | null>(null);
  const [reportReason, setReportReason] = useState('');

  const lang = post ? FORUM_LANGUAGES.find((l) => l.code === post.language) : undefined;

  const goBack = () => {
    if (router.canGoBack()) router.back();
    else router.replace('/(tabs)/forum');
  };

  const loadPost = async () => {
    if (!postId) return;
    setLoading(true);
    const { data: postData, error } = await supabase
      .from('forum_posts')
      .select('*')
      .eq('id', postId)
      .maybeSingle();
    if (error || !postData) {
      toast.error('Inlägget kunde inte hittas');
      router.replace('/(tabs)/forum');
      return;
    }
    setPost(postData as ForumPostRow);
    setEditTitle(postData.title);
    setEditContent(postData.content);

    const [{ data: cat }, { data: profile }, { data: postLikeRows }, { data: replyRows }] =
      await Promise.all([
        supabase
          .from('forum_categories')
          .select('*')
          .eq('id', postData.category_id)
          .maybeSingle(),
        supabase
          .from('profiles')
          .select('first_name, last_name')
          .eq('user_id', postData.user_id)
          .maybeSingle(),
        supabase.from('forum_likes').select('user_id').eq('post_id', postData.id),
        supabase
          .from('forum_replies')
          .select('*')
          .eq('post_id', postData.id)
          .eq('is_hidden', false)
          .order('created_at'),
      ]);

    if (cat) setCategory(cat as ForumCategory);
    if (profile) {
      const name = [profile.first_name, profile.last_name].filter(Boolean).join(' ').trim();
      setAuthorLabel(name || 'Anonym');
    }
    setPostLikes(postLikeRows?.length ?? 0);
    setPostLikedByMe(!!postLikeRows?.find((l) => l.user_id === user?.id));

    const replyArr = (replyRows ?? []) as ForumReplyRow[];
    const replyIds = replyArr.map((r) => r.id);
    const userIds = Array.from(new Set(replyArr.map((r) => r.user_id)));

    const [{ data: replyLikes }, { data: replyProfiles }] = await Promise.all([
      replyIds.length
        ? supabase.from('forum_likes').select('reply_id, user_id').in('reply_id', replyIds)
        : Promise.resolve({ data: [] as { reply_id: string | null; user_id: string }[] }),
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

    const profileMap = new Map<string, string>();
    (replyProfiles ?? []).forEach((p) => {
      const name = [p.first_name, p.last_name].filter(Boolean).join(' ').trim();
      profileMap.set(p.user_id, name || 'Anonym');
    });
    const likeCountMap = new Map<string, number>();
    const likedByMeSet = new Set<string>();
    (replyLikes ?? []).forEach((l) => {
      if (!l.reply_id) return;
      likeCountMap.set(l.reply_id, (likeCountMap.get(l.reply_id) ?? 0) + 1);
      if (user && l.user_id === user.id) likedByMeSet.add(l.reply_id);
    });

    setReplies(
      replyArr.map((r) => ({
        ...r,
        author_label: profileMap.get(r.user_id) ?? 'Anonym',
        like_count: likeCountMap.get(r.id) ?? 0,
        liked_by_me: likedByMeSet.has(r.id),
      })),
    );
    setLoading(false);
  };

  useEffect(() => {
    loadPost();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [postId, user?.id]);

  const requireAuth = (): boolean => {
    if (!user) {
      router.push('/(auth)/login');
      return false;
    }
    if (isBanned) {
      toast.error(t.bannedToast);
      return false;
    }
    return true;
  };

  const togglePostLike = async () => {
    if (!requireAuth() || !post) return;
    if (postLikedByMe) {
      await supabase
        .from('forum_likes')
        .delete()
        .eq('post_id', post.id)
        .eq('user_id', user!.id);
      setPostLikes((n) => n - 1);
      setPostLikedByMe(false);
    } else {
      const { error } = await supabase
        .from('forum_likes')
        .insert({ post_id: post.id, user_id: user!.id });
      if (error) return toast.error('Kunde inte gilla');
      setPostLikes((n) => n + 1);
      setPostLikedByMe(true);
    }
  };

  const toggleReplyLike = async (reply: ReplyWithMeta) => {
    if (!requireAuth()) return;
    if (reply.liked_by_me) {
      await supabase
        .from('forum_likes')
        .delete()
        .eq('reply_id', reply.id)
        .eq('user_id', user!.id);
      setReplies((arr) =>
        arr.map((r) =>
          r.id === reply.id
            ? { ...r, like_count: r.like_count - 1, liked_by_me: false }
            : r,
        ),
      );
    } else {
      const { error } = await supabase
        .from('forum_likes')
        .insert({ reply_id: reply.id, user_id: user!.id });
      if (error) return toast.error('Kunde inte gilla');
      setReplies((arr) =>
        arr.map((r) =>
          r.id === reply.id
            ? { ...r, like_count: r.like_count + 1, liked_by_me: true }
            : r,
        ),
      );
    }
  };

  const submitReply = async () => {
    if (!requireAuth() || !post) return;
    if (!replyText.trim()) return;
    if (replyText.length > 5000) return toast.error('Svaret är för långt (max 5000 tecken)');
    setSubmitting(true);
    const { error } = await supabase.from('forum_replies').insert({
      post_id: post.id,
      user_id: user!.id,
      content: replyText.trim(),
    });
    setSubmitting(false);
    if (error) return toast.error('Kunde inte skicka svar');
    toast.success('Svar publicerat!');
    setReplyText('');
    loadPost();
  };

  const savePostEdit = async () => {
    if (!post) return;
    if (!editTitle.trim() || !editContent.trim())
      return toast.error('Fyll i titel och innehåll');
    const { error } = await supabase
      .from('forum_posts')
      .update({ title: editTitle.trim(), content: editContent.trim() })
      .eq('id', post.id);
    if (error) return toast.error('Kunde inte spara');
    toast.success('Inlägget uppdaterat');
    setEditing(false);
    loadPost();
  };

  const confirmDeletePost = () => {
    if (!post) return;
    Alert.alert('Ta bort inlägget?', 'Inlägget och alla svar tas bort permanent.', [
      { text: c.cancel, style: 'cancel' },
      {
        text: c.delete,
        style: 'destructive',
        onPress: async () => {
          const { error } = await supabase.from('forum_posts').delete().eq('id', post.id);
          if (error) return toast.error('Kunde inte ta bort');
          toast.success('Inlägget borttaget');
          router.replace('/(tabs)/forum');
        },
      },
    ]);
  };

  const confirmDeleteReply = (id: string) => {
    Alert.alert('Ta bort svar?', 'Detta kan inte ångras.', [
      { text: c.cancel, style: 'cancel' },
      {
        text: c.delete,
        style: 'destructive',
        onPress: async () => {
          const { error } = await supabase.from('forum_replies').delete().eq('id', id);
          if (error) return toast.error('Kunde inte ta bort');
          setReplies((arr) => arr.filter((r) => r.id !== id));
        },
      },
    ]);
  };

  const submitReport = async () => {
    if (!requireAuth() || !reportTarget) return;
    const payload: {
      reporter_id: string;
      reason: string | null;
      post_id?: string;
      reply_id?: string;
    } = {
      reporter_id: user!.id,
      reason: reportReason.trim() || null,
      ...(reportTarget.type === 'post'
        ? { post_id: reportTarget.id }
        : { reply_id: reportTarget.id }),
    };
    const { error } = await supabase.from('forum_reports').insert(payload);
    if (error) {
      if (error.code === '23505') toast.error('Du har redan rapporterat detta.');
      else toast.error('Kunde inte rapportera');
    } else {
      toast.success('Tack — rapporten har skickats');
    }
    setReportTarget(null);
    setReportReason('');
  };

  if (loading || !post) {
    return (
      <Screen>
        <TopBar title={t.pageTitle} onBack={goBack} />
        <View className="flex-1 items-center justify-center">
          <ActivityIndicator color={colors.primary} size="large" />
        </View>
      </Screen>
    );
  }

  const isAuthor = user?.id === post.user_id;

  return (
    <Screen>
      <TopBar title={c.back} onBack={goBack} />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        className="flex-1"
      >
        <ScrollView contentContainerClassName="p-4 pb-12 gap-4">
          {/* Post */}
          <Card elevation="lg">
            <View className="p-5">
              <View className="mb-3 flex-row flex-wrap items-center gap-2">
                {category && <Badge variant="secondary">{category.name}</Badge>}
                {lang && (
                  <View className="flex-row items-center gap-1 rounded-full border border-border px-2 py-0.5">
                    <Text className="text-xs">{lang.flag}</Text>
                    <Text className="text-xs text-muted-foreground">{lang.name}</Text>
                  </View>
                )}
              </View>

              {editing ? (
                <View className="gap-3">
                  <Input value={editTitle} onChangeText={setEditTitle} maxLength={200} />
                  <Textarea
                    value={editContent}
                    onChangeText={setEditContent}
                    maxLength={10000}
                    className="min-h-[160px]"
                  />
                  <View className="flex-row gap-2">
                    <Button onPress={savePostEdit}>{c.save}</Button>
                    <Button variant="outline" onPress={() => setEditing(false)}>
                      {c.cancel}
                    </Button>
                  </View>
                </View>
              ) : (
                <>
                  <Text className="text-2xl font-bold leading-tight text-foreground">
                    {post.title}
                  </Text>
                  <View className="mt-4 flex-row items-center gap-3">
                    <View
                      className="h-10 w-10 items-center justify-center rounded-full bg-primary/10"
                      style={theme.shadow.sm}
                    >
                      <Text className="text-sm font-bold text-primary">
                        {initialsFor(authorLabel)}
                      </Text>
                    </View>
                    <View>
                      <Text className="font-semibold text-foreground">{authorLabel}</Text>
                      <Text className="text-xs text-muted-foreground">
                        {timeAgo(post.created_at)}
                      </Text>
                    </View>
                  </View>
                  <Text className="mt-5 text-base leading-7 text-foreground">
                    {post.content}
                  </Text>

                  <View className="mt-6 flex-row flex-wrap items-center gap-2 border-t border-border pt-4">
                    <Pressable
                      onPress={togglePostLike}
                      className={`flex-row items-center gap-1.5 rounded-full border px-4 py-2 ${
                        postLikedByMe
                          ? 'border-primary bg-primary'
                          : 'border-border bg-card'
                      }`}
                    >
                      <Ionicons
                        name="thumbs-up"
                        size={16}
                        color={postLikedByMe ? '#fff' : colors.textMuted}
                      />
                      <Text
                        className={`text-sm font-semibold ${
                          postLikedByMe ? 'text-primary-foreground' : 'text-foreground'
                        }`}
                      >
                        {postLikes}
                      </Text>
                    </Pressable>
                    <View className="flex-row items-center gap-1.5 px-2">
                      <Ionicons name="chatbubble-outline" size={16} color={colors.textMuted} />
                      <Text className="text-sm text-muted-foreground">
                        {replies.length} {t.replies}
                      </Text>
                    </View>
                    <View className="ml-auto flex-row flex-wrap gap-1">
                      {isAuthor && (
                        <Button size="sm" variant="ghost" onPress={() => setEditing(true)}>
                          Redigera
                        </Button>
                      )}
                      {(isAuthor || isAdmin) && (
                        <Button size="sm" variant="ghost" onPress={confirmDeletePost}>
                          {c.delete}
                        </Button>
                      )}
                      {!isAuthor && (
                        <Button
                          size="sm"
                          variant="ghost"
                          onPress={() => setReportTarget({ type: 'post', id: post.id })}
                        >
                          Rapportera
                        </Button>
                      )}
                    </View>
                  </View>
                </>
              )}
            </View>
          </Card>

          {/* Reply form */}
          <Card elevation="md" className="border-primary/20">
            <View className="p-5">
              <Text className="mb-3 text-base font-semibold text-foreground">
                Skriv ett svar
              </Text>
              {!user ? (
                <View className="items-center gap-3 rounded-xl bg-muted/30 py-6">
                  <Ionicons name="lock-closed-outline" size={28} color={colors.textMuted} />
                  <Text className="text-center text-sm text-muted-foreground">
                    Du behöver vara inloggad för att svara.
                  </Text>
                  <Button onPress={() => router.push('/(auth)/login')}>Logga in</Button>
                </View>
              ) : isBanned ? (
                <Text className="text-sm text-destructive">
                  Ditt konto är avstängt från att skriva svar.
                </Text>
              ) : (
                <View className="gap-3">
                  <Textarea
                    value={replyText}
                    onChangeText={setReplyText}
                    maxLength={5000}
                    placeholder="Bidra med din tanke, fråga eller erfarenhet..."
                    className="min-h-[120px]"
                  />
                  <View className="flex-row items-center justify-between">
                    <Text className="text-xs text-muted-foreground">
                      {replyText.length}/5000
                    </Text>
                    <Button
                      onPress={submitReply}
                      loading={submitting}
                      disabled={submitting || !replyText.trim()}
                    >
                      Skicka svar
                    </Button>
                  </View>
                </View>
              )}
            </View>
          </Card>

          {/* Replies */}
          <View className="gap-3">
            <Text className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              {replies.length} {t.replies}
            </Text>
            {replies.length === 0 ? (
              <Card elevation="none" className="items-center border-dashed p-8">
                <Ionicons name="chatbubble-ellipses-outline" size={32} color={colors.textMuted} />
                <Text className="mt-3 text-center text-sm text-muted-foreground">
                  Inga svar ännu — bli först med att svara!
                </Text>
              </Card>
            ) : (
              replies.map((r) => (
                <Card key={r.id} elevation="sm">
                  <View className="flex-row gap-3 p-4">
                    <View
                      className="h-10 w-10 items-center justify-center rounded-full bg-primary/10"
                      style={theme.shadow.sm}
                    >
                      <Text className="text-xs font-bold text-primary">
                        {initialsFor(r.author_label)}
                      </Text>
                    </View>
                    <View className="flex-1 min-w-0">
                      <View className="flex-row items-center gap-2">
                        <Text className="font-semibold text-foreground">
                          {r.author_label}
                        </Text>
                        <Text className="text-xs text-muted-foreground">
                          · {timeAgo(r.created_at)}
                        </Text>
                      </View>
                      <Text className="mt-2 text-sm leading-6 text-foreground">
                        {r.content}
                      </Text>
                      <View className="mt-3 flex-row items-center gap-2">
                        <Pressable
                          onPress={() => toggleReplyLike(r)}
                          className={`flex-row items-center gap-1 rounded-full border px-3 py-1.5 ${
                            r.liked_by_me
                              ? 'border-primary bg-primary'
                              : 'border-border bg-card'
                          }`}
                        >
                          <Ionicons
                            name="thumbs-up"
                            size={12}
                            color={r.liked_by_me ? '#fff' : colors.textMuted}
                          />
                          <Text
                            className={`text-xs font-semibold ${
                              r.liked_by_me ? 'text-primary-foreground' : 'text-foreground'
                            }`}
                          >
                            {r.like_count}
                          </Text>
                        </Pressable>
                        {(user?.id === r.user_id || isAdmin) && (
                          <Button
                            size="sm"
                            variant="ghost"
                            onPress={() => confirmDeleteReply(r.id)}
                          >
                            {c.delete}
                          </Button>
                        )}
                        {user?.id !== r.user_id && (
                          <Button
                            size="sm"
                            variant="ghost"
                            onPress={() =>
                              setReportTarget({ type: 'reply', id: r.id })
                            }
                          >
                            Rapportera
                          </Button>
                        )}
                      </View>
                    </View>
                  </View>
                </Card>
              ))
            )}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      <Modal
        visible={!!reportTarget}
        transparent
        animationType="fade"
        onRequestClose={() => setReportTarget(null)}
      >
        <Pressable
          className="flex-1 items-center justify-center bg-black/50 p-6"
          onPress={() => setReportTarget(null)}
        >
          <Pressable onPress={(e) => e.stopPropagation()}>
            <Card className="w-full max-w-md">
              <View className="gap-4 p-5">
                <Text className="text-lg font-semibold text-foreground">
                  Rapportera {reportTarget?.type === 'post' ? 'inlägg' : 'svar'}
                </Text>
                <Text className="text-sm leading-relaxed text-muted-foreground">
                  Beskriv kort varför detta innehåll är olämpligt. Efter 3 rapporter döljs
                  det automatiskt och granskas av admin.
                </Text>
                <Textarea
                  value={reportReason}
                  onChangeText={setReportReason}
                  maxLength={500}
                  placeholder="Anledning (frivilligt, max 500 tecken)"
                />
                <View className="flex-row justify-end gap-2">
                  <Button variant="outline" onPress={() => setReportTarget(null)}>
                    {c.cancel}
                  </Button>
                  <Button onPress={submitReport}>Skicka rapport</Button>
                </View>
              </View>
            </Card>
          </Pressable>
        </Pressable>
      </Modal>
    </Screen>
  );
}
