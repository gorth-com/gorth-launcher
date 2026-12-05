import { Hono } from "hono";
import { HTTPException } from "hono/http-exception";
import { http } from "@/middlewares/http";
import { sharedRoutes } from "@/routes/shared";
import type { DesktopBinding } from "@/lib/server/context";
import type { DesktopRequestContext } from "@/modules/utils/interface";
export const api = new Hono<DesktopBinding>({ strict: false });
api.use(http);
api.route("/", sharedRoutes);
api.onError((error, context) => error instanceof HTTPException
 ? error.getResponse() : context.text("Desktop service unavailable.", 500));
export async function fetch(request: Request, desktop: DesktopRequestContext) {
 const response = await api.fetch(request, { desktop });
 const headers = new Headers(response.headers);
 headers.set("Cache-Control", "no-store");
 headers.set("Referrer-Policy", "no-referrer");
 headers.set("X-Content-Type-Options", "nosniff");
 return new Response(request.method === "HEAD" ? null : response.body, {
  status: response.status, statusText: response.statusText, headers,
 });
}
