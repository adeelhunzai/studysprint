"use client";

import { useActionState } from "react";
import { createDeck, type DeckFormState } from "@/app/actions";

const emptyForm: DeckFormState = { name: "" };

export function DeckForm() {
  const [state, formAction, pending] = useActionState(createDeck, emptyForm);

  return (
    <form action={formAction} noValidate>
      <label htmlFor="deck-name">Deck name</label>
      <input
        id="deck-name"
        name="name"
        defaultValue={state.name}
        autoComplete="off"
        aria-invalid={Boolean(state.error)}
        aria-describedby="deck-name-error"
      />
      <button type="submit" disabled={pending}>
        {pending ? "Creating deck…" : "Create deck"}
      </button>
      <p id="deck-name-error" role="alert">
        {state.error}
      </p>
    </form>
  );
}
