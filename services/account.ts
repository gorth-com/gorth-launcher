import { callResponse } from "@gorth-com/primitive/utils/caller";
import { desktopFetch } from "@/lib/http/transport";
import type { UserProfileCache } from "@/modules/utils/interface";
export async function getAccountProfile(origin: string, capability: string) {
 const response = await callResponse({
  method: "GET", timeout: 20_000, redirect: "error", url: "/user/profile",
  baseURL: origin, customFetchImpl: desktopFetch,
  headers: { "Authorization": `Bearer ${capability}` },
 });
 if (response.status === 401) { await response.body?.cancel(); return null; }
 if (!response.ok) { await response.body?.cancel(); throw new Error("Desktop profile HTTP " + response.status); }
 return (await response.json() as { profile: UserProfileCache }).profile;
}
