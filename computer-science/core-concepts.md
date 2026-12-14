# Computer Science Core Concepts

## Summary

| Concept | 3-Word Hook | Analogy Anchor |
| --- | --- | --- |
| [Recursion](#recursion) | Delegating to itself | Asking the person ahead your row number in a dark theater |
| [Hashing](#hashing) | Deterministic input fingerprinting | Fixed-length book stamp for instant lookup and tamper checks |

---

## Recursion

- **3-Word Hook:** Delegating to itself
- **Analogy:** Like tapping the person in front of you in a dark movie theater to ask, "Which row are we in?" They don't know, so they ask the person in front of them the exact same question—all the way to the front row, who answers "Row 1," and each person adds one as the answer passes back to you.
- **Core Payoff:** Expresses nested or branching problems—like trees, file systems, and divide-and-conquer algorithms—in clean, compact logic instead of manual stack bookkeeping.
- **Not to be confused with:** **Iteration** — iteration repeats steps in a flat loop by updating state in place, whereas recursion delegates smaller subproblems to fresh calls of itself and unwinds as base cases resolve.

## Hashing

- **3-Word Hook:** Deterministic input fingerprinting
- **Analogy:** Like running any book—whether a 10-page pamphlet or a 1,000-page encyclopedia—through a stamping machine that outputs a fixed-length shelf code based strictly on its text. You can jump straight to that shelf code or spot a single changed comma immediately, yet you can never rebuild the book from the code alone.
- **Core Payoff:** Turns arbitrary data into compact, deterministic digests for instant lookups, deduplication, and fast integrity checks.
- **Not to be confused with:** **Encryption** — encryption scrambles data so an authorized holder with a key can reverse it back to the original, whereas hashing is a one-way compression designed for lookup or verification rather than recovery.
