import { mockMembersSeed } from "./members.mock";
import { mockStorageSeed } from "./storage.mock";
import { writeLocalStorage } from "@/sdk/utils/local-storage";

export const STORAGE_KEY = "sb:template:db";
export const MEMBERS_KEY = "sb:template:members";

export function seedMockDatabase() {
  writeLocalStorage(STORAGE_KEY, mockStorageSeed);
  writeLocalStorage(MEMBERS_KEY, mockMembersSeed);
}