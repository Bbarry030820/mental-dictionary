# Computer Science Core Concepts

## Summary

| Concept | 3-Word Hook | Analogy Anchor |
| --- | --- | --- |
| [Recursion](#recursion) | Solving smaller copies | Asking the person ahead your row number in a dark movie theater |
| [Hashing](#hashing) | Repeatable digital fingerprint | Short book stamp for instant lookups and spotting edits |
| [Big-O Notation](#big-o-notation) | How effort scales | How your commute changes when a city doubles in size |
| [Caching](#caching) | Quick local copy | Paper takeout menu on the fridge that can go out of date |
| [Concurrency](#concurrency) | Managing overlapping tasks | Solo chef juggling boiling, chopping, and plating across orders |
| [Future and Promise](#future-and-promise) | Tracking pending results | Café buzzer letting you sit down while waiting for your order to finish |
| [Lazy Loading](#lazy-loading) | Delaying data loading | Webpage keeping lower photos blank until you actually scroll down to them |
| [Actor Model](#actor-model) | Messaging isolated workers | Office workers in separate rooms communicating only through inbox mail slots |

---

## Recursion

- **3-Word Hook:** Solving smaller copies
- **Analogy:** Like tapping the person in front of you in a dark movie theater to ask, "Which row are we in?" They don't know either, so they ask the person in front of them the exact same question—all the way to Row 1, and then each person adds one as the answer passes back to you.
- **Core Payoff:** Lets you solve nested or branching problems—like searching folders inside folders or exploring family trees—with short, clean instructions instead of juggling messy checklists by hand.
- **Not to be confused with:** **Iteration** — iteration repeats steps in a straight loop (like counting from 1 to 10), while recursion breaks a problem into smaller copies of itself until it hits a simple stopping point and works its way back up.

## Hashing

- **3-Word Hook:** Repeatable digital fingerprint
- **Analogy:** Like feeding any book—whether a 10-page comic or a 1,000-page encyclopedia—through a stamping machine that prints a short, fixed-length ID code based on its exact text. The same book always gets the exact same code and even one changed comma creates a brand-new code, so you can find a match or spot edits right away without being able to rebuild the book from the code.
- **Core Payoff:** Turns any piece of data into a short, repeatable ID code so computers can look things up fast, spot duplicate files, and tell right away if something was changed.
- **Not to be confused with:** **Encryption** — encryption scrambles data with a secret key so someone authorized can unlock it back into the original, while hashing is a one-way fingerprint made for quick lookups and tamper checks, not for unlocking later.

## Big-O Notation

- **3-Word Hook:** How effort scales
- **Analogy:** Like comparing how your commute changes when a city doubles in size: walking takes the same time no matter how many people move in, while driving on one narrow highway slows way down as more cars pile on. It doesn't tell you your exact arrival time today—it tells you whether your plan still holds up when things get 10 times bigger.
- **Core Payoff:** Lets you compare how well different approaches scale—no matter how fast your computer is—so you can spot slowdowns that feel fine on small data but grind to a halt at real-world size.
- **Not to be confused with:** **Benchmarking** — benchmarking times how fast code runs on one specific computer with a real test (like using a stopwatch), while Big-O ignores the machine and measures how the workload grows as the input gets bigger.

## Caching

- **3-Word Hook:** Quick local copy
- **Analogy:** Like keeping a paper takeout menu on your fridge instead of checking the restaurant's website every time you order. It's much faster to grab, but if the restaurant changes prices or drops a dish, your fridge copy silently goes out of date.
- **Core Payoff:** Makes apps and websites feel way faster by saving answers you ask for often nearby, instead of fetching or recalculating them from scratch every time.
- **Not to be confused with:** **Persistence (Storage)** — storage is the permanent main copy that must stay safe and accurate even if the power goes out, while a cache is a temporary shortcut copy you can safely throw away and rebuild anytime.

## Concurrency

- **3-Word Hook:** Managing overlapping tasks
- **Analogy:** Like a solo chef cooking three dinner orders at once—chopping veggies while the pasta boils and plating appetizers while the steak rests. Only one pair of hands is moving at any moment, yet all three meals move forward smoothly instead of waiting for one dish to finish completely before starting the next.
- **Core Payoff:** Keeps apps smooth and responsive so waiting on something slow—like downloading a file or loading a webpage—doesn't freeze everything else you're trying to do.
- **Not to be confused with:** **Parallelism** — parallelism literally does multiple tasks at the exact same instant using separate workers (like hiring three chefs in one kitchen), while concurrency is about smartly juggling overlapping tasks even with just one worker.

## Future and Promise

- **3-Word Hook:** Tracking pending results
- **Analogy:** Like the vibrating buzzer a busy café hands you after you order: you don't have your food yet, so you can walk away, sit down, or chat with friends, and the buzzer represents your finished order the instant it's ready (or lets you know if the kitchen ran out).
- **Core Payoff:** Lets a program kick off slow work—like downloading a file or querying a server—and keep doing other tasks while cleanly handling the result or failure whenever it arrives.
- **Not to be confused with:** **Thread** — a **Thread** is an actual worker lane *running* code in the background, while a Future or Promise is the *receipt* representing the unfinished result that a background task will eventually hand back.

## Lazy Loading

- **3-Word Hook:** Delaying data loading
- **Analogy:** Like scrolling through a photo-heavy webpage where pictures further down stay blank until you actually scroll near them: your phone doesn't waste time and battery downloading 200 photos you might never even look at.
- **Core Payoff:** Makes apps start faster and use less memory by skipping heavy data, images, or database lookups until the exact moment the user or code actually asks for them.
- **Not to be confused with:** **Cache-Aside** — **Cache-Aside** stores already-fetched data in a fast shortcut copy so *future* lookups are quicker, while Lazy Loading delays fetching something the *first* time until it is truly needed.

## Actor Model

- **3-Word Hook:** Messaging isolated workers
- **Analogy:** Like office workers locked in separate rooms who never touch each other's desks: if one worker needs help, they drop a letter in another worker's inbox slot, and each person reads and answers their own mail one letter at a time—so two people never fight over the same paper.
- **Core Payoff:** Prevents messy **Concurrency** bugs—like two threads corrupting the same data at once—by giving every worker private memory and letting them interact only by sending messages.
- **Not to be confused with:** **Synchronization** — **Synchronization** lets multiple threads share the same memory and puts locks on the door so they take turns, while the Actor Model bans shared memory completely and uses private workers passing messages instead.
