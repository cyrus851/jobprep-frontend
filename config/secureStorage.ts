import * as SecureStore from "expo-secure-store";
import { AuthTokens } from "@/types";
import { STORAGE_KEYS } from "@constants/config";

export async function saveAuthTokens(tokens: AuthTokens): Promise<void> {
  await SecureStore.setItemAsync(STORAGE_KEYS.authTokens, JSON.stringify(tokens));
}

export async function readAuthTokens(): Promise<AuthTokens | null> {
  const raw = await SecureStore.getItemAsync(STORAGE_KEYS.authTokens);
  return raw ? (JSON.parse(raw) as AuthTokens) : null;
}

export async function clearAuthTokens(): Promise<void> {
  await SecureStore.deleteItemAsync(STORAGE_KEYS.authTokens);
}
