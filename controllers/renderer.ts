import { readFile, realpath, stat } from "node:fs/promises";
import path from "node:path";
import { getMimeType } from "hono/utils/mime";
import type { Context } from "hono";
import { desktopContext, type DesktopBinding } from "@/lib/server/context";
export async function actGetRendererAsset(context: Context<DesktopBinding>) {
 const { development, rendererDirectory } = desktopContext(context);
 if (development || !rendererDirectory) return context.text("Not Found", 404);
 const root = await realpath(rendererDirectory);
 let pathname: string;
 try { pathname = decodeURIComponent(new URL(context.req.url).pathname); }
 catch { return context.text("Bad path", 400); }
 const filename = await realpath(path.resolve(root, "." + pathname)).catch(() => null);
 if (!filename || !filename.startsWith(root + path.sep)) return context.text("Not Found", 404);
 const info = await stat(filename);
 if (!info.isFile()) return context.text("Not Found", 404);
 return new Response(context.req.method === "HEAD" ? null : await readFile(filename), {
  headers: { "Content-Type": getMimeType(filename) ?? "application/octet-stream", "Content-Length": String(info.size) },
 });
}
