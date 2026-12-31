'use client';

import { usePostInteractionsStore } from '@/shared/store/postInteractions';
import { useHydratePostInteractions } from './usePostInteractions';

export function useSavedPost() {
  useHydratePostInteractions();

  const savedIds = usePostInteractionsStore((state) => state.savedIds);
  const toggle = usePostInteractionsStore((state) => state.toggleSaved);

  return { savedIds, toggle };
}
