import { Card, CardContent } from "@/app/components/ui/card";
import { PageHeader } from "@/app/components/layout/page-header";
import { useCustomers } from "@/app/features/customers/use-customers";
import { useProducts } from "@/app/features/products/use-products";
import { useOrders } from "@/app/features/orders/use-orders";
import { useMembers } from "@/app/features/members/use-members";
import { useRuntime } from "@/app/features/runtime/use-runtime";
import { Badge } from "@/app/components/ui/badge";
import { useSdkContext } from "@/sdk/hooks/use-sdk-provider";

function MetricCard({
  title,
  value,
  description,
}: {
  title: string;
  value: number | string;
  description?: string;
}) {
  return (
    <Card>
      <CardContent>
        <div className="text-sm text-slate-500">{title}</div>
        <div className="mt-2 text-3xl font-bold text-slate-900">{value}</div>
        {description ? (
          <p className="mt-2 text-xs text-slate-500">{description}</p>
        ) : null}
      </CardContent>
    </Card>
  );
}

export function DashboardPage() {
  const { items: customers } = useCustomers();
  const { items: products } = useProducts();
  const { items: orders } = useOrders();
  const { items: members } = useMembers();
  const { runtime, loading } = useRuntime();
  const { mode, bridgeAvailable } = useSdkContext();

  return (
    <div className="space-y-6">
      <PageHeader
        title="Dashboard"
        description="MiniApp template oficial do SuperBrasil com suporte a mock e bridge real."
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          title="Customers"
          value={customers.length}
          description="Registros persistidos na collection customers"
        />
        <MetricCard
          title="Products"
          value={products.length}
          description="Registros persistidos na collection products"
        />
        <MetricCard
          title="Orders"
          value={orders.length}
          description="Registros persistidos na collection orders"
        />
        <MetricCard
          title="Members"
          value={members.length}
          description="Membros do miniapp"
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardContent>
            <h2 className="text-lg font-semibold text-slate-900">
              Estado atual do SDK
            </h2>

            <div className="mt-4 flex flex-wrap gap-2">
              <Badge tone={mode === "bridge" ? "success" : "warning"}>
                {mode === "bridge" ? "SDK ON" : "SDK OFF"}
              </Badge>

              <Badge tone={bridgeAvailable ? "info" : "default"}>
                Bridge {bridgeAvailable ? "detectado" : "indisponível"}
              </Badge>
            </div>

            <div className="mt-4 space-y-2 text-sm text-slate-600">
              <div>
                <strong>Modo:</strong>{" "}
                {mode === "bridge" ? "Bridge SuperBrasil" : "Mock local"}
              </div>
              <div>
                <strong>Uso recomendado:</strong>{" "}
                {mode === "bridge"
                  ? "validação real com runtime conectado"
                  : "desenvolvimento local sem Android host"}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent>
            <h2 className="text-lg font-semibold text-slate-900">
              Runtime resumido
            </h2>

            {loading ? (
              <p className="mt-4 text-sm text-slate-500">Carregando runtime...</p>
            ) : (
              <div className="mt-4 space-y-2 text-sm text-slate-600">
                <div>
                  <strong>App:</strong> {runtime?.name ?? "-"}
                </div>
                <div>
                  <strong>Slug:</strong> {runtime?.slug ?? "-"}
                </div>
                <div>
                  <strong>Environment:</strong> {runtime?.environment ?? "-"}
                </div>
                <div>
                  <strong>Version:</strong> {runtime?.versionName ?? runtime?.versionId ?? "-"}
                </div>
                <div>
                  <strong>User:</strong> {runtime?.user?.username ?? runtime?.user?.id ?? "-"}
                </div>
                <div>
                  <strong>Role:</strong> {runtime?.user?.role ?? "-"}
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardContent>
          <h2 className="text-lg font-semibold text-slate-900">
            Capabilities detectadas
          </h2>

          <div className="mt-4 flex flex-wrap gap-2">
            {runtime?.effectiveCapabilities?.length ? (
              runtime.effectiveCapabilities.map((capability) => (
                <Badge key={capability} tone="info">
                  {capability}
                </Badge>
              ))
            ) : (
              <span className="text-sm text-slate-500">
                Nenhuma capability detectada.
              </span>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}