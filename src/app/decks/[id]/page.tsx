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
    <main>
      <Link href="/">All decks</Link>
      <h1>{deck.name}</h1>
      {cards.length > 0 && <Link href={`/decks/${deck.id}/study`}>Study this deck</Link>}
      <h2>Add a card</h2>
      <CardForm deckId={deck.id} />
      <h2>Cards</h2>
      {cards.length === 0 ? (
        <p>No cards yet. Add your first one above.</p>
      ) : (
        <ul>
          {cards.map((card) => (
            <li key={card.id}>
              <p>{card.front}</p>
              <p>{card.back}</p>
              <p>Box {card.box}</p>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
