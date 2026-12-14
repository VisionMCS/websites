export declare const brand: string;
export declare const sdkConfig: {
  readonly enabled: boolean;
  readonly endpoint: string | null;
};

export type InquiryPayload = Record<string, unknown>;
export type InquiryResult = {
  ok: boolean;
  status: string;
  mode: string;
  kind: string;
  sent: boolean;
  persisted: boolean;
  message: string;
};

export type VantorSdk = {
  config: typeof sdkConfig;
  submitInquiry(payload: InquiryPayload): Promise<InquiryResult>;
  trackEvent(name: string, payload?: Record<string, unknown>): void;
  trackPageView(path: string): void;
  getEventCount(name: string): number;
  readonly events: Record<string, number>;
};

export declare function getSdk(): VantorSdk;
