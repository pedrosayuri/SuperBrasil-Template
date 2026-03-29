import { Boxes, Bug, Home, Package, ShoppingCart, Users, Waypoints } from "lucide-react";
import { NavLink } from "react-router-dom";
import { cn } from "@/sdk/utils/normalize";

const items = [
  { to: "/dashboard", label: "Dashboard", icon: Home },
  { to: "/customers", label: "Customers", icon: Users },
  { to: "/products", label: "Products", icon: Package },
  { to: "/orders", label: "Orders", icon: ShoppingCart },
  { to: "/members", label: "Members", icon: Boxes },
  { to: "/runtime", label: "Runtime", icon: Waypoints },
  { to: "/devtools", label: "Devtools", icon: Bug },
];

export function AppSidebar() {
  return (
    <aside className="w-full border-b border-slate-200 bg-white lg:min-h-screen lg:w-72 lg:border-b-0 lg:border-r">
      <div className="p-5">
        <div className="mb-6">
          <div className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">SuperBrasil</div>
          <div className="mt-2 text-xl font-bold text-slate-900">MiniApp Template</div>
          <p className="mt-1 text-sm text-slate-600">Starter oficial com mock + bridge.</p>
        </div>

        <nav className="grid gap-2">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  cn(
                    "flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium transition",
                    isActive ? "bg-slate-900 text-white" : "text-slate-700 hover:bg-slate-100"
                  )
                }
              >
                <Icon className="size-4" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}