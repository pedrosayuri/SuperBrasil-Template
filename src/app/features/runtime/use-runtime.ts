import { useEffect, useState } from "react";
import type { RuntimeContext } from "@/sdk/core/types";
import { useSdk } from "@/sdk/hooks/use-sdk";

export function useRuntime() {
  const sdk = useSdk();
  const [runtime, setRuntime] = useState<RuntimeContext | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    async function load() {
      setLoading(true);
      setError(null);
      try {
        const response = await sdk.getRuntimeContext();
        if (active) setRuntime(response);
      } catch (err) {
        if (active) setError(err instanceof Error ? err.message : "Erro ao carregar runtime.");
      } finally {
        if (active) setLoading(false);
      }
    }

    void load();

    return () => {
      active = false;
    };
  }, [sdk]);

  return { runtime, loading, error };
}