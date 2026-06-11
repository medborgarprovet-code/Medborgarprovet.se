import { useCallback, useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/providers/AuthProvider';
import { useSubscription } from '@/providers/SubscriptionProvider';

interface AccessState {
  loading: boolean;
  hasAccess: boolean;
  reason: 'premium' | 'already_opened' | 'within_quota' | 'locked' | 'loading';
  hoursRemaining?: number;
  recordOpen: () => Promise<boolean>;
}

/**
 * Free users may open 1 NEW chapter per rolling 24h window.
 * Already-opened chapters can be re-read freely.
 * Premium / 4-month users have unlimited access.
 */
export const useChapterAccess = (chapterKey: string): AccessState => {
  const { user } = useAuth();
  const { isPremium, loading: subLoading } = useSubscription();
  const [loading, setLoading] = useState(true);
  const [hasAccess, setHasAccess] = useState(false);
  const [reason, setReason] = useState<AccessState['reason']>('loading');
  const [hoursRemaining, setHoursRemaining] = useState<number | undefined>();

  const evaluate = useCallback(async () => {
    setLoading(true);
    if (!user) {
      setHasAccess(false);
      setReason('locked');
      setLoading(false);
      return;
    }
    if (isPremium) {
      setHasAccess(true);
      setReason('premium');
      setLoading(false);
      return;
    }

    const { data: existing } = await supabase
      .from('chapter_access_log')
      .select('id')
      .eq('user_id', user.id)
      .eq('chapter_key', chapterKey)
      .limit(1)
      .maybeSingle();

    if (existing) {
      setHasAccess(true);
      setReason('already_opened');
      setLoading(false);
      return;
    }

    const since = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();
    const { data: recent } = await supabase
      .from('chapter_access_log')
      .select('opened_at')
      .eq('user_id', user.id)
      .gte('opened_at', since)
      .order('opened_at', { ascending: false })
      .limit(1);

    if (recent && recent.length > 0) {
      const lastOpened = new Date(recent[0].opened_at).getTime();
      const elapsed = Date.now() - lastOpened;
      const remainingMs = 24 * 60 * 60 * 1000 - elapsed;
      setHoursRemaining(Math.ceil(remainingMs / (60 * 60 * 1000)));
      setHasAccess(false);
      setReason('locked');
    } else {
      setHasAccess(true);
      setReason('within_quota');
    }
    setLoading(false);
  }, [user, isPremium, chapterKey]);

  useEffect(() => {
    if (!subLoading) evaluate();
  }, [evaluate, subLoading]);

  const recordOpen = useCallback(async () => {
    if (!user || isPremium) return true;
    const { data: existing } = await supabase
      .from('chapter_access_log')
      .select('id')
      .eq('user_id', user.id)
      .eq('chapter_key', chapterKey)
      .limit(1)
      .maybeSingle();
    if (existing) return true;
    const { error } = await supabase
      .from('chapter_access_log')
      .insert({ user_id: user.id, chapter_key: chapterKey });
    if (error) {
      console.error('[chapter-access] insert failed', error);
      return false;
    }
    return true;
  }, [user, isPremium, chapterKey]);

  return { loading, hasAccess, reason, hoursRemaining, recordOpen };
};
