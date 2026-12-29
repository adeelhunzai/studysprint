"use client";

import { useActionState } from "react";
import { createDeck, type DeckFormState } from "@/app/actions";

const emptyForm: DeckFormState = { name: "" };

export function DeckForm() {
  const [state, formAction, pending] = useActionState(createDeck, emptyForm);

  return (
    <form action={formAction} noValidate className="flex flex-col gap-2">
      <label htmlFor="deck-name" className="font-bold">Deck name</label>
      <div className="flex flex-col gap-2 sm:flex-row">
      <input
        className="field"
        id="deck-name"
        name="name"
        defaultValue={state.name}
        autoComplete="off"
        aria-invalid={Boolean(state.error)}
        aria-describedby="deck-name-error"
      />
      <button type="submit" disabled={pending} className="button button-solid shrink-0">
        {pending ? "Creating deck…" : "Create deck"}
      </button>
      </div>
      <p id="deck-name-error" role="alert" className="problem">
        {state.error}
      </p>
    </form>
  );
}
