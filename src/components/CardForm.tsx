"use client";

import { useActionState } from "react";
import { addCard, type CardFormState } from "@/app/actions";

const emptyForm: CardFormState = { front: "", back: "", errors: {} };

export function CardForm({ deckId }: { deckId: string }) {
  const [state, formAction, pending] = useActionState(addCard.bind(null, deckId), emptyForm);

  return (
    <form action={formAction} noValidate>
      <CardSide name="front" label="Front (question)" text={state.front} error={state.errors.front} />
      <CardSide name="back" label="Back (answer)" text={state.back} error={state.errors.back} />
      <button type="submit" disabled={pending}>
        {pending ? "Saving card…" : "Save card"}
      </button>
      <p role="alert">{state.saveError}</p>
    </form>
  );
}

type CardSideProps = { name: string; label: string; text: string; error?: string };

function CardSide({ name, label, text, error }: CardSideProps) {
  return (
    <div>
      <label htmlFor={name}>{label}</label>
      <textarea
        id={name}
        name={name}
        rows={3}
        defaultValue={text}
        aria-invalid={Boolean(error)}
        aria-describedby={`${name}-error`}
      />
      <p id={`${name}-error`} role="alert">
        {error}
      </p>
    </div>
  );
}
