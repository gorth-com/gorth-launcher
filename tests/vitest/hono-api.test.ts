import { expect, it, vi } from "vitest";
import { fetch } from "@/lib/server/entry";
import type { DesktopRequestContext } from "@/modules/utils/interface";
const profile = {name:"Saved"};
const desktop = {
 origin:"http://localhost:5501", capability:"private", development:true,
 getIdentityId: () => "subject", getUserProfile:vi.fn(() => profile),
 receiveAuthCallback:vi.fn(() => true),
} as unknown as DesktopRequestContext;
function request(path: string, init: RequestInit = {}) {
 return fetch(new Request("http://localhost:5501"+path, {
  ...init, headers:{host:"localhost:5501", ...init.headers},
 }),desktop);
}
it("keeps health public and no-store and supports HEAD", async () => {
 const response = await request("/health");
 expect(await response.json()).toEqual({status:"ok"});
 expect(response.headers.get("cache-control")).toBe("no-store");
 expect(await (await request("/health",{method:"HEAD"})).text()).toBe("");
});
it("protects cached profiles with capability and request origin", async () => {
 expect((await request("/user/profile")).status).toBe(403);
 expect((await request("/user/profile",{headers:{Authorization:"Basic private"}})).status).toBe(403);
 expect((await request("/user/profile",{headers:{Authorization:"Bearer invalid"}})).status).toBe(403);
 expect((await request("/user/profile",{headers:{"Authorization": "Bearer private",origin:"https://evil.invalid"}})).status).toBe(403);
 expect(await (await request("/user/profile",{headers:{"Authorization": "Bearer private"}})).json()).toEqual({profile});
});
it("preserves public auth callback and rejects a wrong host", async () => {
 expect((await request("/auth/callback?code=fixture")).status).toBe(200);
 expect((await request("/health",{headers:{host:"evil.invalid"}})).status).toBe(400);
 expect((await request("/assets/missing.js")).status).toBe(404);
});
