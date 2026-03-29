export const miniAppManifest = {
  manifestVersion: 1,
  app: {
    slug: "superbrasil-template",
    name: "SuperBrasil MiniApp Template",
    version: "1.0.0",
    description: "Template oficial para desenvolvimento de MiniApps SuperBrasil.",
    entry: "/dist/index.html",
    icon: "/favicon.svg",
    developer: {
      name: "SuperBrasil",
      email: "dev@superbrasil.dev",
    },
  },
  platform: {
    minSdkVersion: "1.0.0",
    targetSdkVersion: "1.0.0",
  },
  roles: ["OWNER", "STAFF", "CLIENT"],
  capabilities: ["storage", "members.read", "members.write"],
  permissions: ["storage", "members"],
  collections: {
    customers: { schemaRef: "customers@1", policyRef: "customers@1" },
    products: { schemaRef: "products@1", policyRef: "products@1" },
    orders: { schemaRef: "orders@1", policyRef: "orders@1" },
  },
  navigation: {
    type: "single",
    initialRoute: "/",
  },
} as const;