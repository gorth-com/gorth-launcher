import type { Context } from "hono";
import type { DesktopBinding } from "@/lib/server/context";
import { desktopContext } from "@/lib/server/context";

export function actReceiveAuthCallback(event: Context<DesktopBinding>) {
  const accepted = desktopContext(event).receiveAuthCallback(event.req.url);
  return new Response(
    accepted
      ? "Đã nhận phản hồi xác thực. Bạn có thể trở lại ứng dụng."
      : "Phản hồi xác thực không hợp lệ hoặc đã hết hạn.",
    {
      status: accepted ? 200 : 400,
      headers: { "Content-Type": "text/plain; charset=UTF-8" },
    },
  );
}
