# 04: Study mode with Leitner boxes

**What to build:** A student studies a deck one card at a time, lowest box first. They flip the card, mark it "Got it" or "Missed it", and the card moves box. A finish screen ends the session.

**Blocked by:** 03 (Add cards with validation).

**Status:** ready-for-agent

**PRD:** AC11 to AC18, Leitner Rules

- [ ] Cards appear once each, ordered by box and then by when they were added
- [ ] The grading buttons appear only after the flip, and the card shows its box
- [ ] Right: box 2 goes to 3, and box 5 stays in 5. Wrong: box 4 goes to 1
- [ ] New boxes are still there after a reload
- [ ] A repeated request can't move a card twice
- [ ] If saving fails, a message shows and the same card stays on screen
- [ ] The finish screen shows how many were right and missed
- [ ] A deck with no cards says to add a card first
- [ ] The Leitner rules are covered by tests
