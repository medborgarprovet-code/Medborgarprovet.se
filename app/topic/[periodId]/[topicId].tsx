import { useEffect, useMemo, useState } from 'react';
import { ScrollView, View, Text, Image, Pressable, ActivityIndicator } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Screen, TopBar, Card, Button } from '@/components/kit';
import { TextToSpeechPlayer } from '@/components/study/TextToSpeechPlayer';
import { useAuth } from '@/providers/AuthProvider';
import { useChapterAccess } from '@/hooks/useChapterAccess';
import { useLanguage } from '@/providers/I18nProvider';
import { supabase } from '@/lib/supabase';
import { resolveStudyImage } from '@/data/studyImages';
import { colors } from '@/theme';

const TOPIC_TO_SORT_ORDER: Record<
  string,
  Record<string, { subcategory: string; sortOrder: number }>
> = {
  'prehistoric-early': {
    'ice-age': { subcategory: 'Förhistoria och tidiga epoker', sortOrder: 1 },
  },
};

interface DbQuestion {
  id: string;
  question_text: string;
  option_a: string;
  option_b: string;
  option_c: string;
  option_d: string;
  sort_order: number;
}

interface DbChapter {
  id: string;
  title: string;
  body: string;
  category: string;
  subcategory: string | null;
}

const LETTERS = ['A', 'B', 'C', 'D'] as const;

export default function TopicContentScreen() {
  const { periodId, topicId } = useLocalSearchParams<{
    periodId: string;
    topicId: string;
  }>();
  const { user } = useAuth();
  const { currentLanguage } = useLanguage();

  const [chapter, setChapter] = useState<DbChapter | null>(null);
  const [questions, setQuestions] = useState<DbQuestion[]>([]);
  const [loadingChapter, setLoadingChapter] = useState(true);

  const [showQuiz, setShowQuiz] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<'A' | 'B' | 'C' | 'D' | ''>('');
  const [answers, setAnswers] = useState<Record<string, 'A' | 'B' | 'C' | 'D'>>({});
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [score, setScore] = useState(0);
  const [grading, setGrading] = useState(false);

  const chapterKey = `${periodId}/${topicId}`;
  const access = useChapterAccess(chapterKey);

  useEffect(() => {
    const fetchChapter = async () => {
      setLoadingChapter(true);
      const mapping =
        periodId && topicId ? TOPIC_TO_SORT_ORDER[periodId]?.[topicId] : null;
      if (!mapping) {
        setChapter(null);
        setQuestions([]);
        setLoadingChapter(false);
        return;
      }
      const { data: gcData, error: gcErr } = await supabase.functions.invoke(
        'get-chapter',
        {
          body: {
            category: 'Svensk historia',
            subcategory: mapping.subcategory,
            sort_order: mapping.sortOrder,
            language: currentLanguage,
          },
        },
      );
      if (gcErr || !gcData?.chapter) {
        setChapter(null);
        setQuestions([]);
        setLoadingChapter(false);
        return;
      }
      if (gcData.access !== 'full') {
        setChapter({
          id: gcData.chapter.id,
          title: gcData.chapter.title,
          body: gcData.chapter.preview ?? '',
          category: 'Svensk historia',
          subcategory: mapping.subcategory,
        });
        setQuestions([]);
        setLoadingChapter(false);
        return;
      }
      const chapterData: DbChapter = {
        id: gcData.chapter.id,
        title: gcData.chapter.title,
        body: gcData.chapter.body,
        category: gcData.chapter.category ?? 'Svensk historia',
        subcategory: gcData.chapter.subcategory ?? mapping.subcategory,
      };
      const { data: qData } = await supabase
        .from('questions')
        .select(
          'id, question_text, option_a, option_b, option_c, option_d, sort_order',
        )
        .eq('chapter_id', chapterData.id)
        .order('sort_order', { ascending: true });
      setChapter(chapterData);
      setQuestions((qData ?? []) as DbQuestion[]);
      setLoadingChapter(false);
    };
    fetchChapter();
  }, [periodId, topicId, currentLanguage]);

  useEffect(() => {
    if (access.hasAccess && access.reason === 'within_quota') {
      access.recordOpen();
    }
  }, [access.hasAccess, access.reason]);

  const bodyBlocks = useMemo(() => {
    const body = chapter?.body ?? '';
    let blocks = body
      .split(/\n\s*\n/)
      .map((b) => b.trim())
      .filter(Boolean);
    if (blocks.length <= 1) {
      blocks = body
        .split(/\n/)
        .map((b) => b.trim())
        .filter(Boolean);
    }
    return blocks.map((block, i) => {
      const isChapterTitle = block.startsWith('Kapitel');
      const isHeading =
        !isChapterTitle &&
        block.length < 90 &&
        !/[.!]$/.test(block) &&
        block.split(/\s+/).length <= 12;
      return {
        id: `section-${i}`,
        text: block,
        kind: isChapterTitle ? 'title' : isHeading ? 'heading' : 'paragraph',
      } as const;
    });
  }, [chapter?.body]);

  const handleQuizSubmit = async () => {
    if (!selectedAnswer || questions.length === 0) return;
    const currentQ = questions[currentQuestion];
    const updated = { ...answers, [currentQ.id]: selectedAnswer };
    setAnswers(updated);
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer('');
      return;
    }
    if (!user || !chapter) {
      setQuizCompleted(true);
      return;
    }
    setGrading(true);
    try {
      const { data, error } = await supabase.functions.invoke('grade-quiz', {
        body: {
          chapter_id: chapter.id,
          answers: Object.entries(updated).map(([question_id, selected_option]) => ({
            question_id,
            selected_option,
          })),
        },
      });
      if (error) throw error;
      setScore((data?.correct_answers as number) ?? 0);
      setQuizCompleted(true);
    } catch (err) {
      console.error('[grade-quiz] failed', err);
      setQuizCompleted(true);
    } finally {
      setGrading(false);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setSelectedAnswer('');
    setQuizCompleted(false);
    setScore(0);
    setAnswers({});
    setShowQuiz(false);
  };

  if (loadingChapter || access.loading) {
    return (
      <Screen>
        <TopBar title="…" onBack={() => router.push(`/period/${periodId}`)} />
        <View className="flex-1 items-center justify-center">
          <ActivityIndicator color={colors.primary} />
        </View>
      </Screen>
    );
  }

  if (!chapter) {
    return (
      <Screen>
        <TopBar title="" onBack={() => router.push(`/period/${periodId}`)} />
        <View className="flex-1 items-center justify-center p-8">
          <Text className="text-center text-muted-foreground">
            Kapitlet är inte tillgängligt ännu.
          </Text>
          <Button className="mt-4" onPress={() => router.push(`/period/${periodId}`)}>
            Tillbaka
          </Button>
        </View>
      </Screen>
    );
  }

  if (!access.hasAccess) {
    return (
      <Screen>
        <TopBar title={chapter.title} onBack={() => router.push(`/period/${periodId}`)} />
        <View className="flex-1 items-center justify-center p-8">
          <View className="h-16 w-16 items-center justify-center rounded-2xl bg-secondary">
            <Ionicons name="lock-closed" size={28} color={colors.text} />
          </View>
          <Text className="mt-4 text-2xl font-semibold text-foreground">Låst</Text>
          <Text className="mt-1 text-center text-muted-foreground">
            {access.hoursRemaining
              ? `Du kan öppna ett nytt kapitel om ${access.hoursRemaining}h, eller uppgradera till Premium.`
              : 'Logga in eller uppgradera för att läsa detta kapitel.'}
          </Text>
          {!user && (
            <Button className="mt-4" onPress={() => router.push('/(auth)/login')}>
              Logga in
            </Button>
          )}
        </View>
      </Screen>
    );
  }

  const currentQ = questions[currentQuestion];

  return (
    <Screen>
      <TopBar title={chapter.title} onBack={() => router.push(`/period/${periodId}`)} />
      <ScrollView contentContainerClassName="p-4 pb-12">
        {!showQuiz ? (
          <>
            {!!chapter.body && (
              <View className="mb-3">
                <TextToSpeechPlayer text={chapter.body} language={currentLanguage} />
              </View>
            )}
            <Card>
              <View className="p-5 gap-3">
                {bodyBlocks.map((block) => {
                  if (block.kind === 'title') {
                    return (
                      <Text
                        key={block.id}
                        className="mt-1 text-2xl font-bold text-foreground"
                      >
                        {block.text}
                      </Text>
                    );
                  }
                  if (block.kind === 'heading') {
                    return (
                      <Text
                        key={block.id}
                        className="mt-4 text-lg font-bold text-foreground"
                      >
                        {block.text}
                      </Text>
                    );
                  }
                  const img =
                    /För länge sedan var jorden mycket kallare/i.test(block.text)
                      ? resolveStudyImage('/src/assets/ice-age.png')
                      : /Utan metaller fick människorna/i.test(block.text)
                        ? resolveStudyImage('/src/assets/stone-tools.png')
                        : /Det äldsta fyndet av människor i Sverige/i.test(block.text)
                          ? resolveStudyImage('/src/assets/segerbo.png')
                          : undefined;
                  return (
                    <View key={block.id}>
                      <Text className="text-base leading-7 text-foreground">
                        {block.text}
                      </Text>
                      {img && (
                        <Image
                          source={img}
                          resizeMode="cover"
                          style={{
                            width: '100%',
                            aspectRatio: 4 / 3,
                            borderRadius: 12,
                            marginTop: 12,
                          }}
                        />
                      )}
                    </View>
                  );
                })}
              </View>
            </Card>

            {questions.length > 0 && (
              <Button className="mt-6" onPress={() => setShowQuiz(true)}>
                <Ionicons name="sparkles" size={16} color="#fff" />
                Starta quiz ({questions.length} frågor)
              </Button>
            )}
          </>
        ) : quizCompleted ? (
          <Card className="overflow-hidden">
            <View className="items-center border-b border-border bg-primary/10 p-8">
              <View className="h-16 w-16 items-center justify-center rounded-2xl bg-primary">
                <Ionicons name="trophy" size={28} color="#fff" />
              </View>
              <Text className="mt-4 text-2xl font-bold text-foreground">
                {score} / {questions.length}
              </Text>
              <Text className="mt-1 text-muted-foreground">rätt svar</Text>
            </View>
            <View className="p-5 gap-3">
              <Button variant="outline" onPress={resetQuiz}>
                <Ionicons name="refresh" size={16} color={colors.text} />
                Gör om
              </Button>
              <Button onPress={() => router.push(`/period/${periodId}`)}>
                Tillbaka till epok
              </Button>
            </View>
          </Card>
        ) : (
          <Card>
            <View className="p-5">
              <Text className="text-xs font-semibold uppercase tracking-wider text-primary">
                Fråga {currentQuestion + 1} av {questions.length}
              </Text>
              <Text className="mt-2 text-xl font-bold text-foreground">
                {currentQ?.question_text}
              </Text>
              <View className="mt-5 gap-3">
                {LETTERS.map((letter) => {
                  const optionText = currentQ?.[
                    `option_${letter.toLowerCase()}` as keyof DbQuestion
                  ] as string;
                  if (!optionText) return null;
                  const isSelected = selectedAnswer === letter;
                  return (
                    <Pressable
                      key={letter}
                      onPress={() => setSelectedAnswer(letter)}
                      className={`flex-row items-start gap-3 rounded-xl border-2 p-4 ${
                        isSelected ? 'border-primary bg-primary/10' : 'border-border'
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
                          {letter}
                        </Text>
                      </View>
                      <Text className="flex-1 text-base text-foreground">
                        {optionText}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
              <Button
                className="mt-6"
                disabled={!selectedAnswer || grading}
                loading={grading}
                onPress={handleQuizSubmit}
              >
                {currentQuestion < questions.length - 1 ? 'Nästa fråga' : 'Avsluta quiz'}
              </Button>
            </View>
          </Card>
        )}
      </ScrollView>
    </Screen>
  );
}
