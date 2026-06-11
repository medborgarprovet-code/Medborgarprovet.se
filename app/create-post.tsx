import { useEffect, useState } from 'react';
import { ScrollView, View, Text } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Screen, TopBar, Card, Input, Textarea, Label, Button } from '@/components/kit';
import { ForumChip } from '@/components/forum/ForumChip';
import { useAuth } from '@/providers/AuthProvider';
import { useUserRole } from '@/hooks/useUserRole';
import { useLanguage } from '@/providers/I18nProvider';
import { supabase } from '@/lib/supabase';
import { toast } from '@/lib/toast';
import {
  FORUM_LANGUAGES,
  type ForumCategory,
  type ForumLanguage,
} from '@/lib/forum';
import { theme } from '@/theme';

export default function CreatePostScreen() {
  const { lang } = useLocalSearchParams<{ lang?: string }>();
  const { user, loading } = useAuth();
  const { isBanned } = useUserRole();
  const { ui } = useLanguage();
  const t = ui.forum;

  const initialLang = (lang as ForumLanguage) ?? 'sv';
  const [language, setLanguage] = useState<ForumLanguage>(
    FORUM_LANGUAGES.some((l) => l.code === initialLang) ? initialLang : 'sv',
  );
  const [categories, setCategories] = useState<ForumCategory[]>([]);
  const [categoryId, setCategoryId] = useState('');
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!loading && !user) router.replace('/(tabs)/forum');
  }, [loading, user]);

  useEffect(() => {
    supabase
      .from('forum_categories')
      .select('*')
      .eq('language', language)
      .order('sort_order')
      .then(({ data }) => {
        setCategories((data ?? []) as ForumCategory[]);
        setCategoryId('');
      });
  }, [language]);

  const canSubmit =
    title.trim().length >= 3 &&
    content.trim().length >= 10 &&
    !!categoryId &&
    !submitting;

  const handleSubmit = async () => {
    if (!user) return;
    if (isBanned) {
      toast.error('Ditt konto är avstängt.');
      return;
    }
    if (title.trim().length < 3) {
      toast.error('Titeln måste vara minst 3 tecken');
      return;
    }
    if (content.trim().length < 10) {
      toast.error('Innehållet måste vara minst 10 tecken');
      return;
    }
    if (!categoryId) {
      toast.error('Välj en kategori');
      return;
    }

    setSubmitting(true);
    const { data, error } = await supabase
      .from('forum_posts')
      .insert({
        user_id: user.id,
        category_id: categoryId,
        language,
        title: title.trim(),
        content: content.trim(),
      })
      .select('id')
      .single();
    setSubmitting(false);

    if (error) {
      toast.error(error.message);
      return;
    }
    toast.success('Inlägget publicerades!');
    router.replace(`/forum/post/${data.id}`);
  };

  return (
    <Screen>
      <TopBar title={t.createPost} onBack={() => router.push('/(tabs)/forum')} />
      <ScrollView contentContainerClassName="p-4 pb-12 gap-4">
        <Card elevation="sm" className="border-primary/20 bg-primary/5">
          <View className="flex-row items-center gap-3 p-4">
            <View
              className="h-11 w-11 items-center justify-center rounded-2xl bg-primary shadow-button"
              style={theme.shadow.button}
            >
              <Ionicons name="create" size={22} color="#fff" />
            </View>
            <View className="flex-1">
              <Text className="text-base font-semibold text-foreground">
                {t.createPost}
              </Text>
              <Text className="mt-0.5 text-sm text-muted-foreground">
                {t.pageSubtitle}
              </Text>
            </View>
          </View>
        </Card>

        <Card elevation="lg">
          <View className="gap-6 p-5">
            <View className="gap-2">
              <Label>{ui.common.language}</Label>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerClassName="gap-2"
              >
                {FORUM_LANGUAGES.map((l) => (
                  <ForumChip
                    key={l.code}
                    label={`${l.flag} ${l.name}`}
                    active={l.code === language}
                    onPress={() => setLanguage(l.code)}
                  />
                ))}
              </ScrollView>
            </View>

            <View className="gap-2">
              <Label>{t.categories}</Label>
              {categories.length === 0 ? (
                <Text className="text-sm text-muted-foreground">
                  Inga kategorier för detta språk.
                </Text>
              ) : (
                <View className="flex-row flex-wrap gap-2">
                  {categories.map((c) => (
                    <ForumChip
                      key={c.id}
                      label={c.name}
                      active={c.id === categoryId}
                      onPress={() => setCategoryId(c.id)}
                      compact
                    />
                  ))}
                </View>
              )}
            </View>

            <View className="gap-2">
              <Label>Titel</Label>
              <Input
                value={title}
                onChangeText={setTitle}
                placeholder="En tydlig och beskrivande titel"
                maxLength={200}
              />
              <Text className="text-right text-xs text-muted-foreground">
                {title.length}/200
              </Text>
            </View>

            <View className="gap-2">
              <Label>Innehåll</Label>
              <Textarea
                value={content}
                onChangeText={setContent}
                placeholder="Skriv ditt inlägg — ställ en fråga, dela en erfarenhet eller tipsa andra..."
                maxLength={10000}
                className="min-h-[200px]"
              />
              <Text className="text-right text-xs text-muted-foreground">
                {content.length}/10000
              </Text>
            </View>

            <View className="flex-row gap-3 pt-2">
              <Button
                className="flex-1"
                loading={submitting}
                disabled={!canSubmit}
                onPress={handleSubmit}
              >
                Publicera
              </Button>
              <Button
                variant="outline"
                onPress={() => router.push('/(tabs)/forum')}
              >
                {ui.common.cancel}
              </Button>
            </View>
          </View>
        </Card>
      </ScrollView>
    </Screen>
  );
}
