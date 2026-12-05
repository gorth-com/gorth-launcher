import type { Context } from "hono";
import type { DesktopRequestContext } from "@/modules/utils/interface";
export interface DesktopBinding { Bindings: { desktop: DesktopRequestContext } }
export function desktopContext(context: Context<DesktopBinding>) { return context.env.desktop; }
