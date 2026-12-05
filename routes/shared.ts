import { Hono } from "hono";
import { desktopContext, type DesktopBinding } from "@/lib/server/context";
import { requireDesktop } from "@/middlewares/desktop";
import { actGetUserProfile } from "@/controllers/user-profile";
import { actReceiveAuthCallback } from "@/controllers/auth";
import { actGetRendererAsset } from "@/controllers/renderer";
export const sharedRoutes = new Hono<DesktopBinding>();
sharedRoutes.get("/health", (context) => context.json({ status: "ok" }));
sharedRoutes.get("/auth/callback", actReceiveAuthCallback);
sharedRoutes.get("/user/profile", requireDesktop(), actGetUserProfile);
sharedRoutes.get("/assets/*", actGetRendererAsset);
sharedRoutes.get("/public/*", actGetRendererAsset);
sharedRoutes.get("/", (context) => desktopContext(context).development
 ? context.text("Not Found", 404)
 : context.redirect(new URL("/public/index.html", context.req.url).href, 302));
