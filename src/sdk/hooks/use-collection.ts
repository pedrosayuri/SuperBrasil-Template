import { useCallback, useEffect, useState } from "react";
import type { CollectionRecord } from "@/sdk/core/types";
import { useSdk } from "./use-sdk";

export function useCollection<T>(collection: string) {
  const sdk = useSdk();
  const [items, setItems] = useState<Array<CollectionRecord<T>>>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const reload = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await sdk.storage.list<T>(collection);
      setItems(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erro ao carregar collection.");
    } finally {
      setLoading(false);
    }
  }, [collection, sdk]);

  useEffect(() => {
    void reload();
  }, [reload]);

  const create = useCallback(
    async (payload: T) => {
      await sdk.storage.create(collection, payload);
      await reload();
    },
    [collection, reload, sdk]
  );

  const update = useCallback(
    async (id: string, payload: T) => {
      await sdk.storage.update(collection, id, payload);
      await reload();
    },
    [collection, reload, sdk]
  );

  const remove = useCallback(
    async (id: string) => {
      await sdk.storage.delete(collection, id);
      await reload();
    },
    [collection, reload, sdk]
  );

  return { items, loading, error, reload, create, update, remove };
}