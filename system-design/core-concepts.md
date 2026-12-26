# System Design Core Concepts

## Summary

| Concept | 3-Word Hook | Analogy Anchor |
| --- | --- | --- |
| [Circuit Breaker](#circuit-breaker) | Halting failing calls | House fuse switch snapping open so a faulty toaster doesn't fry the wiring |
| [Retry with Backoff](#retry-with-backoff) | Waiting between retries | Waiting 1, 2, then 4 minutes before redialing a busy phone line |
| [Bulkhead](#bulkhead) | Isolating shared resources | Watertight ship compartments trapping a leak so the rest of the ship stays afloat |
| [API Gateway](#api-gateway) | Centralizing service traffic | Office reception desk checking badges and directing guests to the right floor |
| [Pub-Sub](#pub-sub) | Relaying topic messages | Topic bulletin board where senders pin flyers without ever meeting the readers |
| [Cache-Aside](#cache-aside) | Caching on demand | Checking a desk sticky note first, then looking up and jotting down missing numbers |
| [Outbox](#outbox) | Guaranteeing event delivery | Dropping a letter into your desk outbox tray the exact moment you sign the ledger |
| [CQRS](#cqrs) | Handling reads separately | Restaurant having a strict delivery door for stock and a separate menu board for guests |
| [Saga](#saga) | Coordinating undoable steps | Canceling your booked flight and hotel automatically if the rental car sells out |
| [Rate Limiter](#rate-limiter) | Capping request speed | Club bouncer with a clicker letting only 10 guests inside per minute |
| [Event Sourcing](#event-sourcing) | Storing history logs | Bank statement recording every deposit and purchase instead of just the latest balance |
| [Strangler Fig](#strangler-fig) | Replacing systems gradually | Renovating a busy bridge one lane at a time until all traffic moves to the new span |
| [Backend for Frontend](#backend-for-frontend) | Tailoring client backends | Kitchen packing kids' meals, grab-and-go boxes, and plated dinners from the same pantry |
| [Layered Architecture](#layered-architecture) | Stacking code tiers | Multi-story office where reception, managers, and filing each own one floor |
| [Hexagonal Architecture](#hexagonal-architecture) | Isolating core logic | Smartphone with a sealed core brain and interchangeable USB-C accessories on the rim |

---

## Circuit Breaker

- **3-Word Hook:** Halting failing calls
- **Analogy:** Like the electrical breaker box in your house: if a faulty toaster keeps tripping the power, the switch snaps open and cuts electricity to that room so the wiring doesn't catch fire—then later you flip it back on to test if the toaster is fixed.
- **Core Payoff:** Stops your app from piling up slow timeouts against a broken external service—failing fast instead so one sick partner doesn't drag down your entire system.
- **Not to be confused with:** **Retry with Backoff** — **Retry with Backoff** tries a shaky call again after brief pauses to ride out tiny hiccups, while a Circuit Breaker *stops trying altogether* for a cooldown period once a service is clearly down.

## Retry with Backoff

- **3-Word Hook:** Waiting between retries
- **Analogy:** Like calling a friend whose phone line is busy: instead of redialing ten times in two seconds and jamming their phone, you wait 1 minute, then 2 minutes, then 4 minutes so they have breathing room to pick up.
- **Core Payoff:** Smoothly recovers from brief network glitches without accidentally flooding a struggling server with a storm of instant repeat requests.
- **Not to be confused with:** **Circuit Breaker** — **Circuit Breaker** cuts off all requests once failures pile up to protect both sides, while Retry with Backoff keeps trying an individual request a few times with growing pauses in between.

## Bulkhead

- **3-Word Hook:** Isolating shared resources
- **Analogy:** Like watertight compartments inside a ship's hull: if one section springs a leak and floods, the sealed walls keep the water trapped there so the rest of the ship stays afloat and keeps sailing.
- **Core Payoff:** Gives each feature its own capped slice of threads or connections so a traffic spike or slowdown in one area—like image uploads—can't starve and crash unrelated features like checkout.
- **Not to be confused with:** **Circuit Breaker** — a **Circuit Breaker** shuts off calls to a *failing destination* after errors happen, while a Bulkhead walls off *your own capacity* up front so one busy or slow area can never eat everyone else's resources.

## API Gateway

- **3-Word Hook:** Centralizing service traffic
- **Analogy:** Like a busy office building's main reception lobby: visitors don't wander the hallways hunting for different departments—every guest checks in at one front desk that verifies their badge, checks visitor limits, and directs them to the right floor.
- **Core Payoff:** Gives mobile and web apps one clean front address while handling login checks, traffic limits, and request routing in one place instead of duplicating that logic in every backend service.
- **Not to be confused with:** **Facade** — a **Facade** is a clean wrapper class *inside one codebase* hiding messy classes, while an API Gateway is a standalone *network front door* sitting in front of multiple separate backend services.

## Pub-Sub

- **3-Word Hook:** Relaying topic messages
- **Analogy:** Like a community bulletin board sorted by topic ("Lost Pets," "Bikes for Sale"): anyone can pin up a flyer without knowing who will read it, and anyone interested in bikes checks that section—the sender and readers never even have to meet or be online at the same time.
- **Core Payoff:** Lets independent services (Publish-Subscribe) share news through a message broker without knowing each other's addresses or waiting for slower services to come online.
- **Not to be confused with:** **Observer** — **Observer** connects objects *directly* inside one running program in memory, while Pub-Sub places an independent *message broker* between separate services so publishers and subscribers stay completely unknown to each other.

## Cache-Aside

- **3-Word Hook:** Caching on demand
- **Analogy:** Like checking a sticky note on your desk for a phone number first: if it's there, you dial right away; if not, you look it up in the phonebook and jot it on a new sticky note so next time it's instant.
- **Core Payoff:** Speeds up reads while keeping cache memory lean by storing only data that users actually ask for, instead of preloading the entire database into memory.
- **Not to be confused with:** **Caching** — **Caching** is the broad idea of keeping a fast local copy, while Cache-Aside is a *specific strategy* where your app code checks the cache first, falls back to the database on a miss, and fills the cache itself.

## Outbox

- **3-Word Hook:** Guaranteeing event delivery
- **Analogy:** Like placing an outgoing letter into your desk's "Outbox" tray at the exact same moment you sign a contract in your ledger: even if the mail carrier is out sick right now, the letter is safely recorded in the tray and will definitely be picked up and mailed once they return.
- **Core Payoff:** Prevents half-broken state—like saving an order to the database while failing to notify the shipping service—by saving the database update and the outgoing message together in one single transaction, then relaying the message reliably afterward.
- **Not to be confused with:** **Pub-Sub** — **Pub-Sub** is the messaging system that *delivers* events between services, while Outbox is the safety pattern that guarantees a service never *drops* an event between updating its own database and publishing to the broker.

## CQRS

- **3-Word Hook:** Handling reads separately
- **Analogy:** Like a busy restaurant having one door and strict checklist for unloading raw food deliveries into the kitchen (writes) and a completely separate printed menu board out front for hungry guests browsing dishes (reads). Each side is designed for its own job instead of forcing customers to read shipping invoices.
- **Core Payoff:** Lets you optimize and scale heavy lookups separately from strict data updates (Command Query Responsibility Segregation)—for example, using a fast search index for browsing while keeping a strict relational database for saving orders.
- **Not to be confused with:** **Repository** — a **Repository** usually puts both reading and writing behind one shared model and interface, while CQRS intentionally splits reads and writes into separate models, code paths, or even separate databases.

## Saga

- **3-Word Hook:** Coordinating undoable steps
- **Analogy:** Like booking a vacation across three separate companies—a flight, a hotel, and a rental car—where no single checkout can lock all three at once: if the flight and hotel succeed but the rental car sells out, you follow a backup checklist to cancel the hotel and refund the flight so you aren't stuck paying for half a trip.
- **Core Payoff:** Keeps long workflows spanning multiple independent services consistent—without slow cross-service database locks—by pairing each step with a matching "undo" step if anything later fails.
- **Not to be confused with:** **Unit of Work** — **Unit of Work** relies on a single database transaction to undo everything automatically at once, while a Saga spans *multiple separate services* that can't share one database lock, so it undoes earlier steps manually with compensating actions.

## Rate Limiter

- **3-Word Hook:** Capping request speed
- **Analogy:** Like a nightclub bouncer with a clicker counter letting only 10 people through the door per minute: regular guests walk in smoothly, while a sudden crowd or a spammer trying to rush the entrance gets politely told to slow down and wait.
- **Core Payoff:** Protects servers and APIs from accidental traffic floods, runaway loops, or abusive bots by rejecting or slowing down requests once a user crosses their allowed quota.
- **Not to be confused with:** **Bulkhead** — a **Bulkhead** walls off *internal* capacity between features so one slow area can't sink others, while a Rate Limiter stands at the front door capping *how fast* incoming requests are allowed in.

## Event Sourcing

- **3-Word Hook:** Storing history logs
- **Analogy:** Like a bank account statement instead of a sticky note with just your current balance: rather than erasing "$100" and writing "$80," the bank records "Deposited $100" followed by "Spent $20," so you can always see *how* you got to $80—or replay the log to check what your balance was last Tuesday.
- **Core Payoff:** Gives you a complete, unchangeable audit trail and lets you rewind time, debug past bugs, or build brand-new views of your data simply by replaying the recorded history of events.
- **Not to be confused with:** **CQRS** — **CQRS** splits *reading* from *writing* (even with a normal database that overwrites rows), while Event Sourcing changes *how* writes are stored by saving an append-only log of every change instead of only the latest snapshot.

## Strangler Fig

- **3-Word Hook:** Replacing systems gradually
- **Analogy:** Like renovating a busy bridge one lane at a time while cars keep driving across: you build a new lane alongside the old one, shift traffic onto it piece by piece, and only tear down the old bridge once every single car is using the new one.
- **Core Payoff:** Lets teams modernize a huge, risky legacy system safely—feature by feature—instead of gambling everything on a massive all-at-once rewrite that freezes the business for years.
- **Not to be confused with:** **Adapter** — an **Adapter** translates between an old component and new code so they can *keep* working together indefinitely, while Strangler Fig routes traffic away from an old system piece by piece with the goal of eventually deleting it.

## Backend for Frontend

- **3-Word Hook:** Tailoring client backends
- **Analogy:** Like a restaurant kitchen preparing a bite-sized kids' meal for toddlers, a quick grab-and-go box for commuters, and a full plated dinner for dine-in guests—all from the same pantry, but shaped for exactly how each customer eats.
- **Core Payoff:** Gives each app type—like mobile, web, or smart TV—its own focused backend layer (BFF) so screens get the exact data they need in one fast trip without bloating one generic API for everyone.
- **Not to be confused with:** **API Gateway** — an **API Gateway** is a single shared front door handling cross-cutting traffic rules (login, routing, rate limits) for *all* clients, while Backend for Frontend creates *separate*, tailored mini-backends customized for each specific client experience.

## Layered Architecture

- **3-Word Hook:** Stacking code tiers
- **Analogy:** Like a multi-story company building where reception sits on Floor 1 (talking to visitors), managers sit on Floor 2 (making business decisions), and the filing room sits in the basement (storing records)—every request travels cleanly down the stairs one floor at a time.
- **Core Payoff:** Gives teams a simple, predictable starting layout—splitting presentation, business logic, and database code into neat horizontal layers—so any developer immediately knows where to find or add code.
- **Not to be confused with:** **Hexagonal Architecture** — Layered Architecture lets business logic sit directly on top of database code (making the database the foundation), while **Hexagonal Architecture** puts business logic in the center and pushes the database out to an interchangeable plug-in at the edge.

## Hexagonal Architecture

- **3-Word Hook:** Isolating core logic
- **Analogy:** Like a smartphone whose core brain sits sealed inside while chargers, headphones, and cameras all snap into standard USB-C ports on the outside rim: you can swap the brand of charger or headphones anytime without ever cracking open the phone's mainboard.
- **Core Payoff:** Protects your core business rules from framework and database lock-in by connecting web controllers, databases, and external APIs through interchangeable "ports and adapters" at the edges—making core logic trivial to test without a real database.
- **Not to be confused with:** **Clean Architecture** — **Clean Architecture** shares the exact same goal (keeping business rules independent of frameworks and databases), just organized visually as concentric rings rather than a hexagon of ports and adapters.
