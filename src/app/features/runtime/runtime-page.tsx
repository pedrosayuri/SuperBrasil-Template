import { LoadingState } from "@/app/components/feedback/loading-state";
import { PageHeader } from "@/app/components/layout/page-header";
import { SectionCard } from "@/app/components/layout/section-card";
import { useRuntime } from "./use-runtime";

export function RuntimePage() {
  const { runtime, loading, error } = useRuntime();

  return (
    <div className="space-y-6">
      <PageHeader
        title="Runtime"
        description="Inspeção do runtime context atual."
      />

      <SectionCard
        title="Runtime JSON"
        description="O mesmo app pode rodar em mock ou no bridge real."
      >
        {loading ? <LoadingState label="Carregando runtime..." /> : null}
        {error ? <div className="text-sm text-red-600">{error}</div> : null}

        {!loading && !error ? (
          <pre className="overflow-x-auto rounded-2xl bg-slate-950 p-4 text-xs text-slate-100">
            {JSON.stringify(runtime, null, 2)}
          </pre>
        ) : null}
      </SectionCard>
    </div>
  );
}