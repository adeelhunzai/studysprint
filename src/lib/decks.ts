import "server-only";
import { getSupabase } from "./supabase";

export type Deck = { id: string; name: string };

export async function listDecks(): Promise<Deck[]> {
  const { data, error } = await getSupabase()
    .from("decks")
    .select("id, name")
    .order("created_at", { ascending: false });
  if (error) throw new Error(`Could not load decks: ${error.message}`);
  return data;
}

export async function insertDeck(name: string): Promise<void> {
  const { error } = await getSupabase().from("decks").insert({ name });
  if (error) throw new Error(`Could not save deck: ${error.message}`);
}

const UUID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;

/** Returns null when there is no such deck, including when the id is not a valid one. */
export async function findDeck(id: string): Promise<Deck | null> {
  if (!UUID.test(id)) return null;
  const { data, error } = await getSupabase()
    .from("decks")
    .select("id, name")
    .eq("id", id)
    .maybeSingle();
  if (error) throw new Error(`Could not load deck: ${error.message}`);
  return data;
}
