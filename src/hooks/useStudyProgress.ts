import { useSyncExternalStore } from 'react';
import {
  getAllProgress,
  getReadCount,
  hydrateStudyProgress,
  subscribeStudyProgress,
} from '@/lib/studyProgress';

// Kick off hydration once on import.
void hydrateStudyProgress();

/**
 * Subscribes to study-progress changes so screens re-render when a subtopic
 * is marked as read. Returns the full progress map.
 */
export function useStudyProgress() {
  return useSyncExternalStore(subscribeStudyProgress, getAllProgress, getAllProgress);
}

/** Reactive read-count for a single topic. */
export function useTopicReadCount(topicId: string): number {
  useStudyProgress();
  return getReadCount(topicId);
}
