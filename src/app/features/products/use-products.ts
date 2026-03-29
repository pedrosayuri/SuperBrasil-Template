import type { Product } from "@/domain/product";
import { useCollection } from "@/sdk/hooks/use-collection";

export function useProducts() {
  return useCollection<Product>("products");
}