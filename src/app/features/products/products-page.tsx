import { useState } from "react";
import { EmptyState } from "@/app/components/feedback/empty-state";
import { LoadingState } from "@/app/components/feedback/loading-state";
import { PageHeader } from "@/app/components/layout/page-header";
import { SectionCard } from "@/app/components/layout/section-card";
import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";
import { Table } from "@/app/components/ui/table";
import { useProducts } from "./use-products";

export function ProductsPage() {
  const { items, loading, error, create, remove } = useProducts();

  const [name, setName] = useState("");
  const [price, setPrice] = useState("0");
  const [stock, setStock] = useState("0");
  const [category, setCategory] = useState("");

  async function handleCreate() {
    if (!name.trim()) return;

    await create({
      name: name.trim(),
      price: Number(price),
      stock: Number(stock),
      category: category.trim(),
    });

    setName("");
    setPrice("0");
    setStock("0");
    setCategory("");
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Products"
        description="Exemplo de CRUD usando a collection products."
      />

      <SectionCard
        title="Novo product"
        description="Cria um novo produto no storage."
      >
        <div className="grid gap-3 md:grid-cols-4">
          <Input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Nome"
          />
          <Input
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="Preço"
            type="number"
          />
          <Input
            value={stock}
            onChange={(e) => setStock(e.target.value)}
            placeholder="Estoque"
            type="number"
          />
          <Input
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            placeholder="Categoria"
          />
        </div>

        <div className="mt-4">
          <Button onClick={() => void handleCreate()}>Salvar product</Button>
        </div>
      </SectionCard>

      <SectionCard
        title="Lista de products"
        description="Leitura da collection products pelo SDK."
      >
        {loading ? <LoadingState /> : null}
        {error ? (
          <EmptyState title="Erro ao carregar products" description={error} />
        ) : null}

        {!loading && !error && items.length === 0 ? (
          <EmptyState
            title="Nenhum product encontrado"
            description="Crie o primeiro product acima."
          />
        ) : null}

        {!loading && !error && items.length > 0 ? (
          <Table>
            <table className="min-w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500">
                  <th className="px-3 py-2">Nome</th>
                  <th className="px-3 py-2">Preço</th>
                  <th className="px-3 py-2">Estoque</th>
                  <th className="px-3 py-2">Categoria</th>
                  <th className="px-3 py-2">Ações</th>
                </tr>
              </thead>

              <tbody>
                {items.map((item) => (
                  <tr key={item.id} className="border-b border-slate-100">
                    <td className="px-3 py-3 font-medium text-slate-900">
                      {item.data.name}
                    </td>
                    <td className="px-3 py-3 text-slate-600">
                      R$ {item.data.price.toFixed(2)}
                    </td>
                    <td className="px-3 py-3 text-slate-600">
                      {item.data.stock}
                    </td>
                    <td className="px-3 py-3 text-slate-600">
                      {item.data.category || "-"}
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