import { describe, expect, it } from "vitest";
import { nextBox, studyOrder } from "./leitner";

describe("nextBox", () => {
  it.each([
    [1, 2],
    [2, 3],
    [3, 4],
    [4, 5],
  ])("moves a card in box %i answered correctly to box %i", (from, to) => {
    expect(nextBox(from, true)).toBe(to);
  });

  it("keeps a card in box 5 answered correctly in box 5", () => {
    expect(nextBox(5, true)).toBe(5);
  });

  it.each([1, 2, 3, 4, 5])("sends a card in box %i answered wrong to box 1", (from) => {
    expect(nextBox(from, false)).toBe(1);
  });
});

describe("studyOrder", () => {
  const card = (id: string, box: number, day: string) => ({
    id,
    box,
    created_at: `2026-01-${day}T09:00:00+00:00`,
  });

  it("puts the box 1 card first, given cards in boxes 3, 1 and 2", () => {
    const cards = [card("c", 3, "01"), card("a", 1, "02"), card("b", 2, "03")];
    expect(studyOrder(cards).map((c) => c.box)).toEqual([1, 2, 3]);
  });

  it("puts the card added earliest first within a box", () => {
    const cards = [card("newer", 1, "05"), card("older", 1, "02")];
    expect(studyOrder(cards).map((c) => c.id)).toEqual(["older", "newer"]);
  });

  it("orders cards added within the same second", () => {
    const older = { id: "older", box: 1, created_at: "2026-01-01T09:00:00+00:00" };
    const newer = { id: "newer", box: 1, created_at: "2026-01-01T09:00:00.5+00:00" };
    expect(studyOrder([newer, older]).map((c) => c.id)).toEqual(["older", "newer"]);
  });

  it("includes box 5 cards, and leaves the list it was given alone", () => {
    const cards = [card("known", 5, "01"), card("new", 1, "02")];
    expect(studyOrder(cards)).toHaveLength(2);
    expect(cards.map((c) => c.id)).toEqual(["known", "new"]);
  });
});
