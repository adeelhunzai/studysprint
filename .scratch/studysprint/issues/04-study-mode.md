# 04: Study mode with Leitner boxes

**What to build:** A student studies a deck one card at a time, lowest box first. They flip the card, mark it "Got it" or "Missed it", and the card moves box. A finish screen ends the session.

**Blocked by:** 03 (Add cards with validation).

**Status:** done

**PRD:** AC11 to AC18, Leitner Rules

- [x] Cards appear once each, ordered by box and then by when they were added
- [x] The grading buttons appear only after the flip, and the card shows its box
- [x] Right: box 2 goes to 3, and box 5 stays in 5. Wrong: box 4 goes to 1
- [x] New boxes are still there after a reload
- [x] A repeated request can't move a card twice
- [x] If saving fails, a message shows and the same card stays on screen
- [x] The finish screen shows how many were right and missed
- [x] A deck with no cards says to add a card first
- [x] The Leitner rules are covered by tests
