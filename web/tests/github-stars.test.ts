import { afterEach, describe, expect, it, vi } from "vitest";
import { FALLBACK_STARS, fetchGithubStars } from "@/lib/github-stars";

const answer = (body: unknown, status = 200) => vi.fn().mockResolvedValue(new Response(JSON.stringify(body), { status }));

afterEach(() => vi.unstubAllGlobals());

describe("GitHub stars", () => {

  it.each([
    ["an error status", answer({ message: "rate limit" }, 403)],
    ["no count", answer({})],
    ["a count that is not a number", answer({ stargazers_count: "812" })],
    ["a negative count", answer({ stargazers_count: -1 })],
    ["a body that is not JSON", vi.fn().mockResolvedValue(new Response("<html>"))],
    ["a network failure", vi.fn().mockRejectedValue(new TypeError("fetch failed"))],
  ])("falls back on %s", async (_, fetch) => {
    vi.stubGlobal("fetch", fetch);
    expect(await fetchGithubStars()).toBe(FALLBACK_STARS);
    expect(FALLBACK_STARS).toBe(576);
  });

  it("falls back when GitHub takes too long", async () => {
    const controller = new AbortController();
    vi.spyOn(AbortSignal, "timeout").mockReturnValue(controller.signal);
    vi.stubGlobal("fetch", vi.fn((_url: string, init: RequestInit) => new Promise((_, reject) => init.signal!.addEventListener("abort", () => reject(init.signal!.reason)))));
    const stars = fetchGithubStars();
    controller.abort(new DOMException("timed out", "TimeoutError"));
    expect(await stars).toBe(FALLBACK_STARS);
  });
});
