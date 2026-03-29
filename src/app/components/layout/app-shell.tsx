import { Outlet } from "react-router-dom";
import { AppSidebar } from "./app-sidebar";
import { SdkModeToggle } from "@/app/features/devtools/sdk-mode-toggle";
import { useSdkContext } from "@/sdk/hooks/use-sdk-provider";
import { Badge } from "@/app/components/ui/badge";

export function AppShell() {
  const { mode, bridgeAvailable } = useSdkContext();

  return (
    <div className="min-h-screen lg:flex">
      <AppSidebar />

      <main className="flex-1">
        <div className="border-b border-slate-200 bg-white px-4 py-4 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone={mode === "bridge" ? "success" : "warning"}>
                {mode === "bridge" ? "SDK ON" : "SDK OFF"}
              </Badge>
              <Badge tone={bridgeAvailable ? "info" : "default"}>
                Bridge {bridgeAvailable ? "detectado" : "indisponível"}
              </Badge>
            </div>
            <SdkModeToggle />
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
          <Outlet />
        </div>
      </main>
    </div>
  );
}