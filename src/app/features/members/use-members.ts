import { useCallback, useEffect, useState } from "react";
import type { MiniAppMember, MiniAppMemberRole } from "@/sdk/core/types";
import { useSdk } from "@/sdk/hooks/use-sdk";

export function useMembers() {
  const sdk = useSdk();
  const [items, setItems] = useState<MiniAppMember[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const reload = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await sdk.members.list();
      setItems(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erro ao carregar membros.");
    } finally {
      setLoading(false);
    }
  }, [sdk]);

  useEffect(() => {
    void reload();
  }, [reload]);

  const create = useCallback(
    async (input: { publicCode?: string; userUuid?: string; role: MiniAppMemberRole }) => {
      await sdk.members.create(input);
      await reload();
    },
    [reload, sdk]
  );

  const updateRole = useCallback(
    async (membershipId: string, role: MiniAppMemberRole) => {
      await sdk.members.updateRole(membershipId, role);
      await reload();
    },
    [reload, sdk]
  );

  const deactivate = useCallback(
    async (membershipId: string) => {
      await sdk.members.deactivate(membershipId);
      await reload();
    },
    [reload, sdk]
  );

  return { items, loading, error, reload, create, updateRole, deactivate };
}