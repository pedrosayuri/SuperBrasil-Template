import { useSdkContext } from "./use-sdk-provider";

export function useSdk() {
  return useSdkContext().sdk;
}