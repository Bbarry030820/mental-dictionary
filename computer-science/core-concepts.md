# Computer Science Core Concepts

## Summary

| Concept | Mental Image | 3-Word Hook |
| --- | --- | --- |
| [Recursion](#recursion) | Dark theater rows | Delegating to itself |
| [Hashing](#hashing) | Book stamping machine | Deterministic input fingerprinting |
| [Big-O Notation](#big-o-notation) | Doubling city highway | How effort scales |
| [Caching](#caching) | Fridge takeout menu | Quick local copy |
| [Concurrency](#concurrency) | Solo chef juggling | Managing overlapping tasks |

---

## Recursion

- **Mental Image:** Dark theater rows
- **3-Word Hook:** Delegating to itself
- **Analogy:** Like tapping the person in front of you in a dark movie theater to ask, "Which row are we in?" They don't know, so they ask the person in front of them the exact same question—all the way to the front row, who answers "Row 1," and each person adds one as the answer passes back to you.
- **Core Payoff:** Expresses nested or branching problems—like trees, file systems, and divide-and-conquer algorithms—in clean, compact logic instead of manual stack bookkeeping.
- **Not to be confused with:** **Iteration** — iteration repeats steps in a flat loop by updating state in place, whereas recursion delegates smaller subproblems to fresh calls of itself and unwinds as base cases resolve.

## Hashing

- **Mental Image:** Book stamping machine
- **3-Word Hook:** Deterministic input fingerprinting
- **Analogy:** Like running any book—whether a 10-page pamphlet or a 1,000-page encyclopedia—through a stamping machine that outputs a fixed-length shelf code based strictly on its text. You can jump straight to that shelf code or spot a single changed comma immediately, yet you can never rebuild the book from the code alone.
- **Core Payoff:** Turns arbitrary data into compact, deterministic digests for instant lookups, deduplication, and fast integrity checks.
- **Not to be confused with:** **Encryption** — encryption scrambles data so an authorized holder with a key can reverse it back to the original, whereas hashing is a one-way compression designed for lookup or verification rather than recovery.

## Big-O Notation

- **Mental Image:** Doubling city highway
- **3-Word Hook:** How effort scales
- **Analogy:** Like comparing commutes as a city doubles in population: walking stays steady regardless of traffic, while driving on one narrow highway slows dramatically as more cars pile on. It doesn't tell you your exact arrival minute today—it tells you whether the route still holds up when the city grows ten times bigger.
- **Core Payoff:** Lets you compare algorithms independent of hardware so you can spot time or memory bottlenecks that look fine on tiny inputs but collapse at real-world scale.
- **Not to be confused with:** **Benchmarking** — benchmarking measures exact wall-clock speed or memory on a specific machine and input (where hardware and constant factors matter), whereas Big-O strips away machine details to describe how the effort grows as input size scales up.

## Caching

- **Mental Image:** Fridge takeout menu
- **3-Word Hook:** Quick local copy
- **Analogy:** Like keeping a paper takeout menu on your fridge instead of checking the restaurant's website every time you order. It's way faster to grab, but if the restaurant changes prices or drops a dish, your fridge copy silently falls out of sync with the real kitchen.
- **Core Payoff:** Slashes latency and redundant work by serving repeat requests from a faster, closer layer instead of the slow source of truth.
- **Not to be confused with:** **Persistence (Storage)** — persistent storage is the durable source of truth that must stay accurate across restarts, whereas a cache is a disposable speed layer that can be wiped, rebuilt, or go temporarily stale when the source changes.

## Concurrency

- **Mental Image:** Solo chef juggling
- **3-Word Hook:** Managing overlapping tasks
- **Analogy:** Like a solo chef juggling three dinner orders by chopping vegetables while the pasta boils and plating appetizers while the steak rests. Only one pair of hands is moving at any instant, yet all three meals progress smoothly instead of waiting for one order to finish end to end.
- **Core Payoff:** Keeps software responsive and prevents slow waits—like network or disk I/O—from freezing every other task in line.
- **Not to be confused with:** **Parallelism** — parallelism executes multiple tasks at the exact same instant across separate hardware cores (like hiring three chefs), whereas concurrency is the structure of coordinating overlapping tasks even with a single worker.
