import { describe, it, expect } from "vitest";
import reducer, { saveForm, clearForm } from "../formSlice";
import type { Tag } from "../schema";

const payload = {
  fullName: "Alice",
  email: "a@b.com",
  issueType: "Bug Report" as const,
  tags: ["UI"] as Tag[],
  steps: [{ description: "Open app" }],
};

describe("formSlice", () => {
  it("saveForm stores payload", () => {
    const state = reducer({ lastSubmission: null }, saveForm(payload));
    expect(state.lastSubmission).toEqual(payload);
  });

  it("clearForm resets to null", () => {
    const state = reducer({ lastSubmission: payload }, clearForm());
    expect(state.lastSubmission).toBeNull();
  });
});
