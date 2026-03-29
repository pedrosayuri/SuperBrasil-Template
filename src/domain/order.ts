export type OrderItem = {
  productId: string;
  productName: string;
  quantity: number;
  unitPrice: number;
};

export type Order = {
  customerId: string;
  customerName: string;
  items: OrderItem[];
  status: "OPEN" | "PAID" | "CANCELLED";
  total: number;
};