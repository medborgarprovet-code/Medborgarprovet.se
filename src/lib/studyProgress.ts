// Local progress tracking for study reading, persisted with AsyncStorage.
// When logged in, progress is also synced to Supabase so web and app share state.
import AsyncStorage from '@react-native-async-storage/async-storage';
import { supabase } from '@/lib/supabase';

const KEY = 'study_progress_v1';

type ProgressMap = Record<string, Record<string, { read?: boolean }>>;

let cache: ProgressMap = {};
let hydrated = false;
const listeners = new Set<() => void>();

const notify = () => listeners.forEach((l) => l());

export const subscribeStudyProgress = (listener: () => void): (() => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

export const hydrateStudyProgress = async (): Promise<void> => {
  if (hydrated) return;
  try {
    const raw = await AsyncStorage.getItem(KEY);
    cache = raw ? (JSON.parse(raw) as ProgressMap) : {};
  } catch {
    cache = {};
  }
  hydrated = true;
  notify();
};

const persist = async (data: ProgressMap) => {
  cache = data;
  notify();
  try {
    await AsyncStorage.setItem(KEY, JSON.stringify(data));
  } catch {
    /* ignore */
  }
};

const pushReadToServer = async (userId: string, topicId: string, subIndex: number) => {
  try {
    await supabase.from('study_progress').upsert(
      {
        user_id: userId,
        topic_id: topicId,
        sub_index: subIndex,
        read: true,
      },
      { onConflict: 'user_id,topic_id,sub_index' },
    );
  } catch {
    /* ignore — local progress still saved */
  }
};

/** Merge remote progress into local cache and push any local-only reads to the server. */
export const syncStudyProgressForUser = async (userId: string): Promise<void> => {
  await hydrateStudyProgress();

  const { data: rows } = await supabase
    .from('study_progress')
    .select('topic_id, sub_index, read')
    .eq('user_id', userId);

  const merged: ProgressMap = { ...cache };

  for (const row of rows ?? []) {
    if (!row.read) continue;
    const key = String(row.sub_index);
    if (!merged[row.topic_id]) merged[row.topic_id] = {};
    merged[row.topic_id][key] = { ...merged[row.topic_id][key], read: true };
  }

  await persist(merged);

  for (const [topicId, subs] of Object.entries(cache)) {
    for (const [subKey, val] of Object.entries(subs)) {
      if (val?.read) {
        await pushReadToServer(userId, topicId, Number(subKey));
      }
    }
  }
};

export const markSubtopicRead = async (topicId: string, subIndex: number) => {
  const key = String(subIndex);
  const data: ProgressMap = { ...cache };
  if (!data[topicId]) data[topicId] = {};
  if (data[topicId][key]?.read) return;
  data[topicId] = {
    ...data[topicId],
    [key]: { ...(data[topicId][key] || {}), read: true },
  };
  await persist(data);

  const {
    data: { session },
  } = await supabase.auth.getSession();
  if (session?.user) {
    await pushReadToServer(session.user.id, topicId, subIndex);
  }
};

export const getReadCount = (topicId: string): number => {
  const t = cache[topicId];
  if (!t) return 0;
  return Object.values(t).filter((v) => v?.read).length;
};

export const getAllProgress = (): ProgressMap => cache;
