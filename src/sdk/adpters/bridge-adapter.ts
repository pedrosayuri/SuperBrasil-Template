import type { SuperBrasilSdk } from "@/sdk/core/contracts";
import type { CollectionRecord, MiniAppMember, MiniAppMemberRole, RuntimeContext } from "@/sdk/core/types";
import { bridgeCall } from "@/sdk/utils/bridge";

export function createBridgeAdapter(): SuperBrasilSdk {
  return {
    mode: "bridge",

    async getRuntimeContext() {
      return bridgeCall<RuntimeContext>(
        () => window.SuperBrasil?.getRuntimeContext?.(),
        "Falha ao obter runtime context no bridge."
      );
    },

    storage: {
      async list<T>(collection: string) {
        return bridgeCall<Array<CollectionRecord<T>>>(
          () => window.SuperBrasil?.storage?.list?.(collection),
          `Falha ao listar registros da collection ${collection}.`
        );
      },

      async getById<T>(collection: string, id: string) {
        return bridgeCall<CollectionRecord<T> | null>(
          () => window.SuperBrasil?.storage?.getById?.(collection, id),
          `Falha ao buscar registro ${id} da collection ${collection}.`
        );
      },

      async create<T>(collection: string, payload: T) {
        return bridgeCall<CollectionRecord<T>>(
          () => window.SuperBrasil?.storage?.create?.(collection, payload),
          `Falha ao criar registro na collection ${collection}.`
        );
      },

      async update<T>(collection: string, id: string, payload: T) {
        return bridgeCall<CollectionRecord<T>>(
          () => window.SuperBrasil?.storage?.update?.(collection, id, payload),
          `Falha ao atualizar registro ${id} da collection ${collection}.`
        );
      },

      async delete(collection: string, id: string) {
        await bridgeCall<void>(
          () => window.SuperBrasil?.storage?.delete?.(collection, id),
          `Falha ao remover registro ${id} da collection ${collection}.`
        );
      },
    },

    members: {
      async list() {
        return bridgeCall<MiniAppMember[]>(
          () => window.SuperBrasil?.members?.list?.(),
          "Falha ao listar membros."
        );
      },

      async create(input: { publicCode?: string; userUuid?: string; role: MiniAppMemberRole }) {
        return bridgeCall<MiniAppMember>(
          () => window.SuperBrasil?.members?.create?.(input),
          "Falha ao criar membro."
        );
      },

      async updateRole(membershipId: string, role: MiniAppMemberRole) {
        await bridgeCall<void>(
          () => window.SuperBrasil?.members?.updateRole?.(membershipId, role),
          "Falha ao alterar papel do membro."
        );
      },

      async deactivate(membershipId: string) {
        await bridgeCall<void>(
          () => window.SuperBrasil?.members?.deactivate?.(membershipId),
          "Falha ao desativar membro."
        );
      },
    },
  };
}