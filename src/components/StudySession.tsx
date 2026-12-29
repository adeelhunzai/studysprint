"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useTransition } from "react";
import { gradeCard } from "@/app/actions";
import type { Card } from "@/lib/cards";
import { BoxTray } from "./BoxTray";
import { FlashCard } from "./FlashCard";

type Props = { cards: Card[]; deckId: string };

export function StudySession({ cards, deckId }: Props) {
  // The queue is fixed at the start. Later changes to `cards` are for the next session.
  const [queue, setQueue] = useState(cards);
  const [position, setPosition] = useState(0);
  const [rightCount, setRightCount] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [saveFailed, setSaveFailed] = useState(false);
  const [saving, startSaving] = useTransition();

  // The button just pressed disappears, so move focus to what replaced it.
  const focusTarget = useRef<HTMLDivElement>(null);
  const lastStep = useRef(`${position}-${flipped}`);
  useEffect(() => {
    const step = `${position}-${flipped}`;
    if (step === lastStep.current) return;
    lastStep.current = step;
    focusTarget.current?.focus();
  }, [position, flipped]);

  function answer(card: Card, correct: boolean) {
    if (saving) return;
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
      <div ref={focusTarget} tabIndex={-1} className="flex flex-col gap-6 rounded-2xl">
        <div className="flex flex-col gap-2">
          <h2 className="text-3xl">Session finished</h2>
          <p>
            {rightCount} right, {queue.length - rightCount} missed
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <button type="button" className="button button-solid" onClick={studyAgain}>
            Study again
          </button>
          <Link href={`/decks/${deckId}`} className="button button-outline">
            Back to deck
          </Link>
        </div>
      </div>
    );
  }

  return (
    <section className="flex flex-col gap-5">
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-1">
        <p className="text-muted">
          Card {position + 1} of {queue.length}
        </p>
        <BoxTray box={card.box} />
      </div>
      <FlashCard
        key={card.id}
        ref={focusTarget}
        front={card.front}
        back={card.back}
        flipped={flipped}
      />
      {flipped ? (
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            className="button button-outline min-h-14"
            aria-disabled={saving}
            onClick={() => answer(card, false)}
          >
            Missed it
          </button>
          <button
            type="button"
            className="button button-solid min-h-14"
            aria-disabled={saving}
            onClick={() => answer(card, true)}
          >
            Got it
          </button>
        </div>
      ) : (
        <button
          type="button"
          className="button button-solid min-h-14"
          onClick={() => setFlipped(true)}
        >
          Show answer
        </button>
      )}
      <p role="alert" className="problem">
        {saveFailed && "Your answer wasn't saved. Try again."}
      </p>
    </section>
  );
}
