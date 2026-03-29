import { useState } from "react";
import { EmptyState } from "@/app/components/feedback/empty-state";
import { LoadingState } from "@/app/components/feedback/loading-state";
import { PageHeader } from "@/app/components/layout/page-header";
import { SectionCard } from "@/app/components/layout/section-card";
import { Badge } from "@/app/components/ui/badge";
import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";
import { Select } from "@/app/components/ui/select";
import { Table } from "@/app/components/ui/table";
import type { MiniAppMemberRole } from "@/sdk/core/types";
import { useMembers } from "./use-members";

export function MembersPage() {
  const { items, loading, error, create, updateRole, deactivate } = useMembers();

  const [publicCode, setPublicCode] = useState("");
  const [role, setRole] = useState<MiniAppMemberRole>("STAFF");

  async function handleCreate() {
    await create({ publicCode: publicCode.trim(), role });
    setPublicCode("");
    setRole("STAFF");
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Members"
        description="Exemplo para validar members.read e members.write."
      />

      <SectionCard
        title="Adicionar member"
        description="No mock, cria localmente. No bridge, usa o SDK real."
      >
        <div className="grid gap-3 md:grid-cols-2">
          <Input
            value={publicCode}
            onChange={(e) => setPublicCode(e.target.value)}
            placeholder="Public code"
          />

          <Select
            value={role}
            onChange={(e) => setRole(e.target.value as MiniAppMemberRole)}
          >
            <option value="OWNER">OWNER</option>
            <option value="STAFF">STAFF</option>
            <option value="CLIENT">CLIENT</option>
          </Select>
        </div>

        <div className="mt-4">
          <Button onClick={() => void handleCreate()}>Adicionar member</Button>
        </div>
      </SectionCard>

      <SectionCard
        title="Lista de members"
        description="Permite alterar papel e desativar membros."
      >
        {loading ? <LoadingState /> : null}
        {error ? (
          <EmptyState title="Erro ao carregar members" description={error} />
        ) : null}

        {!loading && !error && items.length === 0 ? (
          <EmptyState
            title="Nenhum member encontrado"
            description="Adicione o primeiro member acima."
          />
        ) : null}

        {!loading && !error && items.length > 0 ? (
          <Table>
            <table className="min-w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500">
                  <th className="px-3 py-2">Nome</th>
                  <th className="px-3 py-2">Public code</th>
                  <th className="px-3 py-2">Role</th>
                  <th className="px-3 py-2">Status</th>
                  <th className="px-3 py-2">Ações</th>
                </tr>
              </thead>

              <tbody>
                {items.map((item) => (
                  <tr key={item.id} className="border-b border-slate-100">
                    <td className="px-3 py-3 font-medium text-slate-900">
                      {item.username ?? item.userUuid}
                    </td>
                    <td className="px-3 py-3 text-slate-600">
                      {item.publicCode ?? "-"}
                    </td>
                    <td className="px-3 py-3">
                      <Select
                        value={item.role}
                        onChange={(e) =>
                          void updateRole(item.id, e.target.value as MiniAppMemberRole)
                        }
                      >
                        <option value="OWNER">OWNER</option>
                        <option value="STAFF">STAFF</option>
                        <option value="CLIENT">CLIENT</option>
                      </Select>
                    </td>
                    <td className="px-3 py-3">
                      <Badge tone={item.status === "ACTIVE" ? "success" : "default"}>
                        {item.status}
                      </Badge>
                    </td>
                    <td className="px-3 py-3">
                      <Button
                        variant="danger"
                        onClick={() => void deactivate(item.id)}
                      >
                        Desativar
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