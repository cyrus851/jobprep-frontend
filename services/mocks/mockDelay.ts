import { APP_CONFIG } from "@constants/config";

export function mockDelay<T>(value: T, ms: number = APP_CONFIG.mockLatencyMs): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}
