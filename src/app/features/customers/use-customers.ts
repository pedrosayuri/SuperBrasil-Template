import type { Customer } from "@/domain/customer";
import { useCollection } from "@/sdk/hooks/use-collection";

export function useCustomers() {
  return useCollection<Customer>("customers");
}