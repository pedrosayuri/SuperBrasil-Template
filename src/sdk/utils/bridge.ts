import { SdkBridgeUnavailableError, SdkOperationError } from "@/sdk/core/erros";

declare global {
  interface Window {
    SuperBrasil?: {
      getRuntimeContext?: () => Promise<unknown> | unknown;
      storage?: {
        list?: (collection: string) => Promise<unknown> | unknown;
        getById?: (collection: string, id: string) => Promise<unknown> | unknown;
        create?: (collection: string, payload: unknown) => Promise<unknown> | unknown;
        update?: (collection: string, id: string, payload: unknown) => Promise<unknown> | unknown;
        delete?: (collection: string, id: string) => Promise<unknown> | unknown;
      };
      members?: {
        list?: () => Promise<unknown> | unknown;
        create?: (payload: unknown) => Promise<unknown> | unknown;
        updateRole?: (membershipId: string, role: string) => Promise<unknown> | unknown;
        deactivate?: (membershipId: string) => Promise<unknown> | unknown;
      };
    };
  }
}

export function isBridgeAvailable() {
  return typeof window !== "undefined" && !!window.SuperBrasil;
}

export async function bridgeCall<T>(fn: (() => Promise<unknown> | unknown) | undefined, fallbackMessage: string): Promise<T> {
  if (!fn) {
    throw new SdkBridgeUnavailableError();
  }

  try {
    const result = await fn();
    return result as T;
  } catch (error) {
    const message = error instanceof Error ? error.message : fallbackMessage;
    throw new SdkOperationError(message);
  }
}