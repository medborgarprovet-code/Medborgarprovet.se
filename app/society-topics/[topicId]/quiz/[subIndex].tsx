import { useEffect, useState } from 'react';
import { ScrollView, View, Text, Pressable, ActivityIndicator } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Screen, TopBar, Card, Button, Progress } from '@/components/kit';
import { useAuth } from '@/providers/AuthProvider';
import { useLanguage } from '@/providers/I18nProvider';
import { useSocietyQuiz } from '@/hooks/useSocietyQuiz';
import { useSocietySubtopic } from '@/hooks/useSocietySubtopic';
import { supabase } from '@/lib/supabase';
import { colors } from '@/theme';

type Translation = { question: string; options: string[] };

export default function SocietySubtopicQuizScreen() {
  const { topicId, subIndex } = useLocalSearchParams<{
    topicId: string;
    subIndex: string;
  }>();
  const { user } = useAuth();
  const { translations, currentLanguage } = useLanguage();

  const idx = parseInt(subIndex ?? '0', 10);
  const t = translations.societyTopicsPage ?? {};
  const topic = topicId ? t.topics?.[topicId] : null;

  const { questions, loading: loadingQuestions } = useSocietyQuiz(topicId, idx);
  const { source: subtopicSource } = useSocietySubtopic(topicId, idx);
  const subtopicTitle = subtopicSource?.title ?? '';
  const subtopicsCount = topic?.subtopics?.length ?? 0;

  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>([]);
  const [finished, setFinished] = useState(false);
  const [saved, setSaved] = useState(false);

  const [showTranslated, setShowTranslated] = useState(false);
  const [translationsMap, setTranslationsMap] = useState<Record<number, Translation>>({});
  const [translatingIdx, setTranslatingIdx] = useState<number | null>(null);

  const showTranslateBtn = currentLanguage !== 'sv';
  const total = questions.length;
  const q = questions[current];
  const translated = translationsMap[current];
  const selected = answers[current] ?? null;
  const answeredCount = answers.filter((a) => a !== null && a !== undefined).length;
  const correctCount = answers.filter((a, i) => a === questions[i]?.correctIndex).length;
  const percentage = total > 0 ? Math.round((correctCount / total) * 100) : 0;

  useEffect(() => {
    if (total > 0 && answers.length !== total) {
      setAnswers(Array(total).fill(null));
    }
  }, [total]);

  useEffect(() => {
    setTranslationsMap({});
    setShowTranslated(false);
  }, [currentLanguage]);

  const handleToggleTranslate = async () => {
    if (!q) return;
    if (showTranslated) {
      setShowTranslated(false);
      return;
    }
    if (translationsMap[current]) {
      setShowTranslated(true);
      return;
    }
    setTranslatingIdx(current);
    try {
      const { data, error } = await supabase.functions.invoke('translate-quiz', {
        body: { language: currentLanguage, question: q.question, options: q.options },
      });
      if (error) throw error;
      if (data && typeof data === 'object' && 'question' in data) {
        setTranslationsMap((prev) => ({
          ...prev,
          [current]: {
            question: (data as any).question,
            options: (data as any).options,
          },
        }));
        setShowTranslated(true);
      }
    } catch (e) {
      console.error('[quiz translate] failed', e);
    } finally {
      setTranslatingIdx(null);
    }
  };

  const handleSelect = (i: number) =>
    setAnswers((prev) => {
      const next = [...prev];
      next[current] = i;
      return next;
    });

  const handleSubmit = async () => {
    setFinished(true);
    if (user && !saved) {
      const correct = answers.filter((a, i) => a === questions[i]?.correctIndex).length;
      const pct = Math.round((correct / total) * 100);
      try {
        await supabase.from('quiz_results').insert({
          user_id: user.id,
          subject: 'samhallskunskap',
          topic: topicId ?? '',
          chapter_id: null,
          subtopic_index: idx,
          correct_answers: correct,
          total_questions: total,
          score_percentage: pct,
        } as any);
        setSaved(true);
      } catch (e) {
        console.error('Failed to save quiz result', e);
      }
    }
  };

  const handleRestart = () => {
    setCurrent(0);
    setAnswers(Array(total).fill(null));
    setFinished(false);
    setSaved(false);
  };

  if (topic && total === 0 && loadingQuestions) {
    return (
      <Screen>
        <TopBar
          title="Quiz"
          onBack={() => router.push(`/society-topics/${topicId}/read/${idx}`)}
        />
        <View className="flex-1 items-center justify-center p-8">
          <ActivityIndicator color={colors.primary} />
        </View>
      </Screen>
    );
  }

  if (!topic || total === 0) {
    return (
      <Screen>
        <TopBar
          title="Quiz"
          onBack={() => router.push(`/society-topics/${topicId}/read/${idx}`)}
        />
        <View className="flex-1 items-center justify-center p-8">
          <Text className="mb-4 text-muted-foreground">
            Quiz kommer snart för detta avsnitt.
          </Text>
          <Button
            variant="outline"
            onPress={() => router.push(`/society-topics/${topicId}/read/${idx}`)}
          >
            Tillbaka
          </Button>
        </View>
      </Screen>
    );
  }

  if (finished) {
    const hasNext = idx < subtopicsCount - 1;
    return (
      <Screen>
        <TopBar
          title="Resultat"
          onBack={() => router.push(`/society-topics/${topicId}`)}
        />
        <ScrollView contentContainerClassName="p-4 pb-12">
          <Card className="overflow-hidden">
            <View className="items-center border-b border-border bg-primary/10 p-8">
              <View className="h-16 w-16 items-center justify-center rounded-2xl bg-primary">
                <Ionicons name="trophy" size={28} color="#fff" />
              </View>
              <Text className="mt-4 text-2xl font-bold text-foreground">
                {percentage >= 70 ? 'Bra jobbat!' : 'Bra försök!'}
              </Text>
              <Text className="mt-1 text-muted-foreground">
                Du fick {correctCount} av {total} rätt
              </Text>
              <Text className="mt-2 text-5xl font-bold text-primary">
                {percentage}%
              </Text>
            </View>
            <View className="p-5 gap-3">
              <Text className="text-lg font-semibold text-foreground">Dina svar</Text>
              {questions.map((qq, i) => {
                const isCorrect = answers[i] === qq.correctIndex;
                return (
                  <View
                    key={i}
                    className={`rounded-xl border p-4 ${
                      isCorrect
                        ? 'border-[#22c55e]/40 bg-[#22c55e]/10'
                        : 'border-[#ef4444]/40 bg-[#ef4444]/10'
                    }`}
                  >
                    <View className="flex-row items-start gap-3">
                      <View
                        className={`h-6 w-6 items-center justify-center rounded-full ${
                          isCorrect ? 'bg-[#22c55e]' : 'bg-[#ef4444]'
                        }`}
                      >
                        <Ionicons
                          name={isCorrect ? 'checkmark' : 'close'}
                          size={14}
                          color="#fff"
                        />
                      </View>
                      <View className="flex-1 min-w-0">
                        <Text className="font-medium text-foreground">
                          {i + 1}. {qq.question}
                        </Text>
                        {!isCorrect && (
                          <Text className="mt-1 text-sm text-muted-foreground line-through">
                            {answers[i] !== null && answers[i] !== undefined
                              ? qq.options[answers[i] as number]
                              : '—'}
                          </Text>
                        )}
                        <Text className="mt-0.5 text-sm text-[#15803d]">
                          Rätt svar: {qq.options[qq.correctIndex]}
                        </Text>
                      </View>
                    </View>
                  </View>
                );
              })}
              <Button variant="outline" className="mt-2" onPress={handleRestart}>
                <Ionicons name="refresh" size={16} color={colors.text} />
                Gör om quiz
              </Button>
              <View className="flex-row gap-3">
                <Button
                  variant="outline"
                  className="flex-1"
                  onPress={() => router.push(`/society-topics/${topicId}`)}
                >
                  Alla kapitel
                </Button>
                <Button
                  className="flex-1"
                  disabled={!hasNext}
                  onPress={() =>
                    hasNext &&
                    router.push(`/society-topics/${topicId}/read/${idx + 1}`)
                  }
                >
                  Nästa kapitel
                </Button>
              </View>
            </View>
          </Card>
        </ScrollView>
      </Screen>
    );
  }

  return (
    <Screen>
      <TopBar
        title={`Tillbaka till ${subtopicTitle}`}
        onBack={() => router.push(`/society-topics/${topicId}/read/${idx}`)}
        right={
          <Text className="text-xs text-muted-foreground">
            {current + 1} av {total}
          </Text>
        }
      />
      <ScrollView contentContainerClassName="p-4 pb-12">
        <Progress value={(answeredCount / total) * 100} className="mb-2" />
        <Text className="mb-4 text-center text-xs text-muted-foreground">
          {answeredCount} av {total} besvarade
        </Text>

        {/* Dots */}
        <View className="mb-6 flex-row flex-wrap justify-center gap-2">
          {questions.map((_, i) => {
            const isActive = i === current;
            const isAnswered = answers[i] !== null && answers[i] !== undefined;
            return (
              <Pressable
                key={i}
                onPress={() => {
                  setCurrent(i);
                  setShowTranslated(false);
                }}
                className={`h-9 w-9 items-center justify-center rounded-full border-2 ${
                  isActive
                    ? isAnswered
                      ? 'border-secondary bg-secondary'
                      : 'border-primary bg-primary'
                    : isAnswered
                      ? 'border-secondary bg-secondary'
                      : 'border-transparent bg-muted'
                }`}
              >
                <Text
                  className={`text-sm font-semibold ${
                    isActive && !isAnswered
                      ? 'text-primary-foreground'
                      : isAnswered
                        ? 'text-secondary-foreground'
                        : 'text-muted-foreground'
                  }`}
                >
                  {i + 1}
                </Text>
              </Pressable>
            );
          })}
        </View>

        <Card>
          <View className="p-6">
            <View className="mb-4 flex-row items-center justify-between">
              <Text className="text-xs font-semibold uppercase tracking-wider text-primary">
                Fråga {current + 1}
              </Text>
              {showTranslateBtn && (
                <Button
                  size="sm"
                  variant={showTranslated ? 'default' : 'outline'}
                  disabled={translatingIdx === current}
                  onPress={handleToggleTranslate}
                >
                  {translatingIdx === current ? (
                    <ActivityIndicator size="small" color={colors.primary} />
                  ) : (
                    <Ionicons
                      name="language"
                      size={14}
                      color={showTranslated ? '#fff' : colors.text}
                    />
                  )}
                  {showTranslated ? 'Dölj' : 'Översätt'}
                </Button>
              )}
            </View>
            <Text className="text-xl font-bold text-foreground">{q.question}</Text>
            {showTranslated && translated && (
              <Text className="mt-2 text-base italic text-muted-foreground">
                {translated.question}
              </Text>
            )}

            <View className="mt-6 gap-3">
              {q.options.map((option, i) => {
                const isSelected = selected === i;
                return (
                  <Pressable
                    key={i}
                    onPress={() => handleSelect(i)}
                    className={`flex-row items-start gap-3 rounded-xl border-2 p-4 ${
                      isSelected
                        ? 'border-primary bg-primary/10'
                        : 'border-border'
                    }`}
                  >
                    <View
                      className={`h-8 w-8 items-center justify-center rounded-full ${
                        isSelected ? 'bg-primary' : 'bg-muted'
                      }`}
                    >
                      <Text
                        className={`text-sm font-bold ${
                          isSelected
                            ? 'text-primary-foreground'
                            : 'text-muted-foreground'
                        }`}
                      >
                        {String.fromCharCode(65 + i)}
                      </Text>
                    </View>
                    <View className="flex-1 min-w-0">
                      <Text className="text-base font-medium text-foreground">
                        {option}
                      </Text>
                      {showTranslated && translated?.options?.[i] && (
                        <Text className="mt-1 text-sm italic text-muted-foreground">
                          {translated.options[i]}
                        </Text>
                      )}
                    </View>
                  </Pressable>
                );
              })}
            </View>

            <View className="mt-8 flex-row items-center justify-between gap-3">
              <Button
                variant="outline"
                disabled={current === 0}
                onPress={() => {
                  setCurrent(current - 1);
                  setShowTranslated(false);
                }}
              >
                <Ionicons name="arrow-back" size={16} color={colors.text} />
                Föregående
              </Button>
              {current + 1 < total ? (
                <Button
                  onPress={() => {
                    setCurrent(current + 1);
                    setShowTranslated(false);
                  }}
                >
                  Nästa fråga
                  <Ionicons name="arrow-forward" size={16} color="#fff" />
                </Button>
              ) : (
                <Button
                  variant="hero"
                  disabled={answeredCount < total}
                  onPress={handleSubmit}
                >
                  Avsluta quiz
                  <Ionicons name="checkmark" size={16} color={colors.text} />
                </Button>
              )}
            </View>
          </View>
        </Card>
      </ScrollView>
    </Screen>
  );
}
