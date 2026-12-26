# Design Patterns Core Concepts

## Summary

| Concept | 3-Word Hook | Analogy Anchor |
| --- | --- | --- |
| [Singleton](#singleton) | Guaranteeing one copy | One official president everyone reaches instead of electing a new one per call |
| [Factory Method](#factory-method) | Outsourcing object creation | Shipping front desk picking a bike courier or moving van based on your order |
| [Builder](#builder) | Building objects gradually | Ordering a custom burrito down a counter line one topping at a time |
| [Adapter](#adapter) | Connecting incompatible parts | Travel power adapter letting a US charger plug into a European wall outlet |
| [Decorator](#decorator) | Layering extra abilities | Stacking a raincoat over a fleece over a T-shirt for any weather mix |
| [Facade](#facade) | Simplifying complex systems | Hotel concierge making all behind-the-scenes calls from one simple request |
| [Proxy](#proxy) | Controlling object access | Celebrity's assistant answering the office phone to filter, cache, or forward requests |
| [Observer](#observer) | Broadcasting live updates | YouTube bell icon pinging subscribers automatically when a new video drops |
| [Strategy](#strategy) | Swappable action plans | GPS app switching between Fastest, No Tolls, and Walking with one tap |
| [Template Method](#template-method) | Customizing fixed steps | Fill-in-the-blank lab report fixing the section order while students write the details |
| [Abstract Factory](#abstract-factory) | Creating matching families | Furniture showroom handing you a matching Modern or Vintage room set |
| [Prototype](#prototype) | Cloning existing originals | Photocopying a finished event flyer and changing just the date |
| [Bridge](#bridge) | Separating changing dimensions | TV remotes and TV brands evolving separately across a shared signal |
| [Composite](#composite) | Unifying nested groups | Deleting or moving a single file or a folder of folders the exact same way |
| [Flyweight](#flyweight) | Sharing repeated data | Storing one 3D pine tree texture once for 10,000 trees in a game forest |
| [Chain of Responsibility](#chain-of-responsibility) | Passing requests along | Support bot escalating your issue to an agent, then to a manager |
| [Command](#command) | Packaging runnable actions | Waiter clipping a written meal order ticket to the kitchen rail |
| [Interpreter](#interpreter) | Evaluating mini languages | Calculator reading a typed math formula using small grammar rules |
| [Iterator](#iterator) | Stepping through collections | TV channel-up button visiting every channel without knowing how they're stored |
| [Mediator](#mediator) | Coordinating group communication | Air traffic control tower coordinating planes instead of pilots radioing everyone |
| [Memento](#memento) | Saving restorable snapshots | Video game quick-save checkpoint letting you rewind without peeking inside |
| [State](#state) | Switching behavior internally | Phone power button booting, locking, or silencing depending on current mode |
| [Visitor](#visitor) | Adding external operations | Inspector, cleaner, and appraiser each running their own checklist room by room |
| [Dependency Injection](#dependency-injection) | Supplying external helpers | Chef handed ready-made pans and stove instead of forging their own |
| [Repository](#repository) | Hiding database lookups | Librarian fetching books from the back stacks without you knowing the aisles |
| [DTO](#dto) | Packaging transferred data | Packing a carry-on suitcase with only what's needed instead of shipping your house |
| [MVC](#mvc) | Separating app responsibilities | Restaurant split into kitchen (Model), dining room (View), and waiter (Controller) |
| [Unit of Work](#unit-of-work) | Batching related changes | Checking out an online cart once so everything succeeds or cancels together |
| [Specification](#specification) | Combining reusable rules | Snapping shopping filters ("Under $50", "In Stock") together with AND/OR |
| [Null Object](#null-object) | Replacing null safely | Harmless dummy remote control in a room without a TV instead of live wires |
| [Object Pool](#object-pool) | Reusing expensive objects | City bike-share rack lending ready-made bikes and docking them back for reuse |
| [Producer-Consumer](#producer-consumer) | Queuing work handoffs | Restaurant pass-through counter letting chefs cook and waiters serve at their own pace |

---

## Singleton

- **3-Word Hook:** Guaranteeing one copy
- **Analogy:** Like a country having only one official president at a time: no matter which citizen or department asks to speak with the president, they are always connected to the exact same person instead of electing a brand-new one for each phone call.
- **Core Payoff:** Prevents conflicting duplicates by making sure every part of a program shares one single coordinator—like a settings manager, log writer, or database connection pool.
- **Not to be confused with:** **Static** — **Static** attaches a variable or method directly to a **Class** with no object at all, while a Singleton still creates a real **Object** (so it can implement an **Interface** or be passed around), just capped strictly at one.

## Factory Method

- **3-Word Hook:** Outsourcing object creation
- **Analogy:** Like ordering "a delivery vehicle" from a shipping company's front desk instead of building the truck yourself: for a letter across town they send a bicycle courier, and for a sofa across the country they send a moving van, without you ever changing how you place the order.
- **Core Payoff:** Lets your code ask for what it needs without getting glued to one specific **Class**, so you can swap in new types later without rewriting every place that creates them.
- **Not to be confused with:** **Builder** — a **Builder** focuses on assembling *one* complex object step by step with many optional settings, while Factory Method focuses on deciding *which* type of object to create and hand back.

## Builder

- **3-Word Hook:** Building objects gradually
- **Analogy:** Like ordering a custom burrito down a counter line—first choosing the tortilla, then adding rice, beans, salsa, or skipping guac—before the worker wraps and hands you the finished burrito at the end. You never have to memorize a giant menu number for every possible combination of toppings.
- **Core Payoff:** Lets you construct complex objects with lots of optional settings cleanly and readably, instead of calling a confusing **Constructor** with ten mysterious arguments in a row.
- **Not to be confused with:** **Constructor** — a **Constructor** demands all its inputs at once in one fixed order, while a Builder lets you set only the options you care about, by name, one step at a time, before sealing the final object.

## Adapter

- **3-Word Hook:** Connecting incompatible parts
- **Analogy:** Like a travel power adapter when you take a US laptop charger to Europe: neither the wall outlet nor your charger changes what it is, yet the small converter in between translates the prongs so they snap together and work safely.
- **Core Payoff:** Lets you plug existing or third-party code into your system even when its method names or formats don't match what your code expects—without rewriting the original code.
- **Not to be confused with:** **Decorator** — a **Decorator** wraps an object to *add new powers* while keeping the exact same shape, while an Adapter wraps an object to *change its shape* so two mismatched pieces can connect.

## Decorator

- **3-Word Hook:** Layering extra abilities
- **Analogy:** Like getting dressed for winter by putting a raincoat over a fleece over a T-shirt: you are still the same person underneath, and you can stack or remove layers in any mix without needing a separate permanent outfit sewn for every weather combo.
- **Core Payoff:** Lets you pile new behaviors onto an object on the fly—like adding safety checks, speed boosts, or logging to a data stream—without creating an explosion of specialized child classes.
- **Not to be confused with:** **Inheritance** — **Inheritance** permanently bakes extra traits into a brand-new **Class** ahead of time, while a Decorator mixes and stacks extra behaviors onto an individual **Object** while the program is running.

## Facade

- **3-Word Hook:** Simplifying complex systems
- **Analogy:** Like a hotel concierge desk: instead of you personally calling the taxi company, booking the theater, and coordinating with the kitchen, you make one simple request at the front desk and the concierge handles all the behind-the-scenes calls for you.
- **Core Payoff:** Gives the rest of your code one clean, easy-to-use doorway into a complicated tangle of classes, hiding the messy coordination behind the scenes.
- **Not to be confused with:** **Adapter** — an **Adapter** translates one existing shape into another so two parts fit together, while a Facade invents a brand-new, *simpler* front door over a whole group of moving parts.

## Proxy

- **3-Word Hook:** Controlling object access
- **Analogy:** Like a celebrity's personal assistant who answers their phone using the exact same office line: the assistant filters out spam, answers routine questions from notes, and only interrupts the real celebrity when truly needed.
- **Core Payoff:** Lets you slip permission checks, waiting to load heavy data until it's actually needed, caching, or logging in front of a real object without changing the object itself or the code calling it.
- **Not to be confused with:** **Decorator** — a **Decorator** adds new visible features to what an object does, while a Proxy pretends to *be* the object so it can control *when, whether, or how* requests reach the real one.

## Observer

- **3-Word Hook:** Broadcasting live updates
- **Analogy:** Like tapping the bell icon to subscribe to a YouTube channel: instead of refreshing the page every five minutes to ask "Did they post yet?", you just sign up once and automatically get pinged the instant a new video drops.
- **Core Payoff:** Keeps different parts of an app automatically in sync when something changes—like updating a screen, playing a sound, and saving a score—without the source needing to know who is listening.
- **Not to be confused with:** **Polling** — polling repeatedly checks back on a timer to ask if anything changed, while Observer flips the flow so the source pushes out an alert only when something actually happens.

## Strategy

- **3-Word Hook:** Swappable action plans
- **Analogy:** Like a GPS navigation app letting you switch between "Fastest Route," "Avoid Tolls," and "Walking" with one tap: the map app stays exactly the same, and you just snap in a different route-planning rulebook whenever you want.
- **Core Payoff:** Eliminates tangled chains of `if / else` rules by packaging each approach into its own clean plug-in that you can swap at any time—even while the program is running.
- **Not to be confused with:** **Template Method** — **Template Method** locks down a fixed recipe and lets child classes tweak individual steps inside it, while Strategy lets you swap out the *entire* way of doing a job as a standalone plug-in.

## Template Method

- **3-Word Hook:** Customizing fixed steps
- **Analogy:** Like a fill-in-the-blank school lab report template: the teacher fixes the exact order—Hypothesis, Experiment, Results, Conclusion—and every student follows the same outline while filling in their own details for the experiment step.
- **Core Payoff:** Lets a parent class lock in the exact order of a multi-step process once—preventing bugs from skipped or reordered steps—while letting child classes customize only the parts that differ.
- **Not to be confused with:** **Strategy** — **Strategy** swaps out an entire self-contained approach from the outside, while Template Method keeps one shared step-by-step outline in a parent class and lets child classes customize specific steps inside it.

## Abstract Factory

- **3-Word Hook:** Creating matching families
- **Analogy:** Like walking into a furniture showroom and choosing "Modern" or "Vintage": once you pick the style, the store hands you a matching chair, sofa, and coffee table that all belong together, so you never accidentally mix a sleek glass table with a rustic wooden chair.
- **Core Payoff:** Guarantees that groups of related objects—like all buttons, menus, and pop-ups for Dark Mode or for Windows vs. Mac—always match each other and can be swapped as a whole set.
- **Not to be confused with:** **Factory Method** — **Factory Method** creates *one* type of object at a time, while Abstract Factory creates an entire *coordinated family* of related objects that are meant to work together.

## Prototype

- **3-Word Hook:** Cloning existing originals
- **Analogy:** Like photocopying a filled-out event flyer and changing just the date instead of designing the whole poster from scratch on a blank page. You start with a working copy of something that already exists and tweak only what's different.
- **Core Payoff:** Saves time and avoids expensive setup when creating new objects—like duplicating complex game characters or preloaded templates—by copying a ready-made original instead of rebuilding it from zero.
- **Not to be confused with:** **Builder** — a **Builder** constructs a brand-new object step by step from scratch, while Prototype duplicates an *already-built* object and lets you adjust the copy.

## Bridge

- **3-Word Hook:** Separating changing dimensions
- **Analogy:** Like TV remotes and TVs being built as two separate lines—Basic or Voice remotes on one side, Sony or Samsung TVs on the other—connected through a standard infrared signal. You can invent a new remote or a new TV brand independently without having to manufacture a separate "Voice-Sony-Remote" and "Basic-Samsung-Remote" for every pair.
- **Core Payoff:** Prevents an explosion of tangled subclasses when a concept can vary in two independent ways—such as shapes and drawing engines, or remotes and devices—by letting each side grow on its own.
- **Not to be confused with:** **Adapter** — an **Adapter** is added *after the fact* to make two mismatched existing pieces fit together, while Bridge is designed *up front* to keep two evolving parts cleanly separated.

## Composite

- **3-Word Hook:** Unifying nested groups
- **Analogy:** Like folders and files on your computer: whether you right-click a single photo or a folder packed with subfolders and hundreds of photos, you can click "Delete," "Move," or "Check Size" the exact same way.
- **Core Payoff:** Lets your code treat an individual item and a whole nested group of items identically, keeping tree-shaped structures—like menus, file systems, or UI panels—simple and clean.
- **Not to be confused with:** **Decorator** — a **Decorator** wraps *one* object in extra layers of behavior, while Composite groups *many* items and sub-groups into a branching tree that acts like a single item.

## Flyweight

- **3-Word Hook:** Sharing repeated data
- **Analogy:** Like a video game forest with 10,000 pine trees: instead of storing 10,000 copies of the exact same heavy 3D bark and needle texture, the game stores that artwork *once* and gives each tree only a tiny sticky note with its own position and height.
- **Core Payoff:** Cuts memory usage dramatically when a program needs thousands or millions of similar objects—like text characters, map tiles, or bullets—by sharing what they have in common.
- **Not to be confused with:** **Singleton** — a **Singleton** allows only *one* object of a class to exist in the entire program, while Flyweight allows *many* distinct shared items (like one shared oak, one pine, and one birch) reused everywhere to save memory.

## Chain of Responsibility

- **3-Word Hook:** Passing requests along
- **Analogy:** Like calling customer support: first an automated bot tries to answer your question; if it can't, it passes you to a frontline agent, and if it needs special approval, the agent escalates it to a manager—each link either handles it or forwards it down the line.
- **Core Payoff:** Lets multiple handlers take turns inspecting, filtering, or solving a request—like security checks or support escalations—without the sender needing to know which one will finally handle it.
- **Not to be confused with:** **Decorator** — a **Decorator** wraps an object so *every* layer adds behavior around the same work, while Chain of Responsibility passes a request down a line where any link can stop and handle it (or pass it on).

## Command

- **3-Word Hook:** Packaging runnable actions
- **Analogy:** Like a diner waiter writing your meal request on a paper order ticket and clipping it to the kitchen rail: once the request is on a slip of paper, the kitchen can queue it, cook it later, keep a copy for the receipt, or cross it off if you cancel.
- **Core Payoff:** Turns an action into a self-contained object so your program can easily queue tasks for later, record history, support Undo/Redo, or trigger the same action from a button or keyboard shortcut.
- **Not to be confused with:** **Strategy** — a **Strategy** swaps *how* to do a job right now (like choosing a sorting rule), while a Command packages *what* to do (plus its details) into an object you can store, queue, schedule, or undo later.

## Interpreter

- **3-Word Hook:** Evaluating mini languages
- **Analogy:** Like a calculator app reading a typed expression such as `(5 + 3) * 2`: it breaks the text into simple pieces—numbers, plus signs, parentheses—and follows a small set of grammar rules to turn those symbols into a final answer.
- **Core Payoff:** Lets you build a small, specialized language—like search filters, math formulas, or rule expressions—that your program can read and run automatically.
- **Not to be confused with:** **Strategy** — a **Strategy** picks from a fixed menu of pre-written approaches, while Interpreter reads and combines small grammar pieces on the fly to evaluate *any* new rule or formula someone writes.

## Iterator

- **3-Word Hook:** Stepping through collections
- **Analogy:** Like a TV channel-up button: you just keep pressing "Next" to visit every channel one by one without needing to know whether they are stored on cable, satellite, or a streaming list behind the screen.
- **Core Payoff:** Gives you one clean, consistent way to visit every item in a group—whether it's a list, set, or branching tree—without exposing how the data is actually stored inside.
- **Not to be confused with:** **Stream** — an Iterator focuses on *walking through* items one by one under your control, while a **Stream** builds a conveyor-belt pipeline to filter, transform, and summarize data in bulk.

## Mediator

- **3-Word Hook:** Coordinating group communication
- **Analogy:** Like an air traffic control tower at a busy airport: instead of every pilot radioing every other plane directly to avoid collisions, every pilot talks only to the tower, and the tower coordinates everyone safely.
- **Core Payoff:** Replaces a messy spiderweb of objects directly calling each other with one central hub, making complex screens or components much easier to change without breaking everything else.
- **Not to be confused with:** **Observer** — **Observer** lets one source broadcast updates out to anonymous listeners, while Mediator acts as a two-way traffic controller managing back-and-forth coordination among a group of peers.

## Memento

- **3-Word Hook:** Saving restorable snapshots
- **Analogy:** Like hitting "Quick Save" in a video game right before a boss fight: the game seals your exact health, inventory, and location inside a locked save file so if things go wrong, you can rewind to that exact moment without anyone tampering with the save file's insides.
- **Core Payoff:** Lets a program capture and restore an object's earlier state—powering Undo buttons, draft history, and checkpoints—without exposing its private internal details to the outside world.
- **Not to be confused with:** **Prototype** — **Prototype** clones an object to create a *brand-new independent copy* you can work with, while Memento saves a sealed *checkpoint* meant only to rewind the original object back in time.

## State

- **3-Word Hook:** Switching behavior internally
- **Analogy:** Like a smartphone's power button: when the phone is off, pressing it boots the phone; when the screen is on, pressing the exact same button locks it; when a call is ringing, it silences the ring. The button didn't change—the phone's current mode changed what the press does.
- **Core Payoff:** Replaces giant, tangled `if / switch` blocks checking "what mode am I in right now?" by giving each mode its own clean class that handles actions and transitions.
- **Not to be confused with:** **Strategy** — with **Strategy**, the *caller* picks and swaps the plan from the outside, while with State, the *object itself* shifts between behaviors automatically as its current condition changes (like Draft → Review → Published).

## Visitor

- **3-Word Hook:** Adding external operations
- **Analogy:** Like bringing different specialists—a home inspector, a house cleaner, and an insurance appraiser—through the exact same house: each visitor walks room to room (kitchen, bedroom, garage) and runs their own specialized checklist without you ever having to remodel the rooms.
- **Core Payoff:** Lets you add new operations across a fixed group of related classes—like exporting, pricing, or validating different document pieces—without editing those classes every time you add a new task.
- **Not to be confused with:** **Iterator** — an **Iterator** simply *walks through* items in order, while a Visitor brings a *custom operation* to each type of item it visits and runs the right specialized action for that type.

## Dependency Injection

- **3-Word Hook:** Supplying external helpers
- **Analogy:** Like a chef walking into a kitchen where the stove, knives, and ingredients are already handed to them instead of the chef having to mine iron and forge their own pans before cooking. Because the tools are plugged in from the outside, you can easily swap a gas stove for an electric one—or a practice kitchen for a real one—without retraining the chef.
- **Core Payoff:** Makes code much easier to test and maintain because you can swap real databases or payment services for lightweight fakes without editing the class that uses them.
- **Not to be confused with:** **Factory Method** — **Factory Method** lets an object *ask a maker* for a new tool when it needs one, while Dependency Injection skips asking altogether and *hands* the ready-made tools straight into the object from outside.

## Repository

- **3-Word Hook:** Hiding database lookups
- **Analogy:** Like a helpful librarian at the front desk: you just ask for "all mystery books by Agatha Christie," and the librarian disappears into the back stacks, searches catalogs, and hands you the books—without you ever needing to know which aisle, shelf, or filing system they used.
- **Core Payoff:** Keeps messy database queries out of your main business code by letting the rest of your app treat stored data like a clean, everyday collection of objects.
- **Not to be confused with:** **Facade** — a **Facade** simplifies *any* complex group of subsystems behind one front door, while a Repository is specifically designed to look like a neat collection of stored records sitting in front of a database.

## DTO

- **3-Word Hook:** Packaging transferred data
- **Analogy:** Like packing only the clothes and documents you need for a trip into a small carry-on suitcase instead of trying to ship your entire house—closets, plumbing, and all. It carries only the exact fields meant for the journey, with no extra baggage or private secrets inside.
- **Core Payoff:** Lets you send clean, tailored bundles of data (Data Transfer Objects) across networks or APIs without accidentally leaking sensitive internal fields like password hashes or tangled database links.
- **Not to be confused with:** **Record** — a **Record** is a Java language feature for writing compact data classes quickly, while a DTO is a *design role* (a data carrier shaped specifically for crossing boundaries, often built *using* a **Record**).

## MVC

- **3-Word Hook:** Separating app responsibilities
- **Analogy:** Like a restaurant split into three clear teams: the kitchen holds the recipes and ingredients (Model), the dining room presents the plated meal to the guest (View), and the waiter takes your order to the kitchen and brings the dish back out (Controller). You can redecorate the dining room without rewriting a single recipe.
- **Core Payoff:** Keeps data rules, visual screens, and user-input handling cleanly separated (Model-View-Controller) so changing how an app *looks* doesn't accidentally break how it *works*.
- **Not to be confused with:** **Facade** — a **Facade** puts a simple front door over a complicated library, while MVC is a whole-app layout that divides every feature into three distinct roles: data, display, and traffic control.

## Unit of Work

- **3-Word Hook:** Batching related changes
- **Analogy:** Like filling a shopping cart online and clicking "Pay" once at checkout instead of running your credit card separately for every single item you toss in. Everything you added, edited, or removed is tracked together, and if payment fails, the whole order cancels cleanly instead of leaving you with half a purchase.
- **Core Payoff:** Tracks every insert, update, and delete during a task and saves them to the database in one all-or-nothing transaction, preventing half-finished data and cutting down extra database trips.
- **Not to be confused with:** **Repository** — a **Repository** handles *finding and saving* one type of record (like Users or Orders), while Unit of Work coordinates changes across *multiple* repositories so they all succeed or roll back together.

## Specification

- **3-Word Hook:** Combining reusable rules
- **Analogy:** Like snapping together search filters on a shopping site—"Under $50," "In Stock," and "4+ Stars"—to build any custom rule you want on the spot. Each small filter is written once and can be mixed with `AND`, `OR`, or `NOT` in endless combinations.
- **Core Payoff:** Turns scattered `if` conditions into small, named, testable rule blocks that you can reuse across validation, filtering, and database searches without repeating yourself.
- **Not to be confused with:** **Strategy** — a **Strategy** swaps out *how to perform an action* (like sorting or paying), while a Specification specifically asks a *yes-or-no question* ("does this item match the rule?") and is built to combine multiple rules together.

## Null Object

- **3-Word Hook:** Replacing null safely
- **Analogy:** Like giving a hotel guest a dummy "Do Nothing" remote control in a room with no TV instead of leaving bare exposed wires that shock anyone who reaches for it. Pressing buttons doesn't crash anything—it simply does nothing quietly and safely.
- **Core Payoff:** Eliminates repetitive `if (x != null)` checks scattered across your code by returning a harmless, working default object—like an empty list or a silent logger—whenever something is missing.
- **Not to be confused with:** **Optional** — **Optional** is a visible wrapper box that *forces* the caller to check whether a value is inside, while a Null Object hides the absence completely behind a normal object that quietly does nothing.

## Object Pool

- **3-Word Hook:** Reusing expensive objects
- **Analogy:** Like a bike-share station in a city: instead of manufacturing a brand-new bicycle every time someone needs a 10-minute ride and throwing it away afterward, riders check out a ready-made bike from the rack and dock it back for the next person.
- **Core Payoff:** Boosts speed and prevents memory spikes when creating objects is slow or heavy—like database connections, network sockets, or game particles—by recycling a fixed pool of ready-made instances.
- **Not to be confused with:** **Flyweight** — **Flyweight** shares the *same* unchangeable data among many users at the exact same time, while an Object Pool lends out an exclusive object to one borrower at a time and recycles it once returned.

## Producer-Consumer

- **3-Word Hook:** Queuing work handoffs
- **Analogy:** Like the pass-through counter between a restaurant's chefs and waiters: chefs cook dishes as fast as they can and set them on the counter (producers), while waiters grab plates and serve tables at their own pace (consumers)—neither team has to freeze and wait directly on the other.
- **Core Payoff:** Lets fast work-creators and slower work-processors run smoothly in parallel at their own speeds by putting a safe waiting queue between them.
- **Not to be confused with:** **Observer** — **Observer** broadcasts the *same* notification copy to every listener at once, while Producer-Consumer puts tasks into a shared queue where each task is picked up and processed by just *one* worker.
