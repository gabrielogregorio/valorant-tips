'use client';

import { usePostInteractionsStore } from '@/shared/store/postInteractions';
import { useHydratePostInteractions } from './usePostInteractions';

export function useTestedPost() {
  useHydratePostInteractions();

  const testedIds = usePostInteractionsStore((state) => state.testedIds);
  const toggle = usePostInteractionsStore((state) => state.toggleTested);

  return { testedIds, toggle };
}
