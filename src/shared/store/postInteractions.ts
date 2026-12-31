'use client';

import { create } from 'zustand';
import { storage } from '@/libs/storage';

// Mesmas chaves de antes no localStorage: quem já tinha posts salvos não perde nada.
const KEYS = {
  saved: 'post_saved_ids',
  tested: 'post_tested_ids',
} as const;

export type PostInteractionStatus = {
  saved: boolean;
  tested: boolean;
};

type PostInteractionsState = {
  savedIds: string[];
  testedIds: string[];
  hydrated: boolean;
  hydrate: () => void;
  toggleSaved: (id: string) => boolean;
  toggleTested: (id: string) => boolean;
  clearSaved: () => void;
  clearTested: () => void;
};

const toggleIn = (list: string[], id: string): string[] =>
  list.includes(id) ? list.filter((item) => item !== id) : [...list, id];

const readAll = () => ({
  savedIds: storage.get<string[]>(KEYS.saved, []),
  testedIds: storage.get<string[]>(KEYS.tested, []),
});

// Estado único para todos os componentes: o card e as páginas /saved e /tested ficam sempre em sincronia.
// Começa vazio no servidor e só lê o localStorage no cliente (hydrate), evitando erro de hidratação.
export const usePostInteractionsStore = create<PostInteractionsState>()((set, get) => ({
  savedIds: [],
  testedIds: [],
  hydrated: false,

  hydrate: () => {
    if (get().hydrated) {
      return;
    }

    set({ ...readAll(), hydrated: true });

    // Mantém abas diferentes do navegador em sincronia.
    window.addEventListener('storage', (event) => {
      if (event.key === KEYS.saved || event.key === KEYS.tested) {
        set(readAll());
      }
    });
  },

  toggleSaved: (id) => {
    const savedIds = toggleIn(get().savedIds, id);
    storage.set(KEYS.saved, savedIds);
    set({ savedIds });

    return savedIds.includes(id);
  },

  toggleTested: (id) => {
    const testedIds = toggleIn(get().testedIds, id);
    storage.set(KEYS.tested, testedIds);
    set({ testedIds });

    return testedIds.includes(id);
  },

  clearSaved: () => {
    storage.remove(KEYS.saved);
    set({ savedIds: [] });
  },

  clearTested: () => {
    storage.remove(KEYS.tested);
    set({ testedIds: [] });
  },
}));
