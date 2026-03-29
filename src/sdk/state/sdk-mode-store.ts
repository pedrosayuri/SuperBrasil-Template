import type { SdkMode } from "@/sdk/core/types";
import { isBridgeAvailable } from "@/sdk/utils/bridge";

const SDK_MODE_KEY = "sb:template:sdk-mode";

export function getInitialSdkMode(): SdkMode {
  if (typeof window === "undefined") return "mock";

  const saved = window.localStorage.getItem(SDK_MODE_KEY);
  if (saved === "mock" || saved === "bridge") {
    return saved;
  }

  return isBridgeAvailable() ? "bridge" : "mock";
}

export function saveSdkMode(mode: SdkMode) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(SDK_MODE_KEY, mode);
}