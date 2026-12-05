import { timingSafeEqual } from "node:crypto";
import type { MiddlewareHandler } from "hono";
import type { DesktopBinding } from "@/lib/server/context";
import { desktopContext } from "@/lib/server/context";

export function requireDesktop(): MiddlewareHandler<DesktopBinding> {
  return async (event, next) => {
    const { capability, origin } = desktopContext(event);
    const authorization = event.req.raw.headers.get("authorization");
    const token = /^Bearer ([^\s,]+)$/i.exec(authorization ?? "")?.[1];
    const supplied = Buffer.from(token ?? "");
    const expected = Buffer.from(capability);
    const requestOrigin = event.req.raw.headers.get("origin");
    if (
      !expected.length ||
      supplied.length !== expected.length ||
      !timingSafeEqual(supplied, expected) ||
      (requestOrigin && requestOrigin !== new URL(origin).origin) ||
      event.req.raw.headers.get("sec-fetch-site") === "cross-site"
    )
      return Response.json({ error: "forbidden" }, { status: 403 });
    await next();
  };
}
