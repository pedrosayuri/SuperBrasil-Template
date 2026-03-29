import { Navigate, Route, Routes } from "react-router-dom";
import { AppShell } from "@/app/components/layout/app-shell";
import { DashboardPage } from "@/app/features/dashboard/dashboard-page";
import { CustomersPage } from "@/app/features/customers/customers-page";
import { ProductsPage } from "@/app/features/products/products-page";
import { OrdersPage } from "@/app/features/orders/orders-page";
import { MembersPage } from "@/app/features/members/members-page";
import { RuntimePage } from "@/app/features/runtime/runtime-page";
import { DevtoolsPage } from "@/app/features/devtools/devtools-page";

export function AppRouter() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/customers" element={<CustomersPage />} />
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/orders" element={<OrdersPage />} />
        <Route path="/members" element={<MembersPage />} />
        <Route path="/runtime" element={<RuntimePage />} />
        <Route path="/devtools" element={<DevtoolsPage />} />
      </Route>
    </Routes>
  );
}