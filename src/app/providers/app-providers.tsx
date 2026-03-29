import type { PropsWithChildren } from "react";
import { BrowserRouter } from "react-router-dom";
import { SdkProvider } from "@/sdk/hooks/use-sdk-provider";

export function AppProviders({ children }: PropsWithChildren) {
  return (
    <BrowserRouter>
      <SdkProvider>{children}</SdkProvider>
    </BrowserRouter>
  );
}