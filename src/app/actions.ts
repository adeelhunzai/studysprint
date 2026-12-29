"use server";

import { refresh } from "next/cache";
import { insertDeck } from "@/lib/decks";
import { validateDeckName } from "@/lib/validation";

export type DeckFormState = { name: string; error?: string };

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
