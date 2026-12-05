"use client";
import { createFetcher } from "@gorth-com/primitive/utils/fetcher";
import { withAuthRetry } from "@/lib/auth/client";
// Renderer keeps Chromium's own fetch/session. Main credentials never enter here.
export const { fetcher, useFetcherQuery, useFetcherMutation } = createFetcher({
 defaults: { credentials: "include" }, withAuthRetry,
});
