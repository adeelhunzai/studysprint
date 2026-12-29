import Link from "next/link";
import { notFound } from "next/navigation";
import { StudySession } from "@/components/StudySession";
import { listCards } from "@/lib/cards";
import { findDeck } from "@/lib/decks";
import { studyOrder } from "@/lib/leitner";

export default async function StudyPage({ params }: PageProps<"/decks/[id]/study">) {
  const { id } = await params;
  const deck = await findDeck(id);
  if (!deck) notFound();
  const cards = studyOrder(await listCards(deck.id));

  return (
    <main className="page">
      <Link href={`/decks/${deck.id}`} className="text-link -mb-6">Back to deck</Link>
      <h1 className="text-2xl">{deck.name}</h1>
      {cards.length === 0 ? (
        <p>This deck has no cards. Add a card first, then come back to study.</p>
      ) : (
        <StudySession cards={cards} deckId={deck.id} />
      )}
    </main>
  );
}
