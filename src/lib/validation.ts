export const MAX_DECK_NAME = 80;
export const MAX_CARD_SIDE = 200;

export type DeckNameResult = { ok: true; value: string } | { ok: false; error: string };

export type CardText = { front: string; back: string };
export type CardErrors = Partial<CardText>;
export type CardResult = { ok: true; value: CardText } | { ok: false; errors: CardErrors };

/** Trims, and undoes the \r\n that browsers put in submitted textareas. */
function clean(text: string): string {
  return text.replace(/\r\n/g, "\n").trim();
}

function findProblem(label: string, text: string, max: number): string | undefined {
  if (text === "") return `${label} is required`;
  // Array.from counts an emoji once, the same way char_length does in Postgres.
  if (Array.from(text).length > max) return `${label} must be ${max} characters or fewer`;
}

export function validateDeckName(input: string): DeckNameResult {
  const value = clean(input);
  const error = findProblem("Deck name", value, MAX_DECK_NAME);
  return error ? { ok: false, error } : { ok: true, value };
}

export function validateCard(input: CardText): CardResult {
  const value = { front: clean(input.front), back: clean(input.back) };
  const front = findProblem("Front", value.front, MAX_CARD_SIDE);
  const back = findProblem("Back", value.back, MAX_CARD_SIDE);
  if (!front && !back) return { ok: true, value };
  return { ok: false, errors: { ...(front && { front }), ...(back && { back }) } };
}
