"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import { gradeCard } from "@/app/actions";
import type { Card } from "@/lib/cards";
import { LAST_BOX } from "@/lib/leitner";

type Props = { cards: Card[]; deckId: string };

export function StudySession({ cards, deckId }: Props) {
  // The queue is fixed at the start. Later changes to `cards` are for the next session.
  const [queue, setQueue] = useState(cards);
  const [position, setPosition] = useState(0);
  const [rightCount, setRightCount] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [saveFailed, setSaveFailed] = useState(false);
  const [saving, startSaving] = useTransition();

  function answer(card: Card, correct: boolean) {
    startSaving(async () => {
      const saved = await gradeCard(card.id, card.box, correct).catch(() => false);
      startSaving(() => {
        setSaveFailed(!saved);
        if (!saved) return;
        if (correct) setRightCount((count) => count + 1);
        setPosition((current) => current + 1);
        setFlipped(false);
      });
    });
  }

  function studyAgain() {
    setQueue(cards);
    setPosition(0);
    setRightCount(0);
  }

  const card = queue[position];
  if (!card) {
    return (
      <section>
        <h2>Session finished</h2>
        <p>
          {rightCount} right, {queue.length - rightCount} missed
        </p>
        <button type="button" onClick={studyAgain}>
          Study again
        </button>
        <Link href={`/decks/${deckId}`}>Back to deck</Link>
      </section>
    );
  }

  return (
    <section>
      <p>
        Card {position + 1} of {queue.length}
      </p>
      <p>
        Box {card.box} of {LAST_BOX}
      </p>
      <p>{card.front}</p>
      {flipped ? (
        <>
          <p>{card.back}</p>
          <button type="button" disabled={saving} onClick={() => answer(card, false)}>
            Missed it
          </button>
          <button type="button" disabled={saving} onClick={() => answer(card, true)}>
            Got it
          </button>
        </>
      ) : (
        <button type="button" onClick={() => setFlipped(true)}>
          Show answer
        </button>
      )}
      <p role="alert">{saveFailed && "Your answer wasn't saved. Try again."}</p>
    </section>
  );
}
