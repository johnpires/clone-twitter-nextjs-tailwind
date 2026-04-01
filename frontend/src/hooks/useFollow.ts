import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from "@/lib/api";

export function useFollow(username: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      const res = await api.post(`/api/users/${username}/follow`);
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["user", username] });
      queryClient.invalidateQueries({ queryKey: ["tweets", "feed"] });
    },
  });
}
