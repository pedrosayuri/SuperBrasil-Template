import type { RuntimeContext } from "@/sdk/core/types";

export const mockRuntimeContext: RuntimeContext = {
  appId: "template-local-app",
  slug: "superbrasil-template",
  name: "SuperBrasil MiniApp Template",
  environment: "LOCAL",
  versionId: "dev",
  versionName: "1.0.0",
  entry: "/dist/index.html",
  user: {
    id: "local-user-1",
    role: "OWNER",
    publicCode: "LOCAL01",
    username: "Usuário Local",
    email: "local@superbrasil.dev",
  },
  effectiveCapabilities: ["storage", "members.read", "members.write"],
  roles: ["OWNER", "STAFF", "CLIENT"],
  collections: ["customers", "products", "orders"],
};