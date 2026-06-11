import { useCallback, useEffect, useState } from 'react';
import { View, Text, Pressable, ActivityIndicator } from 'react-native';
import { router } from 'expo-router';
import { TopBar, Badge } from '@/components/kit';
import { AdminScrollPage } from '@/components/admin/AdminScrollPage';
import { useRequireAdmin } from '@/hooks/useRequireAdmin';
import { useLanguage } from '@/providers/I18nProvider';
import { SOCIETY_TOPICS } from '@/data/societyTopicsMeta';
import { supabase } from '@/lib/supabase';
import { colors } from '@/theme';

type SubtopicRow = {
  id: string;
  topic_id: string;
  sub_index: number;
  title: string;
  is_published: boolean;
};

export default function AdminContentListScreen() {
  const { ready } = useRequireAdmin();
  const { translations } = useLanguage();
  const topicsMeta = translations.societyTopicsPage?.topics ?? {};

  const [rows, setRows] = useState<SubtopicRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [dbError, setDbError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setDbError(null);
    const { data, error } = await supabase
      .from('society_subtopics')
      .select('id, topic_id, sub_index, title, is_published')
      .order('topic_id')
      .order('sub_index');

    if (error) {
      setDbError(
        error.message.includes('does not exist')
          ? 'Tabellen society_subtopics saknas. Kör SQL-migrationen i Supabase först.'
          : error.message,
      );
      setRows([]);
    } else {
      setRows((data ?? []) as SubtopicRow[]);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    if (ready) load();
  }, [ready, load]);

  const header = (
    <View className="px-1 pb-2">
      <TopBar title="Studiematerial" onBack={() => router.back()} />
    </View>
  );

  if (!ready) {
    return (
      <AdminScrollPage header={header}>
        <Text className="text-center text-muted-foreground">Laddar…</Text>
      </AdminScrollPage>
    );
  }

  const byTopic = new Map<string, SubtopicRow[]>();
  rows.forEach((r) => {
    const list = byTopic.get(r.topic_id) ?? [];
    list.push(r);
    byTopic.set(r.topic_id, list);
  });

  return (
    <AdminScrollPage
      header={header}
      footer={
        <View className="border-t border-border/40 px-4 py-3">
          <Text className="text-center text-xs text-muted-foreground">
            Ändringar sparas direkt i databasen — ingen deploy behövs
          </Text>
        </View>
      }
    >
      <View className="mx-auto w-full gap-6" style={{ maxWidth: 720 }}>
        <View className="web-content-panel gap-2 p-6">
          <Text className="text-xs font-semibold uppercase tracking-[2px] text-muted-foreground">
            Redigera innehåll
          </Text>
          <Text className="text-base leading-relaxed text-muted-foreground">
            Välj ett kapitel nedan för att redigera text och quizfrågor. Publicerade kapitel syns
            direkt för användare.
          </Text>
        </View>

        {dbError ? (
          <View className="rounded-2xl border border-destructive/30 bg-destructive/5 p-5">
            <Text className="font-semibold text-destructive">Databas saknas</Text>
            <Text className="mt-2 text-sm leading-relaxed text-muted-foreground">{dbError}</Text>
          </View>
        ) : null}

        {loading ? (
          <ActivityIndicator color={colors.primary} className="py-12" />
        ) : (
          SOCIETY_TOPICS.map((topic) => {
            const label = topicsMeta[topic.id]?.title ?? topic.id;
            const existing = byTopic.get(topic.id) ?? [];
            const subLabels: string[] = topicsMeta[topic.id]?.subtopics ?? [];

            return (
              <View key={topic.id} className="web-content-panel overflow-hidden">
                <View
                  className="h-1 w-full"
                  style={{ backgroundColor: topic.tint }}
                />
                <View className="gap-4 p-6">
                  <View className="flex-row items-center justify-between gap-3">
                    <Text className="text-lg font-bold text-foreground">{label}</Text>
                    <Badge variant="secondary">
                      {existing.length}/{topic.parts}
                    </Badge>
                  </View>

                  <View className="gap-2">
                    {Array.from({ length: topic.parts }, (_, i) => {
                      const row = existing.find((r) => r.sub_index === i);
                      const fallbackTitle = subLabels[i] ?? `Avsnitt ${i + 1}`;
                      return (
                        <Pressable
                          key={i}
                          className="flex-row items-center gap-4 rounded-xl border border-border/30 bg-muted/15 px-4 py-3.5 active:opacity-80"
                          onPress={() =>
                            router.push(
                              `/admin/content/${topic.id}/${i}` as '/admin/content/landet-sverige/0',
                            )
                          }
                        >
                          <View
                            className={`h-9 w-9 items-center justify-center rounded-lg ${
                              row?.is_published ? 'bg-primary/15' : 'bg-muted'
                            }`}
                          >
                            <Text className="text-sm font-bold text-foreground">{i + 1}</Text>
                          </View>
                          <View className="min-w-0 flex-1">
                            <Text className="text-sm font-semibold text-foreground" numberOfLines={1}>
                              {row?.title ?? fallbackTitle}
                            </Text>
                            <Text className="mt-0.5 text-xs text-muted-foreground">
                              {row
                                ? row.is_published
                                  ? 'Publicerad'
                                  : 'Utkast'
                                : 'Saknas — tryck för att skapa'}
                            </Text>
                          </View>
                          <Text className="text-sm font-medium text-primary">Redigera</Text>
                        </Pressable>
                      );
                    })}
                  </View>
                </View>
              </View>
            );
          })
        )}
      </View>
    </AdminScrollPage>
  );
}
