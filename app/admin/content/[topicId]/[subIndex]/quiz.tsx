import { useCallback, useEffect, useState } from 'react';
import { View, Text, Pressable, ActivityIndicator, Alert } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import Toast from 'react-native-toast-message';
import { TopBar, Button, Input, Label } from '@/components/kit';
import { AdminScrollPage } from '@/components/admin/AdminScrollPage';
import { useRequireAdmin } from '@/hooks/useRequireAdmin';
import { societyQuiz } from '@/data/societyQuiz';
import { supabase } from '@/lib/supabase';
import { colors } from '@/theme';

type QuestionRow = {
  id: string;
  question: string;
  options: string[];
  correct_index: number;
  sort_order: number;
};

const EMPTY_FORM = {
  question: '',
  optionA: '',
  optionB: '',
  optionC: '',
  optionD: '',
  correctIndex: 0,
};

export default function AdminQuizEditScreen() {
  const { topicId, subIndex } = useLocalSearchParams<{ topicId: string; subIndex: string }>();
  const idx = parseInt(subIndex ?? '0', 10);
  const { ready } = useRequireAdmin();

  const [questions, setQuestions] = useState<QuestionRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(EMPTY_FORM);

  const load = useCallback(async () => {
    if (!topicId) return;
    setLoading(true);
    const { data, error } = await supabase
      .from('society_quiz_questions')
      .select('id, question, options, correct_index, sort_order')
      .eq('topic_id', topicId)
      .eq('sub_index', idx)
      .order('sort_order', { ascending: true });

    if (error && !error.message.includes('does not exist')) {
      Toast.show({ type: 'error', text1: error.message });
      setQuestions([]);
    } else if (data && data.length > 0) {
      setQuestions(
        data.map((row) => ({
          id: row.id,
          question: row.question,
          options: (row.options as unknown as string[]) ?? [],
          correct_index: row.correct_index,
          sort_order: row.sort_order,
        })),
      );
    } else {
      const bundled = societyQuiz[topicId]?.[idx] ?? [];
      setQuestions(
        bundled.map((q, i) => ({
          id: `bundled-${i}`,
          question: q.question,
          options: q.options,
          correct_index: q.correctIndex,
          sort_order: i,
        })),
      );
    }
    setLoading(false);
  }, [topicId, idx]);

  useEffect(() => {
    if (ready) load();
  }, [ready, load]);

  const resetForm = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
  };

  const startEdit = (q: QuestionRow) => {
    setEditingId(q.id.startsWith('bundled-') ? null : q.id);
    setForm({
      question: q.question,
      optionA: q.options[0] ?? '',
      optionB: q.options[1] ?? '',
      optionC: q.options[2] ?? '',
      optionD: q.options[3] ?? '',
      correctIndex: q.correct_index,
    });
  };

  const handleSave = async () => {
    if (!topicId) return;
    const options = [form.optionA, form.optionB, form.optionC, form.optionD].map((o) => o.trim());
    if (!form.question.trim() || options.some((o) => !o)) {
      Alert.alert('Fyll i fråga och alla fyra svarsalternativ');
      return;
    }

    setSaving(true);
    if (editingId) {
      const { error } = await supabase
        .from('society_quiz_questions')
        .update({
          question: form.question.trim(),
          options,
          correct_index: form.correctIndex,
        })
        .eq('id', editingId);
      setSaving(false);
      if (error) {
        Toast.show({ type: 'error', text1: error.message });
        return;
      }
    } else {
      const sortOrder =
        questions.length > 0 ? Math.max(...questions.map((q) => q.sort_order)) + 1 : 0;
      const { error } = await supabase.from('society_quiz_questions').insert({
        topic_id: topicId,
        sub_index: idx,
        sort_order: sortOrder,
        question: form.question.trim(),
        options,
        correct_index: form.correctIndex,
      });
      setSaving(false);
      if (error) {
        Toast.show({ type: 'error', text1: error.message });
        return;
      }
    }

    Toast.show({ type: 'success', text1: editingId ? 'Fråga uppdaterad' : 'Fråga tillagd' });
    resetForm();
    load();
  };

  const handleDelete = (q: QuestionRow) => {
    if (q.id.startsWith('bundled-')) {
      Alert.alert(
        'Importera till databasen',
        'Den här frågan finns bara i app-koden. Spara en ny fråga för att flytta quizet till databasen.',
      );
      return;
    }
    Alert.alert('Ta bort fråga?', q.question, [
      { text: 'Avbryt', style: 'cancel' },
      {
        text: 'Ta bort',
        style: 'destructive',
        onPress: async () => {
          const { error } = await supabase.from('society_quiz_questions').delete().eq('id', q.id);
          if (error) Toast.show({ type: 'error', text1: error.message });
          else load();
        },
      },
    ]);
  };

  const handleMove = async (index: number, dir: -1 | 1) => {
    const target = index + dir;
    if (target < 0 || target >= questions.length) return;
    const a = questions[index];
    const b = questions[target];
    if (a.id.startsWith('bundled-') || b.id.startsWith('bundled-')) {
      Alert.alert(
        'Spara quizet i databasen först',
        'Du kan ändra ordning när frågorna är sparade. Lägg till eller spara en fråga först.',
      );
      return;
    }
    // Optimistic reorder for instant feedback, then persist the swap.
    setQuestions((prev) => {
      const next = prev.slice();
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });
    const orderA = a.sort_order === b.sort_order ? a.sort_order + dir : b.sort_order;
    const [r1, r2] = await Promise.all([
      supabase.from('society_quiz_questions').update({ sort_order: orderA }).eq('id', a.id),
      supabase.from('society_quiz_questions').update({ sort_order: a.sort_order }).eq('id', b.id),
    ]);
    if (r1.error || r2.error) {
      Toast.show({ type: 'error', text1: 'Kunde inte ändra ordning' });
      load();
    }
  };

  const header = (
    <View className="px-1 pb-2">
      <TopBar
        title={`Quiz · del ${idx + 1}`}
        onBack={() => router.back()}
        right={
          <Pressable onPress={() => router.back()} hitSlop={8}>
            <Text className="text-sm font-semibold text-primary">← Kapitel</Text>
          </Pressable>
        }
      />
    </View>
  );

  if (!ready || !topicId) {
    return (
      <AdminScrollPage header={header}>
        <Text className="text-center text-muted-foreground">Laddar…</Text>
      </AdminScrollPage>
    );
  }

  if (loading) {
    return (
      <AdminScrollPage header={header}>
        <View className="items-center py-16">
          <ActivityIndicator color={colors.primary} />
        </View>
      </AdminScrollPage>
    );
  }

  return (
    <AdminScrollPage header={header}>
      <View className="mx-auto w-full gap-6" style={{ maxWidth: 720 }}>
        <View className="web-content-panel gap-5 p-6">
          <Text className="text-xs font-semibold uppercase tracking-[2px] text-muted-foreground">
            {editingId ? 'Redigera fråga' : 'Ny fråga'}
          </Text>

          <View className="gap-2">
            <Label>Fråga</Label>
            <Input
              value={form.question}
              onChangeText={(v) => setForm((f) => ({ ...f, question: v }))}
              placeholder="Skriv frågan…"
            />
          </View>

          {(['A', 'B', 'C', 'D'] as const).map((letter, i) => (
            <View key={letter} className="gap-2">
              <Label>Alternativ {letter}</Label>
              <Input
                value={[form.optionA, form.optionB, form.optionC, form.optionD][i]}
                onChangeText={(v) =>
                  setForm((f) => ({
                    ...f,
                    ...(i === 0
                      ? { optionA: v }
                      : i === 1
                        ? { optionB: v }
                        : i === 2
                          ? { optionC: v }
                          : { optionD: v }),
                  }))
                }
                placeholder={`Svar ${letter}`}
              />
            </View>
          ))}

          <View className="gap-2">
            <Label>Rätt svar</Label>
            <View className="flex-row gap-2">
              {(['A', 'B', 'C', 'D'] as const).map((letter, i) => (
                <Pressable
                  key={letter}
                  className={`h-10 w-10 items-center justify-center rounded-xl border-2 ${
                    form.correctIndex === i ? 'border-primary bg-primary' : 'border-border bg-card'
                  }`}
                  onPress={() => setForm((f) => ({ ...f, correctIndex: i }))}
                >
                  <Text
                    className={`font-bold ${
                      form.correctIndex === i ? 'text-primary-foreground' : 'text-foreground'
                    }`}
                  >
                    {letter}
                  </Text>
                </Pressable>
              ))}
            </View>
          </View>

          <View className="flex-row gap-2 pt-2">
            <Button className="flex-1" loading={saving} onPress={handleSave}>
              {editingId ? 'Uppdatera' : 'Lägg till'}
            </Button>
            {editingId ? (
              <Button variant="outline" onPress={resetForm}>
                Avbryt
              </Button>
            ) : null}
          </View>
        </View>

        <Text className="px-1 text-sm font-semibold text-muted-foreground">
          {questions.length} frågor
        </Text>

        {questions.map((q, i) => {
          const isEditing = editingId !== null && editingId === q.id;
          return (
            <View
              key={q.id}
              className={`web-content-panel gap-3 p-6 ${isEditing ? 'border-2 border-primary' : ''}`}
            >
              <Text className="font-semibold leading-relaxed text-foreground">
                {i + 1}. {q.question}
              </Text>
              {q.options.map((opt, j) => (
                <Text
                  key={j}
                  className={`text-sm leading-relaxed ${
                    j === q.correct_index ? 'font-semibold text-primary' : 'text-muted-foreground'
                  }`}
                >
                  {String.fromCharCode(65 + j)}. {opt}
                  {j === q.correct_index ? ' ✓' : ''}
                </Text>
              ))}
              <View className="mt-2 flex-row flex-wrap items-center gap-2 border-t border-border/30 pt-4">
                <Pressable
                  disabled={i === 0}
                  className={`rounded-lg bg-muted/80 px-3 py-2 active:opacity-70 ${i === 0 ? 'opacity-30' : ''}`}
                  onPress={() => handleMove(i, -1)}
                >
                  <Text className="text-xs font-semibold text-muted-foreground">↑ Upp</Text>
                </Pressable>
                <Pressable
                  disabled={i === questions.length - 1}
                  className={`rounded-lg bg-muted/80 px-3 py-2 active:opacity-70 ${
                    i === questions.length - 1 ? 'opacity-30' : ''
                  }`}
                  onPress={() => handleMove(i, 1)}
                >
                  <Text className="text-xs font-semibold text-muted-foreground">↓ Ner</Text>
                </Pressable>
                <View className="flex-1" />
                <Pressable
                  className="rounded-lg bg-muted/80 px-3 py-2 active:opacity-70"
                  onPress={() => startEdit(q)}
                >
                  <Text className="text-xs font-semibold text-muted-foreground">Redigera</Text>
                </Pressable>
                <Pressable
                  className="rounded-lg bg-destructive/10 px-3 py-2 active:opacity-70"
                  onPress={() => handleDelete(q)}
                >
                  <Text className="text-xs font-semibold text-destructive">Ta bort</Text>
                </Pressable>
              </View>
            </View>
          );
        })}
      </View>
    </AdminScrollPage>
  );
}
