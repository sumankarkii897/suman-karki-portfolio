import { trpc } from "@/lib/trpc";

export function useAuth() {
  const utils = trpc.useUtils();
  const me = trpc.auth.me.useQuery(undefined, {
    retry: false,
  });
  const logoutMutation = trpc.auth.logout.useMutation({
    onSuccess: async () => {
      utils.auth.me.setData(undefined, null);
      await utils.auth.me.invalidate();
    },
  });

  return {
    loading: me.isLoading,
    user: me.data ?? null,
    logout: () => logoutMutation.mutate(),
    loggingOut: logoutMutation.isPending,
  };
}
