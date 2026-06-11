import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { societyQuiz, type QuizQuestion } from '@/data/societyQuiz';

interface UseSocietyQuizResult {
  questions: QuizQuestion[];
  loading: boolean;
}

function bundledFallback(topicId: string | undefined, idx: number): QuizQuestion[] {
  if (!topicId) return [];
  return societyQuiz[topicId]?.[idx] ?? [];
}

/**
 * Loads quiz questions for a Samhällskunskap subtopic from Supabase, falling
 * back to the bundled questions if none are found or the request fails.
 */
export function useSocietyQuiz(
  topicId: string | undefined,
  idx: number,
): UseSocietyQuizResult {
  const [questions, setQuestions] = useState<QuizQuestion[]>(() =>
    bundledFallback(topicId, idx),
  );
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    const fallback = bundledFallback(topicId, idx);

    if (!topicId) {
      setQuestions([]);
      setLoading(false);
      return;
    }

    setLoading(true);

    (async () => {
      try {
        const { data, error } = await supabase
          .from('society_quiz_questions')
          .select('question, options, correct_index, sort_order')
          .eq('topic_id', topicId)
          .eq('sub_index', idx)
          .order('sort_order', { ascending: true });
        if (cancelled) return;
        if (error) throw error;
        if (data && data.length > 0) {
          setQuestions(
            data.map((row) => ({
              question: row.question,
              options: (row.options as unknown as string[]) ?? [],
              correctIndex: row.correct_index,
            })),
          );
        } else {
          setQuestions(fallback);
        }
      } catch (e) {
        if (cancelled) return;
        console.error('[useSocietyQuiz]', e);
        setQuestions(fallback);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [topicId, idx]);

  return { questions, loading };
}
