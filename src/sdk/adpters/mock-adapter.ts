import type { SuperBrasilSdk } from "@/sdk/core/contracts";
import type { CollectionRecord, MiniAppMember, MiniAppMemberRole } from "@/sdk/core/types";
import { mockRuntimeContext } from "@/sdk/mocks/runtime-context.mock";
import { MEMBERS_KEY, seedMockDatabase, STORAGE_KEY } from "@/sdk/mocks/seed";
import type { MockDatabase } from "@/sdk/mocks/storage.mock";
import { mockMembersSeed } from "@/sdk/mocks/members.mock";
import { mockStorageSeed } from "@/sdk/mocks/storage.mock";
import { readLocalStorage, writeLocalStorage } from "@/sdk/utils/local-storage";
import { generateId } from "@/sdk/utils/normalize";

function ensureSeed() {
  const db = readLocalStorage<MockDatabase | null>(STORAGE_KEY, null);
  const members = readLocalStorage<MiniAppMember[] | null>(MEMBERS_KEY, null);

  if (!db || !members) {
    seedMockDatabase();
  }
}

function readDb(): MockDatabase {
  ensureSeed();
  return readLocalStorage<MockDatabase>(STORAGE_KEY, mockStorageSeed);
}

function writeDb(db: MockDatabase) {
  writeLocalStorage(STORAGE_KEY, db);
}

function readMembers(): MiniAppMember[] {
  ensureSeed();
  return readLocalStorage<MiniAppMember[]>(MEMBERS_KEY, mockMembersSeed);
}

function writeMembers(members: MiniAppMember[]) {
  writeLocalStorage(MEMBERS_KEY, members);
}

export function createMockAdapter(): SuperBrasilSdk {
  return {
    mode: "mock",

    async getRuntimeContext() {
      ensureSeed();
      return mockRuntimeContext;
    },

    storage: {
      async list<T>(collection: string) {
        const db = readDb();
        return (db[collection as keyof MockDatabase] ?? []) as Array<CollectionRecord<T>>;
      },

      async getById<T>(collection: string, id: string) {
        const db = readDb();
        const items = (db[collection as keyof MockDatabase] ?? []) as Array<CollectionRecord<T>>;
        return items.find((item) => item.id === id) ?? null;
      },

      async create<T>(collection: string, payload: T) {
        const db = readDb();
        const items = (db[collection as keyof MockDatabase] ?? []) as Array<CollectionRecord<T>>;
        const now = new Date().toISOString();
        const created: CollectionRecord<T> = {
          id: generateId(collection),
          data: payload,
          createdAt: now,
          updatedAt: now,
        };
        const nextItems = [...items, created];
        writeDb({ ...db, [collection]: nextItems } as MockDatabase);
        return created;
      },

      async update<T>(collection: string, id: string, payload: T) {
        const db = readDb();
        const items = (db[collection as keyof MockDatabase] ?? []) as Array<CollectionRecord<T>>;
        let updatedRecord: CollectionRecord<T> | null = null;

        const nextItems = items.map((item) => {
          if (item.id !== id) return item;
          updatedRecord = {
            ...item,
            data: payload,
            updatedAt: new Date().toISOString(),
          };
          return updatedRecord;
        });

        if (!updatedRecord) {
          throw new Error(`Registro ${id} não encontrado em ${collection}.`);
        }

        writeDb({ ...db, [collection]: nextItems } as MockDatabase);
        return updatedRecord;
      },

      async delete(collection: string, id: string) {
        const db = readDb();
        const items = (db[collection as keyof MockDatabase] ?? []) as Array<CollectionRecord<unknown>>;
        const nextItems = items.filter((item) => item.id !== id);
        writeDb({ ...db, [collection]: nextItems } as MockDatabase);
      },

      async clearAll() {
        writeLocalStorage(STORAGE_KEY, { customers: [], products: [], orders: [] });
        writeLocalStorage(MEMBERS_KEY, []);
      },

      async seed() {
        seedMockDatabase();
      },
    },

     members: {
      async list() {
        return readMembers();
      },

      async create(input: { publicCode?: string; userUuid?: string; role: MiniAppMemberRole }) {
        const members = readMembers();
        const now = new Date().toISOString();
        const created: MiniAppMember = {
          id: generateId("member"),
          userUuid: input.userUuid ?? generateId("user"),
          publicCode: input.publicCode,
          username: input.publicCode ? `Membro ${input.publicCode}` : "Novo membro",
          role: input.role,
          status: "ACTIVE",
          createdAt: now,
          updatedAt: now,
        };
        const next = [...members, created];
        writeMembers(next);
        return created;
      },

      async updateRole(membershipId: string, role: MiniAppMemberRole) {
        const members = readMembers();
        const next = members.map((member) =>
          member.id === membershipId
            ? { ...member, role, updatedAt: new Date().toISOString() } as MiniAppMember
            : member
        );
        writeMembers(next);
      },

      async deactivate(membershipId: string) {
        const members = readMembers();
        const next = members.map((member) =>
          member.id === membershipId
            ? { ...member, status: "INACTIVE", updatedAt: new Date().toISOString() } as MiniAppMember
            : member
        );
        writeMembers(next);
      },
    },
  };
} 