import Link from "next/link";
import { connection } from "next/server";
import { DeckForm } from "@/components/DeckForm";
import { listDecks } from "@/lib/decks";

export default async function HomePage() {
  await connection();
  const decks = await listDecks();

  return (
    <main className="page">
      <header className="flex flex-col gap-2">
        <h1>StudySprint</h1>
        <p className="text-muted">Write your own flashcards. The ones you miss come up first.</p>
      </header>
      <DeckForm />
      <section className="flex flex-col gap-3">
        <h2>Your decks</h2>
      {decks.length === 0 ? (
        <p className="text-muted">No decks yet. Name your first one above.</p>
      ) : (
        <ul className="flex flex-col gap-2">
          {decks.map((deck) => (
            <li key={deck.id}>
              <Link
                href={`/decks/${deck.id}`}
                className="block rounded-lg border border-line border-l-4 border-l-accent bg-card px-4 py-3 font-bold wrap-anywhere hover:border-accent"
              >
                {deck.name}
              </Link>
            </li>
          ))}
        </ul>
      )}
      </section>
    </main>
  );
}
