import { formatI18n } from '@/libs/i18n';
import { useApiQuery } from '@/libs/useRequestCache';

type UserType = {
  imageUrl: string;
  username: string;
  name: string;
};

export const useFetchUserLogged = () => {
  const { data, error, isLoading, mutate } = useApiQuery<UserType>('/users/me');

  return {
    data,
    errorMessage: error ? formatI18n('msg.error.onFetchUserLogged') : '',
    isLoading,
    reload: mutate,
  };
};
