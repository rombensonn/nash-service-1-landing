import { describe, expect, it } from "vitest";
import { createContentSecurityPolicy } from "@/lib/security-headers";

describe("content security policy", () => {
  it("allows React development eval helpers only outside production", () => {
    expect(createContentSecurityPolicy({ isDevelopment: true })).toContain("'unsafe-eval'");
    expect(createContentSecurityPolicy({ isDevelopment: false })).not.toContain("'unsafe-eval'");
  });
});
