import { describe, expect, it } from "vitest";
import { validateDeckName } from "./validation";

describe("validateDeckName", () => {
  it("accepts a name and trims the spaces around it", () => {
    expect(validateDeckName("  Biology ")).toEqual({ ok: true, value: "Biology" });
  });

  it.each(["", "   "])("rejects an empty name (%j)", (name) => {
    expect(validateDeckName(name)).toEqual({ ok: false, error: "Deck name is required" });
  });

  it("accepts 80 characters", () => {
    expect(validateDeckName("a".repeat(80)).ok).toBe(true);
  });

  it("rejects 81 characters", () => {
    expect(validateDeckName("a".repeat(81))).toEqual({
      ok: false,
      error: "Deck name must be 80 characters or fewer",
    });
  });
});
