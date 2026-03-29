import type { Order } from "@/domain/order";
import { useCollection } from "@/sdk/hooks/use-collection";

export function useOrders() {
  return useCollection<Order>("orders");
}