import type { Context } from "hono";
import type { DesktopBinding } from "@/lib/server/context";
import { desktopContext } from "@/lib/server/context";

export function actGetUserProfile(event: Context<DesktopBinding>) {
  const desktop = desktopContext(event);
  const identityId = desktop.getIdentityId();
  if (!identityId)
    return Response.json({ error: "unauthenticated" }, { status: 401 });
  const profile = desktop.getUserProfile(identityId);
  return profile
    ? Response.json({ profile })
    : Response.json({ error: "profile_not_found" }, { status: 404 });
}
