import { expect, it, vi, afterEach } from "vitest";
import { caller } from "@gorth-com/primitive/utils/caller";
import { transport } from "@gorth-com/primitive/utils/transport";
import { getAccountProfile } from "@/services/account";
import { installDesktopFetch } from "@/lib/http/transport";
afterEach(() => vi.unstubAllGlobals());
it("preserves status and unread response bodies", async () => {
 const response = await transport({ url: "https://test.invalid", customFetchImpl: async () => new Response("blocked", {status: 403}) });
 expect(response.status).toBe(403);
 expect(await response.text()).toBe("blocked");
});
it("uses main's injected transport and keeps capability off renderer", async () => {
 const transport = vi.fn(async (_input: unknown, init?: RequestInit) => {
  expect(new Headers(init?.headers).get("Authorization")).toBe("Bearer secret");
  return Response.json({profile: {name: "Saved"}});
 });
 installDesktopFetch(transport as typeof fetch);
 expect(await getAccountProfile("http://localhost:5501", "secret")).toEqual({name: "Saved"});
 expect(transport).toHaveBeenCalledOnce();
});
it("maps an expired profile session to null", async () => {
 installDesktopFetch((async () => new Response(null, {status: 401})) as typeof fetch);
 expect(await getAccountProfile("http://localhost:5501", "secret")).toBeNull();
});
it("retains redirect rejection in the transport options", async () => {
 const transport = vi.fn(async (_url: unknown, options?: RequestInit) => {
  expect(options?.redirect).toBe("error");
  return Response.json({ok: true});
 });
 expect(await caller({url:"https://test.invalid", redirect:"error", customFetchImpl: transport as typeof fetch})).toEqual({ok:true});
});
