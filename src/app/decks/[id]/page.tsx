import Link from "next/link";
import { notFound } from "next/navigation";
import { CardForm } from "@/components/CardForm";
import { listCards } from "@/lib/cards";
import { findDeck } from "@/lib/decks";

export default async function DeckPage({ params }: PageProps<"/decks/[id]">) {
  const { id } = await params;
  const deck = await findDeck(id);
  if (!deck) notFound();
  const cards = await listCards(deck.id);

  return (
    <main className="page">
      <Link href="/" className="text-link -mb-6">
        All decks
      </Link>
      <h1>{deck.name}</h1>
      {cards.length > 0 && (
        <Link href={`/decks/${deck.id}/study`} className="button button-solid self-start">
          Study this deck
        </Link>
      )}
      <section className="flex flex-col gap-3">
        <h2>Add a card</h2>
        <CardForm deckId={deck.id} />
      </section>
      <section className="flex flex-col gap-3">
        <h2>Cards</h2>
      {cards.length === 0 ? (
        <p className="text-muted">No cards yet. Add your first one above.</p>
      ) : (
        <ul className="divide-y divide-line border-y border-line">
          {cards.map((card) => (
            <li key={card.id} className="grid grid-cols-[1fr_auto] gap-x-4 py-3 whitespace-pre-line">
              <p className="font-bold wrap-anywhere">{card.front}</p>
              <p className="text-base text-muted">Box {card.box}</p>
              <p className="wrap-anywhere">{card.back}</p>
            </li>
          ))}
        </ul>
      )}
      </section>
    </main>
  );
}
