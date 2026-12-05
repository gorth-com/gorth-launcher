"use client";

import { createAuthRetry } from "@gorth-com/structure/modules/auth/client";

const retry = createAuthRetry({
  refresh: refreshAuthentication,
  getStatus: (error) =>
    error && typeof error === "object" && "status" in error && typeof error.status === "number"
      ? error.status : undefined,
});

export function resetCallerAuthentication() {
  retry.reset();
}

export function withAuthRetry<T>(
  request: () => Promise<T>,
  _getStatus: (error: unknown) => number | undefined,
  enabled = true,
) {
  return retry.withAuthRetry(request, { enabled });
}

export async function refreshAuthentication() {
  try {
    const result = await window.electronAPI.auth.command({
      action: "launcher.refresh",
    });
    return result.ok;
  } catch {
    return false;
  }
}
