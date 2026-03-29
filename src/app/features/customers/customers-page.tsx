import { useState } from "react";
import { EmptyState } from "@/app/components/feedback/empty-state";
import { LoadingState } from "@/app/components/feedback/loading-state";
import { PageHeader } from "@/app/components/layout/page-header";
import { SectionCard } from "@/app/components/layout/section-card";
import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";
import { Textarea } from "@/app/components/ui/textarea";
import { Table } from "@/app/components/ui/table";
import { useCustomers } from "./use-customers";

export function CustomersPage() {
  const { items, loading, error, create, remove } = useCustomers();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");

  async function handleCreate() {
    if (!name.trim()) return;

    await create({
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      notes: notes.trim(),
    });

    setName("");
    setEmail("");
    setPhone("");
    setNotes("");
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Customers"
        description="Exemplo de CRUD usando a collection customers."
      />

      <SectionCard
        title="Novo customer"
        description="Cria um novo registro usando o adapter atual do SDK."
      >
        <div className="grid gap-3 md:grid-cols-2">
          <Input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Nome"
          />
          <Input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
          />
          <Input
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Telefone"
          />
          <div />
          <div className="md:col-span-2">
            <Textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Observações"
            />
          </div>
        </div>

        <div className="mt-4">
          <Button onClick={() => void handleCreate()}>Salvar customer</Button>
        </div>
      </SectionCard>

      <SectionCard
        title="Lista de customers"
        description="Dados lidos diretamente da collection customers."
      >
        {loading ? <LoadingState /> : null}
        {error ? (
          <EmptyState title="Erro ao carregar customers" description={error} />
        ) : null}

        {!loading && !error && items.length === 0 ? (
          <EmptyState
            title="Nenhum customer encontrado"
            description="Crie o primeiro customer acima."
          />
        ) : null}

        {!loading && !error && items.length > 0 ? (
          <Table>
            <table className="min-w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500">
                  <th className="px-3 py-2">Nome</th>
                  <th className="px-3 py-2">Email</th>
                  <th className="px-3 py-2">Telefone</th>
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
                      {item.data.email}
                    </td>
                    <td className="px-3 py-3 text-slate-600">
                      {item.data.phone}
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