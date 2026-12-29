import "server-only";
import { getSupabase } from "./supabase";
import type { CardText } from "./validation";

export type Card = { id: string; front: string; back: string; box: number; created_at: string };

export async function listCards(deckId: string): Promise<Card[]> {
  const { data, error } = await getSupabase()
    .from("cards")
    .select("id, front, back, box, created_at")
    .eq("deck_id", deckId)
    .order("created_at", { ascending: true });
  if (error) throw new Error(`Could not load cards: ${error.message}`);
  return data;
}

export async function insertCard(deckId: string, card: CardText): Promise<void> {
  const { error } = await getSupabase()
    .from("cards")
    .insert({ deck_id: deckId, front: card.front, back: card.back });
  if (error) throw new Error(`Could not save card: ${error.message}`);
}

/**
 * Moves a card only if it is still in the box the student saw. If the same answer
 * arrives twice, the second one matches nothing, so the card can't move twice.
 */
export async function moveCard(id: string, fromBox: number, toBox: number): Promise<void> {
  const { error } = await getSupabase()
    .from("cards")
    .update({ box: toBox })
    .eq("id", id)
    .eq("box", fromBox);
  if (error) throw new Error(`Could not move card: ${error.message}`);
}
