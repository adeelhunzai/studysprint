# 03: Add cards with validation

**What to build:** A student opens a deck, writes a question and an answer, saves the card and sees it in the deck in box 1. Invalid cards are refused with a message beside the field, and nothing typed is lost.

**Blocked by:** 01 (Create and list decks).

**Status:** done

**PRD:** AC5 to AC10, AC20

- [x] A valid card appears in its deck, in box 1
- [x] An empty front shows "Front is required"; an empty back shows "Back is required"
- [x] 201 characters on either side is refused with a message; 200 is accepted
- [x] Both messages show when both sides are invalid, and the typed text stays in the form
- [x] The rules run on the server
- [x] An unknown deck address shows "Deck not found"
- [x] Card validation is covered by tests
