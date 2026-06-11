import { useEffect, useState } from 'react';
import {
  ScrollView,
  View,
  Text,
  Pressable,
  ActivityIndicator,
  Modal,
  Alert,
} from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Screen, TopBar, Card, Badge, Button, Input } from '@/components/kit';
import { useAuth } from '@/providers/AuthProvider';
import { useUserRole } from '@/hooks/useUserRole';
import { supabase } from '@/lib/supabase';
import { timeAgo } from '@/lib/forum';
import { colors } from '@/theme';

interface ReportRow {
  id: string;
  reporter_id: string;
  post_id: string | null;
  reply_id: string | null;
  reason: string | null;
  resolved: boolean;
  created_at: string;
}

interface BanRow {
  id: string;
  user_id: string;
  reason: string | null;
  banned_at: string;
}

export default function ForumAdminScreen() {
  const { user, loading: authLoading } = useAuth();
  const { isAdmin, loading: roleLoading } = useUserRole();

  const [tab, setTab] = useState<'reports' | 'bans'>('reports');
  const [reports, setReports] = useState<ReportRow[]>([]);
  const [bans, setBans] = useState<BanRow[]>([]);
  const [contentMap, setContentMap] = useState<
    Map<string, { title: string; preview: string; postId: string }>
  >(new Map());
  const [loading, setLoading] = useState(true);
  const [banEmail, setBanEmail] = useState('');
  const [banReason, setBanReason] = useState('');
  const [banDialogOpen, setBanDialogOpen] = useState(false);

  useEffect(() => {
    if (!authLoading && !roleLoading && (!user || !isAdmin)) {
      Alert.alert('Endast administratörer har åtkomst.');
      router.replace('/forum');
    }
  }, [user, isAdmin, authLoading, roleLoading]);

  const loadData = async () => {
    setLoading(true);
    const [{ data: reportRows }, { data: banRows }] = await Promise.all([
      supabase.from('forum_reports').select('*').order('created_at', { ascending: false }),
      supabase.from('user_bans').select('*').order('banned_at', { ascending: false }),
    ]);

    const reportArr = (reportRows ?? []) as ReportRow[];
    setReports(reportArr);

    const postIds = Array.from(
      new Set(reportArr.filter((r) => r.post_id).map((r) => r.post_id!)),
    );
    const replyIds = Array.from(
      new Set(reportArr.filter((r) => r.reply_id).map((r) => r.reply_id!)),
    );
    const map = new Map<string, { title: string; preview: string; postId: string }>();
    if (postIds.length) {
      const { data } = await supabase
        .from('forum_posts')
        .select('id, title, content')
        .in('id', postIds);
      (data ?? []).forEach((p) => {
        map.set(`post:${p.id}`, {
          title: p.title,
          preview: p.content.slice(0, 200),
          postId: p.id,
        });
      });
    }
    if (replyIds.length) {
      const { data } = await supabase
        .from('forum_replies')
        .select('id, content, post_id')
        .in('id', replyIds);
      (data ?? []).forEach((r) => {
        map.set(`reply:${r.id}`, {
          title: 'Svar på inlägg',
          preview: r.content.slice(0, 200),
          postId: r.post_id,
        });
      });
    }
    setContentMap(map);
    setBans((banRows ?? []) as BanRow[]);
    setLoading(false);
  };

  useEffect(() => {
    if (isAdmin) loadData();
  }, [isAdmin]);

  const resolveReport = async (id: string) => {
    await supabase.from('forum_reports').update({ resolved: true }).eq('id', id);
    setReports((arr) => arr.map((r) => (r.id === id ? { ...r, resolved: true } : r)));
  };

  const deleteContent = (report: ReportRow) => {
    Alert.alert(
      'Ta bort innehåll permanent?',
      `Detta tar bort ${report.post_id ? 'inlägget och alla dess svar' : 'svaret'} permanent.`,
      [
        { text: 'Avbryt', style: 'cancel' },
        {
          text: 'Ta bort',
          style: 'destructive',
          onPress: async () => {
            if (report.post_id) {
              await supabase.from('forum_posts').delete().eq('id', report.post_id);
            } else if (report.reply_id) {
              await supabase.from('forum_replies').delete().eq('id', report.reply_id);
            }
            await supabase
              .from('forum_reports')
              .update({ resolved: true })
              .eq('id', report.id);
            loadData();
          },
        },
      ],
    );
  };

  const toggleHide = async (report: ReportRow, hide: boolean) => {
    if (report.post_id) {
      await supabase.from('forum_posts').update({ is_hidden: hide }).eq('id', report.post_id);
    } else if (report.reply_id) {
      await supabase
        .from('forum_replies')
        .update({ is_hidden: hide })
        .eq('id', report.reply_id);
    }
    loadData();
  };

  const banUser = async () => {
    if (!banEmail.trim()) return Alert.alert('Ange e-postadress');
    const { data, error: lookupErr } = await supabase.functions.invoke('admin-find-user', {
      body: { email: banEmail.trim() },
    });
    if (lookupErr) return Alert.alert(lookupErr.message);
    const targetUserId = (data as { user_id?: string | null })?.user_id;
    if (!targetUserId) return Alert.alert('Hittade ingen användare med denna e-post');
    const { error } = await supabase.from('user_bans').insert({
      user_id: targetUserId,
      reason: banReason.trim() || null,
      banned_by: user!.id,
    });
    if (error) {
      if (error.code === '23505') Alert.alert('Användaren är redan avstängd');
      else Alert.alert(error.message);
      return;
    }
    setBanEmail('');
    setBanReason('');
    setBanDialogOpen(false);
    loadData();
  };

  const unbanUser = async (userId: string) => {
    await supabase.from('user_bans').delete().eq('user_id', userId);
    loadData();
  };

  if (authLoading || roleLoading || !isAdmin) {
    return (
      <Screen>
        <TopBar title="Admin" onBack={() => router.push('/forum')} />
        <View className="flex-1 items-center justify-center">
          <ActivityIndicator color={colors.primary} />
        </View>
      </Screen>
    );
  }

  const pendingReports = reports.filter((r) => !r.resolved);

  return (
    <Screen>
      <TopBar
        title="Admin-panel"
        onBack={() => router.push('/forum')}
        right={<Ionicons name="shield" size={18} color={colors.primary} />}
      />

      <View className="flex-row gap-2 px-4 py-3">
        <Pressable
          onPress={() => setTab('reports')}
          className={`flex-row items-center gap-2 rounded-lg border px-4 py-2 ${
            tab === 'reports' ? 'border-primary bg-primary' : 'border-border'
          }`}
        >
          <Text
            className={tab === 'reports' ? 'text-primary-foreground' : 'text-foreground'}
          >
            Rapporter
          </Text>
          {pendingReports.length > 0 && (
            <Badge variant="destructive">{String(pendingReports.length)}</Badge>
          )}
        </Pressable>
        <Pressable
          onPress={() => setTab('bans')}
          className={`rounded-lg border px-4 py-2 ${
            tab === 'bans' ? 'border-primary bg-primary' : 'border-border'
          }`}
        >
          <Text className={tab === 'bans' ? 'text-primary-foreground' : 'text-foreground'}>
            Avstängningar ({bans.length})
          </Text>
        </Pressable>
      </View>

      <ScrollView contentContainerClassName="px-4 pb-12 gap-3">
        {loading ? (
          <View className="items-center py-8">
            <ActivityIndicator color={colors.primary} />
          </View>
        ) : tab === 'reports' ? (
          reports.length === 0 ? (
            <Card className="p-8">
              <Text className="text-center text-muted-foreground">Inga rapporter ännu.</Text>
            </Card>
          ) : (
            reports.map((r) => {
              const key = r.post_id ? `post:${r.post_id}` : `reply:${r.reply_id}`;
              const meta = contentMap.get(key);
              return (
                <Card key={r.id}>
                  <View className="p-4">
                    <View className="mb-2 flex-row flex-wrap items-center gap-2">
                      <Badge variant={r.post_id ? 'default' : 'secondary'}>
                        {r.post_id ? 'Inlägg' : 'Svar'}
                      </Badge>
                      {r.resolved && <Badge variant="outline">Hanterad</Badge>}
                      <Text className="text-xs text-muted-foreground">
                        {timeAgo(r.created_at)}
                      </Text>
                    </View>
                    {meta ? (
                      <>
                        <Text numberOfLines={1} className="font-medium text-foreground">
                          {meta.title}
                        </Text>
                        <Text
                          numberOfLines={2}
                          className="mt-1 text-sm text-muted-foreground"
                        >
                          {meta.preview}
                        </Text>
                        <Pressable
                          onPress={() => router.push(`/forum/post/${meta.postId}`)}
                        >
                          <Text className="mt-1 text-sm font-medium text-primary">
                            Visa i forum →
                          </Text>
                        </Pressable>
                      </>
                    ) : (
                      <Text className="text-sm italic text-muted-foreground">
                        Innehållet har raderats.
                      </Text>
                    )}
                    {r.reason && (
                      <Text className="mt-2 text-xs italic text-muted-foreground">
                        "{r.reason}"
                      </Text>
                    )}
                    <View className="mt-3 flex-row flex-wrap gap-2">
                      {meta && (
                        <Button size="sm" variant="outline" onPress={() => toggleHide(r, true)}>
                          Dölj
                        </Button>
                      )}
                      {meta && (
                        <Button size="sm" variant="outline" onPress={() => toggleHide(r, false)}>
                          Visa
                        </Button>
                      )}
                      <Button size="sm" variant="destructive" onPress={() => deleteContent(r)}>
                        Ta bort
                      </Button>
                      {!r.resolved && (
                        <Button size="sm" variant="ghost" onPress={() => resolveReport(r.id)}>
                          Markera hanterad
                        </Button>
                      )}
                    </View>
                  </View>
                </Card>
              );
            })
          )
        ) : (
          <>
            <View className="flex-row justify-end">
              <Button onPress={() => setBanDialogOpen(true)}>Stäng av användare</Button>
            </View>
            {bans.length === 0 ? (
              <Card className="p-8">
                <Text className="text-center text-muted-foreground">
                  Inga avstängda användare.
                </Text>
              </Card>
            ) : (
              bans.map((b) => (
                <Card key={b.id}>
                  <View className="flex-row items-center justify-between gap-3 p-4">
                    <View className="flex-1 min-w-0">
                      <Text className="font-mono text-xs text-foreground">{b.user_id}</Text>
                      {b.reason && (
                        <Text className="text-sm italic text-muted-foreground">
                          "{b.reason}"
                        </Text>
                      )}
                      <Text className="mt-1 text-xs text-muted-foreground">
                        Avstängd {timeAgo(b.banned_at)}
                      </Text>
                    </View>
                    <Button size="sm" variant="outline" onPress={() => unbanUser(b.user_id)}>
                      Häv
                    </Button>
                  </View>
                </Card>
              ))
            )}
          </>
        )}
      </ScrollView>

      <Modal
        visible={banDialogOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setBanDialogOpen(false)}
      >
        <View className="flex-1 items-center justify-center bg-black/50 p-6">
          <Card className="w-full">
            <View className="gap-3 p-5">
              <Text className="text-lg font-semibold text-foreground">Stäng av användare</Text>
              <View className="gap-1">
                <Text className="text-sm font-medium text-foreground">E-postadress</Text>
                <Input
                  value={banEmail}
                  onChangeText={setBanEmail}
                  placeholder="anvandare@example.com"
                  autoCapitalize="none"
                  keyboardType="email-address"
                />
              </View>
              <View className="gap-1">
                <Text className="text-sm font-medium text-foreground">
                  Anledning (valfritt)
                </Text>
                <Input value={banReason} onChangeText={setBanReason} maxLength={200} />
              </View>
              <Text className="text-xs text-muted-foreground">
                Mjuk avstängning: användaren kan logga in och läsa, men inte skapa inlägg,
                svara eller gilla.
              </Text>
              <View className="flex-row justify-end gap-2">
                <Button variant="outline" onPress={() => setBanDialogOpen(false)}>
                  Avbryt
                </Button>
                <Button onPress={banUser}>Stäng av</Button>
              </View>
            </View>
          </Card>
        </View>
      </Modal>
    </Screen>
  );
}
