import type { CollectionRecord, MiniAppMember, MiniAppMemberRole, RuntimeContext, SdkMode } from "./types";

export interface SuperBrasilSdk {
  mode: SdkMode;

  getRuntimeContext(): Promise<RuntimeContext>;

  storage: {
    list<T>(collection: string): Promise<Array<CollectionRecord<T>>>;
    getById<T>(collection: string, id: string): Promise<CollectionRecord<T> | null>;
    create<T>(collection: string, payload: T): Promise<CollectionRecord<T>>;
    update<T>(collection: string, id: string, payload: T): Promise<CollectionRecord<T>>;
    delete(collection: string, id: string): Promise<void>;
    clearAll?(): Promise<void>;
    seed?(): Promise<void>;
  };

  members: {
    list(): Promise<MiniAppMember[]>;
    create(input: { publicCode?: string; userUuid?: string; role: MiniAppMemberRole }): Promise<MiniAppMember>;
    updateRole(membershipId: string, role: MiniAppMemberRole): Promise<void>;
    deactivate(membershipId: string): Promise<void>;
  };
}