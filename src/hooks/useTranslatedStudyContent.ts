import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import type { SubtopicContent } from '@/data/societyContent';

interface UseTranslatedStudyContentArgs {
  topicId: string | undefined;
  subIndex: number;
  language: string;
  source: SubtopicContent | null;
}

export function useTranslatedStudyContent({
  topicId,
  subIndex,
  language,
  source,
}: UseTranslatedStudyContentArgs) {
  const [content, setContent] = useState<SubtopicContent | null>(source);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    if (!source || !topicId) {
      setContent(source);
      return;
    }
    if (language === 'sv') {
      setContent(source);
      setError(null);
      setLoading(false);
      return;
    }

    setContent(null);
    setLoading(true);
    setError(null);

    (async () => {
      try {
        const { data, error: fnErr } = await supabase.functions.invoke(
          'translate-study',
          { body: { topic_id: topicId, sub_index: subIndex, language, source } },
        );
        if (cancelled) return;
        if (fnErr) throw fnErr;
        if (data?.content) {
          setContent(data.content as SubtopicContent);
        } else {
          setContent(source);
        }
      } catch (e) {
        if (cancelled) return;
        console.error('[useTranslatedStudyContent]', e);
        setError(e instanceof Error ? e.message : 'translation failed');
        setContent(source);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [topicId, subIndex, language, source]);

  return { content, loading, error };
}
