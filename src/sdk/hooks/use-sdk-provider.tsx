import { createContext, useContext, useMemo, useState, type PropsWithChildren } from "react";
import type { SuperBrasilSdk } from "@/sdk/core/contracts";
import type { SdkMode } from "@/sdk/core/types";
import { createBridgeAdapter } from "../adpters/bridge-adapter";
import { createMockAdapter } from "../adpters/mock-adapter";
import { getInitialSdkMode, saveSdkMode } from "@/sdk/state/sdk-mode-store";
import { isBridgeAvailable } from "@/sdk/utils/bridge";

type SdkContextValue = {
  sdk: SuperBrasilSdk;
  mode: SdkMode;
  setMode: (mode: SdkMode) => void;
  bridgeAvailable: boolean;
};

const SdkContext = createContext<SdkContextValue | null>(null);

export function SdkProvider({ children }: PropsWithChildren) {
  const [mode, setModeState] = useState<SdkMode>(getInitialSdkMode());
  const bridgeAvailable = isBridgeAvailable();

  const sdk = useMemo<SuperBrasilSdk>(() => {
    return mode === "bridge" ? createBridgeAdapter() : createMockAdapter();
  }, [mode]);

  function setMode(nextMode: SdkMode) {
    saveSdkMode(nextMode);
    setModeState(nextMode);
  }

  return (
    <SdkContext.Provider value={{ sdk, mode, setMode, bridgeAvailable }}>
      {children}
    </SdkContext.Provider>
  );
}

export function useSdkContext() {
  const context = useContext(SdkContext);
  if (!context) {
    throw new Error("useSdkContext must be used inside SdkProvider");
  }
  return context;
}