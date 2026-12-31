import { useQuery } from '@tanstack/react-query';
import { api } from '@/libs/api';
import { parseApiList, postSchema, type PostsServiceType } from '@/shared/schemas/apiSchemas';

export const useFetchStablePosts = () => {
  const { data, error, isLoading, refetch } = useQuery<PostsServiceType[]>({
    queryKey: ['posts'],
    queryFn: async () => parseApiList(postSchema, (await api.get<unknown>('/posts')).data),
    staleTime: Infinity,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
    retry: 3,
  });

  return { posts: data, error, isLoading, reload: refetch };
};
