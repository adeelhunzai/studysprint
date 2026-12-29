"use server";

import { refresh } from "next/cache";
import { insertCard } from "@/lib/cards";
import { insertDeck } from "@/lib/decks";
import { validateCard, validateDeckName, type CardErrors, type CardText } from "@/lib/validation";

export type DeckFormState = { name: string; error?: string };
export type CardFormState = CardText & { errors: CardErrors; saveError?: string };

function readText(formData: FormData, field: string): string {
  const value = formData.get(field);
  return typeof value === "string" ? value : "";
}

export async function createDeck(
  _previous: DeckFormState,
  formData: FormData,
): Promise<DeckFormState> {
  const name = readText(formData, "name");
  const result = validateDeckName(name);
  if (!result.ok) return { name, error: result.error };

  try {
    await insertDeck(result.value);
  } catch (error) {
    console.error(error);
    return { name, error: "The deck wasn't saved. Try again." };
  }
  refresh();
  return { name: "" };
}

export async function addCard(
  deckId: string,
  _previous: CardFormState,
  formData: FormData,
): Promise<CardFormState> {
  const typed = { front: readText(formData, "front"), back: readText(formData, "back") };
  const result = validateCard(typed);
  if (!result.ok) return { ...typed, errors: result.errors };

  try {
    await insertCard(deckId, result.value);
  } catch (error) {
    console.error(error);
    return { ...typed, errors: {}, saveError: "The card wasn't saved. Try again." };
  }
  refresh();
  return { front: "", back: "", errors: {} };
}
