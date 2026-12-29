export const FIRST_BOX = 1;
export const LAST_BOX = 5;

/** A right answer moves a card up one box, up to the last. A wrong answer sends it to the first. */
export function nextBox(box: number, correct: boolean): number {
  return correct ? Math.min(box + 1, LAST_BOX) : FIRST_BOX;
}

export function isBox(value: unknown): value is number {
  return Number.isInteger(value) && Number(value) >= FIRST_BOX && Number(value) <= LAST_BOX;
}

/** Lowest box first, then the card added earliest. Returns a new list. */
export function studyOrder<T extends { box: number; created_at: string }>(cards: T[]): T[] {
  return [...cards].sort((a, b) => {
    if (a.box !== b.box) return a.box - b.box;
    // Plain comparison: localeCompare puts "00.5+00:00" before "00+00:00".
    if (a.created_at === b.created_at) return 0;
    return a.created_at < b.created_at ? -1 : 1;
  });
}
