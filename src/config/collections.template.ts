export const collectionSchemas = [
  {
    name: "customers@1",
    collection: "customers",
    version: 1,
    schema: {
      type: "object",
      required: ["name", "email", "phone"],
      properties: {
        name: { type: "string", minLength: 2 },
        email: { type: "string" },
        phone: { type: "string" },
        notes: { type: "string" },
      },
      additionalProperties: false,
    },
  },
  {
    name: "products@1",
    collection: "products",
    version: 1,
    schema: {
      type: "object",
      required: ["name", "price", "stock"],
      properties: {
        name: { type: "string", minLength: 2 },
        price: { type: "number", minimum: 0 },
        stock: { type: "number", minimum: 0 },
        category: { type: "string" },
      },
      additionalProperties: false,
    },
  },
  {
    name: "orders@1",
    collection: "orders",
    version: 1,
    schema: {
      type: "object",
      required: ["customerId", "customerName", "items", "status", "total"],
      properties: {
        customerId: { type: "string" },
        customerName: { type: "string" },
        items: {
          type: "array",
          items: {
            type: "object",
            required: ["productId", "productName", "quantity", "unitPrice"],
            properties: {
              productId: { type: "string" },
              productName: { type: "string" },
              quantity: { type: "number", minimum: 1 },
              unitPrice: { type: "number", minimum: 0 },
            },
            additionalProperties: false,
          },
        },
        status: {
          type: "string",
          enum: ["OPEN", "PAID", "CANCELLED"],
        },
        total: { type: "number", minimum: 0 },
      },
      additionalProperties: false,
    },
  },
] as const;