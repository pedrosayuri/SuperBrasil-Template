import { useMemo, useState } from "react";
import { EmptyState } from "@/app/components/feedback/empty-state";
import { LoadingState } from "@/app/components/feedback/loading-state";
import { PageHeader } from "@/app/components/layout/page-header";
import { SectionCard } from "@/app/components/layout/section-card";
import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";
import { Select } from "@/app/components/ui/select";
import { Table } from "@/app/components/ui/table";
import { useCustomers } from "@/app/features/customers/use-customers";
import { useProducts } from "@/app/features/products/use-products";
import { useOrders } from "./use-orders";

export function OrdersPage() {
  const { items, loading, error, create, remove } = useOrders();
  const { items: customers } = useCustomers();
  const { items: products } = useProducts();

  const [customerId, setCustomerId] = useState("");
  const [productId, setProductId] = useState("");
  const [quantity, setQuantity] = useState("1");
  const [status, setStatus] = useState<"OPEN" | "PAID" | "CANCELLED">("OPEN");

  const selectedCustomer = useMemo(
    () => customers.find((item) => item.id === customerId),
    [customerId, customers]
  );

  const selectedProduct = useMemo(
    () => products.find((item) => item.id === productId),
    [productId, products]
  );

  async function handleCreate() {
    if (!selectedCustomer || !selectedProduct) return;

    const qty = Number(quantity);
    const unitPrice = selectedProduct.data.price;
    const total = qty * unitPrice;

    await create({
      customerId: selectedCustomer.id,
      customerName: selectedCustomer.data.name,
      items: [
        {
          productId: selectedProduct.id,
          productName: selectedProduct.data.name,
          quantity: qty,
          unitPrice,
        },
      ],
      status,
      total,
    });

    setCustomerId("");
    setProductId("");
    setQuantity("1");
    setStatus("OPEN");
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Orders"
        description="Exemplo de CRUD com relacionamento entre customer e product."
      />

      <SectionCard
        title="Novo order"
        description="Monta um pedido simples e calcula o total."
      >
        <div className="grid gap-3 md:grid-cols-4">
          <Select
            value={customerId}
            onChange={(e) => setCustomerId(e.target.value)}
          >
            <option value="">Selecione o customer</option>
            {customers.map((customer) => (
              <option key={customer.id} value={customer.id}>
                {customer.data.name}
              </option>
            ))}
          </Select>

          <Select
            value={productId}
            onChange={(e) => setProductId(e.target.value)}
          >
            <option value="">Selecione o product</option>
            {products.map((product) => (
              <option key={product.id} value={product.id}>
                {product.data.name}
              </option>
            ))}
          </Select>

          <Input
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            type="number"
            min={1}
            placeholder="Quantidade"
          />

          <Select
            value={status}
            onChange={(e) =>
              setStatus(e.target.value as "OPEN" | "PAID" | "CANCELLED")
            }
          >
            <option value="OPEN">OPEN</option>
            <option value="PAID">PAID</option>
            <option value="CANCELLED">CANCELLED</option>
          </Select>
        </div>

        <div className="mt-4">
          <Button onClick={() => void handleCreate()}>Salvar order</Button>
        </div>
      </SectionCard>

      <SectionCard
        title="Lista de orders"
        description="Exemplo completo de leitura da collection orders."
      >
        {loading ? <LoadingState /> : null}
        {error ? (
          <EmptyState title="Erro ao carregar orders" description={error} />
        ) : null}

        {!loading && !error && items.length === 0 ? (
          <EmptyState
            title="Nenhum order encontrado"
            description="Crie o primeiro pedido acima."
          />
        ) : null}

        {!loading && !error && items.length > 0 ? (
          <Table>
            <table className="min-w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500">
                  <th className="px-3 py-2">Customer</th>
                  <th className="px-3 py-2">Itens</th>
                  <th className="px-3 py-2">Status</th>
                  <th className="px-3 py-2">Total</th>
                  <th className="px-3 py-2">Ações</th>
                </tr>
              </thead>

              <tbody>
                {items.map((item) => (
                  <tr key={item.id} className="border-b border-slate-100">
                    <td className="px-3 py-3 font-medium text-slate-900">
                      {item.data.customerName}
                    </td>
                    <td className="px-3 py-3 text-slate-600">
                      {item.data.items.length}
                    </td>
                    <td className="px-3 py-3 text-slate-600">
                      {item.data.status}
                    </td>
                    <td className="px-3 py-3 text-slate-600">
                      R$ {item.data.total.toFixed(2)}
                    </td>
                    <td className="px-3 py-3">
                      <Button
                        variant="danger"
                        onClick={() => void remove(item.id)}
                      >
                        Remover
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Table>
        ) : null}
      </SectionCard>
    </div>
  );
}