# 01: Create and list decks

**What to build:** A student opens the app, names a deck, saves it, and sees it in the deck list. The deck is stored in Supabase, so it survives a reload. This ticket also sets up the app skeleton, the test runner and the database tables.

**Blocked by:** None (can start immediately).

**Status:** done

**PRD:** AC1 to AC4, Data Model

- [x] Saving "Biology" shows it in the list, and it is still there after a reload
- [x] An empty or spaces-only name shows "Deck name is required" and saves nothing
- [x] An 81-character name shows "Deck name must be 80 characters or fewer"; 80 is accepted
- [x] With no decks, the page invites the student to create one
- [x] The SQL for both tables is in the repo, with row level security on
- [x] Deck name validation is covered by tests
