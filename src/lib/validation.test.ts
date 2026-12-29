import { describe, expect, it } from "vitest";
import { validateCard, validateDeckName } from "./validation";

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

describe("validateCard", () => {
  it("accepts a card and trims both sides", () => {
    expect(validateCard({ front: " Capital of France? ", back: " Paris\n" })).toEqual({
      ok: true,
      value: { front: "Capital of France?", back: "Paris" },
    });
  });

  it("rejects an empty front", () => {
    expect(validateCard({ front: "", back: "Paris" })).toEqual({
      ok: false,
      errors: { front: "Front is required" },
    });
  });

  it("rejects a back that is only spaces", () => {
    expect(validateCard({ front: "Capital of France?", back: "   " })).toEqual({
      ok: false,
      errors: { back: "Back is required" },
    });
  });

  it("accepts 200 characters on both sides", () => {
    expect(validateCard({ front: "a".repeat(200), back: "b".repeat(200) }).ok).toBe(true);
  });

  it("rejects a 201-character back", () => {
    expect(validateCard({ front: "Capital of France?", back: "b".repeat(201) })).toEqual({
      ok: false,
      errors: { back: "Back must be 200 characters or fewer" },
    });
  });

  it("reports both sides at once", () => {
    expect(validateCard({ front: "a".repeat(201), back: "" })).toEqual({
      ok: false,
      errors: { front: "Front must be 200 characters or fewer", back: "Back is required" },
    });
  });

  it("counts a line break from a browser form as one character", () => {
    const front = `${"a".repeat(100)}\r\n${"a".repeat(99)}`;
    expect(validateCard({ front, back: "b" }).ok).toBe(true);
  });

  it("counts an emoji as one character", () => {
    expect(validateCard({ front: "🧠".repeat(200), back: "b" }).ok).toBe(true);
  });
});
