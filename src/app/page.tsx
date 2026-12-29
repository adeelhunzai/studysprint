import Link from "next/link";
import { connection } from "next/server";
import { DeckForm } from "@/components/DeckForm";
import { listDecks } from "@/lib/decks";

export default async function HomePage() {
  await connection();
  const decks = await listDecks();

  return (
    <main>
      <h1>StudySprint</h1>
      <DeckForm />
      <h2>Your decks</h2>
      {decks.length === 0 ? (
        <p>No decks yet. Name your first one above.</p>
      ) : (
        <ul>
          {decks.map((deck) => (
            <li key={deck.id}>
              <Link href={`/decks/${deck.id}`}>{deck.name}</Link>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
