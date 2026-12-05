import { expect, it, vi, afterEach } from "vitest";
vi.mock("@gorth-com/primitive/custom/toast", () => ({ toast: { add: vi.fn() } }));
import { fetcher } from "@/lib/http/client";
import { resetCallerAuthentication } from "@/lib/auth/client";
afterEach(() => { resetCallerAuthentication(); vi.unstubAllGlobals(); });
it("coalesces concurrent expired-session refreshes before retrying native requests", async () => {
 let refreshed = false;
 const refresh = vi.fn(async () => { await Promise.resolve(); refreshed = true; return {ok:true}; });
 vi.stubGlobal("window", {electronAPI: {auth: {command: refresh}}});
 const transport = vi.fn(async () => Response.json(refreshed ? {ok:true} : {error:"expired"}, {status: refreshed ? 200 : 401}));
 const values = await Promise.all(["one","two"].map(id => fetcher({url:"https://test.invalid/"+id, customFetchImpl:transport as typeof fetch})));
 expect(values).toEqual([{ok:true},{ok:true}]);
 expect(refresh).toHaveBeenCalledOnce();
});
it("does not refresh auth endpoints or opted-out requests", async () => {
 const refresh = vi.fn();
 vi.stubGlobal("window", {electronAPI: {auth: {command: refresh}}});
 const customFetchImpl = (async () => Response.json({error:"expired"}, {status:401})) as typeof fetch;
 await expect(fetcher({url:"/auth/session", baseURL:"https://test.invalid", customFetchImpl})).rejects.toMatchObject({status:401});
 await expect(fetcher({url:"https://test.invalid/user", auth:false, customFetchImpl})).rejects.toMatchObject({status:401});
 expect(refresh).not.toHaveBeenCalled();
});
