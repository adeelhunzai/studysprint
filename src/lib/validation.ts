export const MAX_DECK_NAME = 80;

export type DeckNameResult = { ok: true; value: string } | { ok: false; error: string };

/** Counts characters the way Postgres char_length does, so an emoji is not counted twice. */
function countCharacters(text: string): number {
  return Array.from(text).length;
}

export function validateDeckName(input: string): DeckNameResult {
  const value = input.trim();
  if (value === "") return { ok: false, error: "Deck name is required" };
  if (countCharacters(value) > MAX_DECK_NAME) {
    return { ok: false, error: `Deck name must be ${MAX_DECK_NAME} characters or fewer` };
  }
  return { ok: true, value };
}
