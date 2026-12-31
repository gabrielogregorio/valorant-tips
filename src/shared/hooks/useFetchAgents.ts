import { useQuery } from '@tanstack/react-query';
import { api } from '@/libs/api';
import { agentSchema, parseApiList, type AgentType } from '@/shared/schemas/apiSchemas';

export const useFetchAgents = () => {
  const { data, error, isLoading, refetch } = useQuery<AgentType[]>({
    queryKey: ['agents'],
    queryFn: async () => parseApiList(agentSchema, (await api.get<unknown>('/agents')).data),
    refetchOnWindowFocus: false,
    refetchOnReconnect: true,
    staleTime: 0,
    retry: 3,
  });

  return { agents: data, error, isLoading, reload: refetch };
};
