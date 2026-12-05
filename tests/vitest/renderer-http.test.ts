import { expect, it, vi } from "vitest";
const configuration = vi.hoisted(() => vi.fn(() => ({})));
vi.mock("@gorth-com/primitive/utils/fetcher", () => ({createFetcher:configuration}));
it("keeps the renderer on Chromium fetch and passes app-owned refresh coordination", async () => {
 await import("@/lib/http/client");
 expect(configuration).toHaveBeenCalledWith({
  defaults: {credentials:"include"}, withAuthRetry:expect.any(Function),
 });
 expect(configuration.mock.calls[0]).toHaveLength(1);
});
