import { PageHeader } from "@/app/components/layout/page-header";
import { SectionCard } from "@/app/components/layout/section-card";
import { Badge } from "@/app/components/ui/badge";
import { Button } from "@/app/components/ui/button";
import { useRuntime } from "@/app/features/runtime/use-runtime";
import { useSdkContext } from "@/sdk/hooks/use-sdk-provider";
import { useSdk } from "@/sdk/hooks/use-sdk";

export function DevtoolsPage() {
  const { mode, bridgeAvailable } = useSdkContext();
  const sdk = useSdk();
  const { runtime } = useRuntime();

  async function handleSeed() {
    await sdk.storage.seed?.();
    window.location.reload();
  }

  async function handleClear() {
    await sdk.storage.clearAll?.();
    window.location.reload();
  }

  async function handleCopy() {
    const payload = {
      mode,
      bridgeAvailable,
      runtime,
    };

    await navigator.clipboard.writeText(JSON.stringify(payload, null, 2));
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Devtools"
        description="Ferramentas para desenvolvimento local e diagnóstico."
      />

      <SectionCard
        title="Ambiente atual"
        description="Informações úteis para debug do template."
      >
        <div className="flex flex-wrap gap-2">
          <Badge tone={mode === "bridge" ? "success" : "warning"}>
            {mode.toUpperCase()}
          </Badge>

          <Badge tone={bridgeAvailable ? "info" : "default"}>
            Bridge {bridgeAvailable ? "detectado" : "não detectado"}
          </Badge>

          <Badge tone="default">
            Environment: {runtime?.environment ?? "-"}
          </Badge>
        </div>
      </SectionCard>

      <SectionCard
        title="Ferramentas"
        description="Útil principalmente no modo mock."
      >
        <div className="flex flex-wrap gap-3">
          <Button variant="secondary" onClick={() => void handleSeed()}>
            Popular seed
          </Button>

          <Button variant="danger" onClick={() => void handleClear()}>
            Limpar dados locais
          </Button>

          <Button onClick={() => void handleCopy()}>
            Copiar diagnóstico
          </Button>
        </div>
      </SectionCard>

      <SectionCard
        title="Runtime bruto"
        description="Payload útil para debug e suporte."
      >
        <pre className="overflow-x-auto rounded-2xl bg-slate-950 p-4 text-xs text-slate-100">
          {JSON.stringify(runtime, null, 2)}
        </pre>
      </SectionCard>
    </div>
  );
}