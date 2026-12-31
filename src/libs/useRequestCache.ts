import { useQuery } from '@tanstack/react-query';
import { api } from '@/libs/api';
import { unwrapApiEnvelope } from '@/shared/schemas/apiSchemas';

const TIME_IN_MS_TO_RETRY_INTERVAL = 2000;

// GET em cache com React Query. A chave da query é a própria URL.
export const useApiQuery = <T>(url: string) => {
  const { data, error, isLoading, refetch } = useQuery({
    queryKey: [url],
    queryFn: async () => unwrapApiEnvelope((await api.get<unknown>(url)).data) as T,
    enabled: Boolean(url),
    retryDelay: TIME_IN_MS_TO_RETRY_INTERVAL,
  });

  return {
    data,
    isLoading,
    mutate: () => {
      void refetch();
    },
    error,
  };
};
