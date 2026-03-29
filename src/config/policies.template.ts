export const collectionPolicies = [
  {
    name: "customers@1",
    collection: "customers",
    version: 1,
    statements: [
      { role: "OWNER", actions: ["create", "read", "update", "delete"] },
      { role: "STAFF", actions: ["create", "read", "update"] },
      { role: "CLIENT", actions: ["read"] },
    ],
  },
  {
    name: "products@1",
    collection: "products",
    version: 1,
    statements: [
      { role: "OWNER", actions: ["create", "read", "update", "delete"] },
      { role: "STAFF", actions: ["read", "update"] },
      { role: "CLIENT", actions: ["read"] },
    ],
  },
  {
    name: "orders@1",
    collection: "orders",
    version: 1,
    statements: [
      { role: "OWNER", actions: ["create", "read", "update", "delete"] },
      { role: "STAFF", actions: ["create", "read", "update"] },
      { role: "CLIENT", actions: ["read"] },
    ],
  },
] as const;