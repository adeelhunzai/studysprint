import Link from "next/link";

export default function DeckNotFound() {
  return (
    <main>
      <h1>Deck not found</h1>
      <p>Check the address, or pick a deck from the list.</p>
      <Link href="/">See all decks</Link>
    </main>
  );
}
