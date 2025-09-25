import { describe, it, expect } from "vitest";
import { supportRequestSchema } from "../schema";

const base = {
  fullName: "Alice",
  email: "a@b.com",
  issueType: "Bug Report",
  tags: ["UI"] as const,
  steps: [{ description: "Open app" }],
};

describe("supportRequestSchema", () => {
  it("passes with valid payload", () => {
    const parsed = supportRequestSchema.parse(base);
    expect(parsed).toEqual(base);
  });

  it("requires fullName and email", () => {
    const r1 = supportRequestSchema.safeParse({ ...base, fullName: "" });
    const r2 = supportRequestSchema.safeParse({ ...base, email: "" });
    expect(r1.success).toBe(false);
    expect(r2.success).toBe(false);
  });

  it.each(["", "not-an-email", "a@", "@b.com", "a@b", "a@@b.com", "a b@c.com"])(
    "rejects invalid format: %s",
    (e) => {
      const r = supportRequestSchema.safeParse({ ...base, email: e });
      expect(r.success).toBe(false);
    }
  );

  it("requires at least one step", () => {
    const r = supportRequestSchema.safeParse({ ...base, steps: [] });
    expect(r.success).toBe(false);
  });
});
