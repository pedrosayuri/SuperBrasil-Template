import type { Customer } from "@/domain/customer";
import type { Order } from "@/domain/order";
import type { Product } from "@/domain/product";
import type { CollectionRecord } from "@/sdk/core/types";

export type MockDatabase = {
  customers: Array<CollectionRecord<Customer>>;
  products: Array<CollectionRecord<Product>>;
  orders: Array<CollectionRecord<Order>>;
};

const now = new Date().toISOString();

export const mockStorageSeed: MockDatabase = {
  customers: [
    {
      id: "cus_1",
      createdAt: now,
      updatedAt: now,
      data: {
        name: "Mercadinho Central",
        email: "contato@mercadinhocentral.dev",
        phone: "+55 84 99999-0001",
        notes: "Cliente exemplo para desenvolvimento",
      },
    },
    {
      id: "cus_2",
      createdAt: now,
      updatedAt: now,
      data: {
        name: "Padaria Modelo",
        email: "padaria@modelo.dev",
        phone: "+55 84 99999-0002",
      },
    },
  ],
  products: [
    {
      id: "pro_1",
      createdAt: now,
      updatedAt: now,
      data: {
        name: "Café Premium",
        price: 18.9,
        stock: 15,
        category: "Bebidas",
      },
    },
    {
      id: "pro_2",
      createdAt: now,
      updatedAt: now,
      data: {
        name: "Bolo Caseiro",
        price: 24.5,
        stock: 8,
        category: "Padaria",
      },
    },
  ],
  orders: [
    {
      id: "ord_1",
      createdAt: now,
      updatedAt: now,
      data: {
        customerId: "cus_1",
        customerName: "Mercadinho Central",
        items: [
          {
            productId: "pro_1",
            productName: "Café Premium",
            quantity: 2,
            unitPrice: 18.9,
          },
        ],
        status: "OPEN",
        total: 37.8,
      },
    },
  ],
};