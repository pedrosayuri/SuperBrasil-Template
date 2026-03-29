import type { MiniAppMember } from "@/sdk/core/types";

export const mockMembersSeed: MiniAppMember[] = [
  {
    id: "mem_owner_1",
    userUuid: "user_owner_1",
    username: "Yuri Local",
    email: "yuri@local.dev",
    publicCode: "YURI01",
    role: "OWNER",
    status: "ACTIVE",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "mem_staff_1",
    userUuid: "user_staff_1",
    username: "Ana Staff",
    email: "ana@local.dev",
    publicCode: "ANA002",
    role: "STAFF",
    status: "ACTIVE",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "mem_client_1",
    userUuid: "user_client_1",
    username: "Carlos Client",
    email: "carlos@local.dev",
    publicCode: "CAR003",
    role: "CLIENT",
    status: "ACTIVE",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];