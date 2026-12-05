import type { MiddlewareHandler } from "hono";
import { bodyLimit } from "hono/body-limit";
import { desktopContext, type DesktopBinding } from "@/lib/server/context";
const limit = bodyLimit({ maxSize: 1024 * 1024 });
export const http: MiddlewareHandler<DesktopBinding> = async (context, next) => {
 context.header("Cache-Control", "no-store");
 context.header("Referrer-Policy", "no-referrer");
 context.header("X-Content-Type-Options", "nosniff");
 const origin = new URL(desktopContext(context).origin);
 if (context.req.header("host") !== origin.host) return context.text("Invalid host.", 400);
 if (!["GET", "HEAD", "OPTIONS"].includes(context.req.method)) {
  const supplied = context.req.header("origin");
  if ((supplied && supplied !== origin.origin) || context.req.header("sec-fetch-site") === "cross-site")
   return context.text("Forbidden", 403);
 }
 return limit(context, next);
};
