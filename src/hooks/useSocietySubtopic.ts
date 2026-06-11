import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { societyContent, type SubtopicContent, type ContentSection } from '@/data/societyContent';

interface UseSocietySubtopicResult {
  source: SubtopicContent | null;
  loading: boolean;
}

function bundledFallback(topicId: string | undefined, idx: number): SubtopicContent | null {
  if (!topicId) return null;
  return societyContent[topicId]?.[idx] ?? null;
}

/**
 * Loads a Samhällskunskap subtopic (Swedish source) from Supabase, falling back
 * to the bundled content if the row is missing or the request fails. The result
 * is the SV source that is then fed into the translation hook for other locales.
 */
export function useSocietySubtopic(
  topicId: string | undefined,
  idx: number,
): UseSocietySubtopicResult {
  const [source, setSource] = useState<SubtopicContent | null>(() =>
    bundledFallback(topicId, idx),
  );
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    const fallback = bundledFallback(topicId, idx);

    if (!topicId) {
      setSource(null);
      setLoading(false);
      return;
    }

    setLoading(true);

    (async () => {
      try {
        const { data, error } = await supabase
          .from('society_subtopics')
          .select('title, sections')
          .eq('topic_id', topicId)
          .eq('sub_index', idx)
          .eq('is_published', true)
          .maybeSingle();
        if (cancelled) return;
        if (error) throw error;
        if (data) {
          setSource({
            title: data.title,
            sections: (data.sections as unknown as ContentSection[]) ?? [],
          });
        } else {
          setSource(fallback);
        }
      } catch (e) {
        if (cancelled) return;
        console.error('[useSocietySubtopic]', e);
        setSource(fallback);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [topicId, idx]);

  return { source, loading };
}
