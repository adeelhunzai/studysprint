# PRD: StudySprint

Status: ready-for-agent

## Problem Statement

Students revising for a test tend to reread everything equally, so they spend as long on what they already know as on what they keep forgetting. StudySprint is for a student who wants a quick way to write their own question-and-answer cards and have the weakest ones put in front of them first, on a laptop or a phone, without setting up an account.

## Solution

A small web app. The student creates a deck, adds cards (question on the front, answer on the back) and studies the deck. Each card sits in one of five Leitner boxes. A right answer moves it up a box, a wrong answer sends it back to box 1, and each study session starts with the lowest boxes.

## User Stories

1. As a student, I want to create a named deck, so that I can keep one subject together.
2. As a student, I want to see all decks, so that I can pick one to work on.
3. As a student, I want to open a deck and see its cards, so that I know what it covers.
4. As a student, I want to add a card with a front and a back, so that I can test myself on it.
5. As a student, I want a clear message when a deck or card is invalid, so that I can fix it.
6. As a student, I want my typing kept when saving fails, so that I don't have to write it again.
7. As a student, I want to see the question before the answer, so that I have to recall it.
8. As a student, I want to flip a card, so that I can check my answer.
9. As a student, I want to mark a card "Got it" or "Missed it", so that the app knows how well I know it.
10. As a student, I want my weakest cards first, so that a short session is well spent.
11. As a student, I want to see which box a card is in, so that I can see my progress on it.
12. As a student, I want a finish screen, so that I know the session is over.
13. As a student, I want my decks and boxes saved, so that I can continue another day.
14. As a student, I want to study on my phone, so that I can revise anywhere.

## Acceptance Criteria

Text is trimmed before it is checked, so spaces alone count as empty.

### Decks

- AC1. Saving a deck named "Biology" shows "Biology" in the deck list, and it is still there after a reload.
- AC2. Saving a deck with an empty name shows "Deck name is required" and saves nothing.
- AC3. Saving a deck name of 81 characters shows "Deck name must be 80 characters or fewer"; 80 characters is accepted.
- AC4. With no decks, the home page invites the student to create the first one.

### Cards

- AC5. Saving a card with a front and a back shows it in the deck, in box 1.
- AC6. Saving a card with an empty front shows "Front is required" and saves nothing.
- AC7. Saving a card with an empty back shows "Back is required" and saves nothing.
- AC8. A 201-character front shows "Front must be 200 characters or fewer", and the same rule applies to the back; 200 characters is accepted.
- AC9. If both sides are invalid, both messages show at once, and what was typed stays in the form.
- AC10. These rules are enforced on the server, not only in the browser.

### Study

- AC11. A session shows each card in the deck exactly once, in the order set by the Leitner rules.
- AC12. A card first shows its front only. "Got it" and "Missed it" appear after the card is flipped.
- AC13. "Got it" on a box 2 card saves it to box 3; on a box 5 card it stays in box 5.
- AC14. "Missed it" on a box 4 card saves it to box 1, and the card does not return until the next session.
- AC15. The card shows its current box, for example "Box 2 of 5".
- AC16. After the last card, a finish screen shows how many were right and how many were missed.
- AC17. If a result can't be saved, a message says so and the same card stays on screen to retry.
- AC18. A deck with no cards can't be studied, and says to add a card first.

### Whole app

- AC19. Every screen works at 375 px wide with no sideways scrolling, and by keyboard alone.
- AC20. An unknown deck address shows a "Deck not found" page.

## Leitner Rules

1. There are five boxes, numbered 1 to 5. A new card starts in box 1.
2. A right answer moves the card up exactly one box. Box 5 is the top, so a right answer there leaves it in box 5.
3. A wrong answer moves the card to box 1 from any box.
4. A session is ordered by box, lowest first. Within a box, the card added earliest comes first.
5. The order is fixed when the session starts. Each card appears once, and a missed card waits for the next session.
6. All cards are included in every session, whatever their box. There are no due dates.

| Current box | Got it | Missed it |
| --- | --- | --- |
| 1 | 2 | 1 |
| 2 | 3 | 1 |
| 3 | 4 | 1 |
| 4 | 5 | 1 |
| 5 | 5 | 1 |

## Data Model

**decks**

| Column | Type | Rules |
| --- | --- | --- |
| id | uuid | primary key, generated |
| name | text | required, 1 to 80 characters |
| created_at | timestamptz | defaults to now |

**cards**

| Column | Type | Rules |
| --- | --- | --- |
| id | uuid | primary key, generated |
| deck_id | uuid | required, references decks, deleted with its deck |
| front | text | required, 1 to 200 characters |
| back | text | required, 1 to 200 characters |
| box | int | required, 1 to 5, defaults to 1 |
| created_at | timestamptz | defaults to now |

Row level security is on for both tables with no policies, so the browser has no access. Only the server, using the secret key, reads and writes.

## Implementation Decisions

- Next.js App Router on Vercel, with Supabase Postgres. Pages read data on the server; changes go through server actions.
- The Leitner rules are pure functions: one says which box a card moves to, one puts cards in study order.
- Validation is pure functions for a deck name and for a card, returning either clean values or a message per field.
- A result is saved only if the card is still in the box the student saw. This stops a repeated request from moving a card twice.
- The secret key is read from the environment, in server-only code.
- Duplicate deck names and duplicate cards are allowed.

## Testing Decisions

- Tests check behaviour through public functions, using values taken from this PRD rather than recomputed ones.
- There are two seams: the Leitner rules and validation. They hold all the logic that can be wrong without anyone noticing.
- Database calls and screens are thin and are checked by hand against the acceptance criteria.
- There is no earlier test code to follow. Vitest is the runner.

## Out of Scope

- Login, accounts, private decks or sharing between users
- Editing or deleting decks or cards
- Repeating missed cards within a session, shuffling, due dates or reminders
- Images, rich text, import or export
- Statistics pages, charts or streaks
- AI features, or any paid service

## Further Notes

- Known limit: with no login, anyone with the URL sees and can add to the same decks, so they should not hold private information.
- Known limit: a typo in a card can't be fixed in the app.
- Supabase returns at most 1,000 rows per request by default, which is far above the expected deck size.
