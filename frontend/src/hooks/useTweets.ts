import {
  useInfiniteQuery,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";
import api from "@/lib/api";
import type { Tweet } from "@/types";

// ─── Feed ────────────────────────────────────────────────────────────────────

export function useFeed() {
  return useInfiniteQuery({
    queryKey: ["tweets", "feed"],
    queryFn: async ({ pageParam }) => {
      const params = pageParam ? `?cursor=${pageParam}` : "";
      const res = await api.get(`/api/tweets${params}`);
      return res.data;
    },
    initialPageParam: null as string | null,
    getNextPageParam: (lastPage) => lastPage.nextCursor ?? null,
  });
}

// ─── Create Tweet ─────────────────────────────────────────────────────────────

export function useCreateTweet() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: { content: string; parentId?: string }) => {
      const res = await api.post("/api/tweets", data);
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tweets"] });
    },
  });
}

// ─── Like ─────────────────────────────────────────────────────────────────────

export function useLike() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (tweetId: string) => {
      const res = await api.post(`/api/tweets/${tweetId}/like`);
      return res.data;
    },
    onMutate: async (tweetId: string) => {
      await queryClient.cancelQueries({ queryKey: ["tweets"] });
      const previousData = queryClient.getQueriesData({ queryKey: ["tweets"] });

      queryClient.setQueriesData({ queryKey: ["tweets"] }, (old: any) => {
        if (!old?.pages) return old;
        return {
          ...old,
          pages: old.pages.map((page: any) => ({
            ...page,
            tweets: page.tweets.map((tweet: Tweet) => {
              if (tweet.id !== tweetId) return tweet;
              const newIsLiked = !tweet.isLiked;
              return {
                ...tweet,
                isLiked: newIsLiked,
                _count: {
                  ...tweet._count,
                  likes: tweet._count.likes + (newIsLiked ? 1 : -1),
                },
              };
            }),
          })),
        };
      });

      return { previousData };
    },
    onError: (_err, _tweetId, context) => {
      context?.previousData?.forEach(([queryKey, data]) => {
        queryClient.setQueryData(queryKey, data);
      });
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["tweets"] });
    },
  });
}

// ─── Retweet ──────────────────────────────────────────────────────────────────

export function useRetweet() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (tweetId: string) => {
      const res = await api.post(`/api/tweets/${tweetId}/retweet`);
      return res.data;
    },
    onMutate: async (tweetId: string) => {
      await queryClient.cancelQueries({ queryKey: ["tweets"] });
      const previousData = queryClient.getQueriesData({ queryKey: ["tweets"] });

      queryClient.setQueriesData({ queryKey: ["tweets"] }, (old: any) => {
        if (!old?.pages) return old;
        return {
          ...old,
          pages: old.pages.map((page: any) => ({
            ...page,
            tweets: page.tweets.map((tweet: Tweet) => {
              if (tweet.id !== tweetId) return tweet;
              const newIsRetweeted = !tweet.isRetweeted;
              return {
                ...tweet,
                isRetweeted: newIsRetweeted,
                _count: {
                  ...tweet._count,
                  retweets: tweet._count.retweets + (newIsRetweeted ? 1 : -1),
                },
              };
            }),
          })),
        };
      });

      return { previousData };
    },
    onError: (_err, _tweetId, context) => {
      context?.previousData?.forEach(([queryKey, data]) => {
        queryClient.setQueryData(queryKey, data);
      });
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["tweets"] });
    },
  });
}
