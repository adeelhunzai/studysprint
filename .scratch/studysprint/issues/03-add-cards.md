# 03: Add cards with validation

**What to build:** A student opens a deck, writes a question and an answer, saves the card and sees it in the deck in box 1. Invalid cards are refused with a message beside the field, and nothing typed is lost.

**Blocked by:** 01 (Create and list decks).

**Status:** ready-for-agent

**PRD:** AC5 to AC10, AC20

- [ ] A valid card appears in its deck, in box 1
- [ ] An empty front shows "Front is required"; an empty back shows "Back is required"
- [ ] 201 characters on either side is refused with a message; 200 is accepted
- [ ] Both messages show when both sides are invalid, and the typed text stays in the form
- [ ] The rules run on the server
- [ ] An unknown deck address shows "Deck not found"
- [ ] Card validation is covered by tests
