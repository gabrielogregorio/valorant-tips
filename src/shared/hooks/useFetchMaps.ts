import { useQuery } from '@tanstack/react-query';
import { api } from '@/libs/api';
import { mapSchema, parseApiList, type MapsType } from '@/shared/schemas/apiSchemas';

export const useFetchMaps = () => {
  const { data, error, isLoading, refetch } = useQuery<MapsType[]>({
    queryKey: ['maps'],
    queryFn: async () => parseApiList(mapSchema, (await api.get<unknown>('/maps')).data),
    refetchOnWindowFocus: false,
    refetchOnReconnect: true,
    staleTime: 0,
    retry: 3,
  });

  return { maps: data, error, isLoading, reload: refetch };
};
