import { createContext, useContext, type ReactNode } from "react";
import { getSdk, type VantorSdk } from "./sdk";

const SdkContext = createContext<VantorSdk | null>(null);

/**
 * Wraps the app so pages can read the backend SDK seam through one hook.
 * 包裹应用，让页面通过单一 hook 访问后端 SDK 接缝。
 */
export function SdkProvider({ children }: { children: ReactNode }) {
  const sdk = getSdk();
  return <SdkContext.Provider value={sdk}>{children}</SdkContext.Provider>;
}

export function useSdk(): VantorSdk {
  const sdk = useContext(SdkContext);
  return sdk ?? getSdk();
}
