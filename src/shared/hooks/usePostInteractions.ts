'use client';

import { useEffect } from 'react';
import { usePostInteractionsStore } from '@/shared/store/postInteractions';

export const useHydratePostInteractions = () => {
  const hydrate = usePostInteractionsStore((state) => state.hydrate);

  useEffect(() => {
    hydrate();
  }, [hydrate]);
};

export function usePostInteractions(id: string) {
  useHydratePostInteractions();

  const saved = usePostInteractionsStore((state) => state.savedIds.includes(id));
  const tested = usePostInteractionsStore((state) => state.testedIds.includes(id));
  const toggleSaved = usePostInteractionsStore((state) => state.toggleSaved);
  const toggleTested = usePostInteractionsStore((state) => state.toggleTested);

  return {
    saved,
    tested,
    toggleSaved: () => toggleSaved(id),
    toggleTested: () => toggleTested(id),
  };
}
