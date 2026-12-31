import { formatI18n } from '@/libs/i18n';
import { useApiQuery } from '@/libs/useRequestCache';

type SuggestionsType = {
  createdAt: string;
  description: string;
  email: string;
  id: string;
  postId: string;
  status: string;
  updatedAt: string;
};

export const useFetchSuggestions = () => {
  const { data, error, isLoading, mutate } = useApiQuery<SuggestionsType[]>('/suggestions');

  return {
    data,
    errorMessage: error ? formatI18n('msg.error.onFetchSuggestions') : '',
    isLoading,
    reload: mutate,
  };
};
