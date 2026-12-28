import { afterEach, describe, expect, it, vi } from "vitest";
import { proxyRoutes } from "@/lib/proxy-routes";
import { demoResponse } from "@/lib/demo-api";

afterEach(() => { vi.unstubAllEnvs(); vi.resetModules(); });
const get = async (route: string) => { const response = demoResponse(route, "GET", new URLSearchParams()); return { status: response.status, body: await response.json() }; };

describe("demonstration", () => {
  it("is off unless the build asks for it", async () => {
    vi.stubEnv("NEXT_PUBLIC_DEMO", "");
    expect((await import("@/lib/demo")).DEMO).toBe(false);
  });
  it("never accepts a change", async () => {
    for (const method of ["POST", "PUT", "PATCH", "DELETE"]) expect(demoResponse("invoices", method, new URLSearchParams()).status).toBe(403);
  });
  it("answers the main screens, on routes the proxy allows", async () => {
    for (const route of ["auth/session", "companies", "companies/c1", "companies/c1/mei-limit", "invoices", "invoices/overview", "invoices/n1", "integrations/providers", "integrations/connections", "auth/members"]) {
      expect((await get(route)).status, route).toBe(200);
      expect(proxyRoutes.some(([pattern, methods]) => pattern.test(route) && methods.includes("GET")), route).toBe(true);
    }
  });
  it("shows no note dated in the future", async () => {
    const { body } = await get("invoices");
    for (const note of body.data) expect(new Date(note.createdAt).getTime()).toBeLessThanOrEqual(Date.now());
  });
});
