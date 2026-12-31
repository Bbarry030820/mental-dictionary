# AI Core Concepts

## Summary

| Concept | 3-Word Hook | Analogy Anchor |
| --- | --- | --- |
| [Attention](#attention) | Weighing what matters | Stage spotlight jumping to the actor with the key clue |
| [Embeddings](#embeddings) | Meaning as coordinates | Library map where similar ideas sit on neighboring shelves |
| [RAG](#rag) | Lookup external knowledge | Open-book test where you check real pages before answering |
| [MCP](#mcp) | Universal connection standard | USB-C plug standard for AI apps |
| [Skills](#skills) | On-demand specialist playbook | Everyday cook pulling a specialist chef's recipe card per order |
| [Harness](#harness) | Runs, guides, limits | Flight cockpit and safety controls wrapped around a jet engine |
| [Fine-Tuning](#fine-tuning) | Extra specialist training | Doctor completing extra training to become a heart surgeon |
| [Grounding](#grounding) | Tied to reality | Journalist backing up every claim with real, checkable proof |
| [Sandbox](#sandbox) | Safe isolated workspace | Sealed science-lab glovebox for testing risky ingredients |
| [Inference](#inference) | Running trained AI | Pianist performing on stage after months of practice |
| [Hallucination](#hallucination) | Confidently inventing facts | Improv actor smoothly making up details about an unread book |
| [Governance](#governance) | Accountable system oversight | Aviation safety board setting rules, approvals, and accountability for planes |

---

## Attention

- **3-Word Hook:** Weighing what matters
- **Analogy:** Like a stage spotlight operator who brightens whichever background actors help explain what the lead actor just said. Even if an important clue showed up three scenes ago across the stage, the spotlight jumps straight to it instead of checking every actor one by one.
- **Core Payoff:** Helps an AI figure out what a word or detail really means by connecting it directly to the right clues anywhere else in the message—all at once.
- **Not to be confused with:** **Context Window** — the context window is how much total text or information an AI can hold in its head at once, while attention is how it decides which pieces inside it actually matter right now.

## Embeddings

- **3-Word Hook:** Meaning as coordinates
- **Analogy:** Like placing every book in a giant library on a map where books about similar ideas sit right next to each other, even if their titles use totally different words. To find related ideas, you just check nearby spots on the map instead of matching exact spellings.
- **Core Payoff:** Lets computers measure how similar two ideas are—whether they're words, pictures, code, or sounds—simply by checking how close their map coordinates are.
- **Not to be confused with:** **Tokens** — tokens are the small numbered chunks an AI chops text into (like Lego bricks), while embeddings are the map coordinates that capture what those pieces actually mean.

## RAG

- **3-Word Hook:** Lookup external knowledge
- **Analogy:** Like taking an open-book test where you flip to the exact right pages before answering each question instead of guessing from memory. Your brain still writes the answer, but your facts come straight from real pages sitting right in front of you.
- **Core Payoff:** Keeps an AI's answers accurate, up to date, and backed by private or changing documents—without having to retrain the AI from scratch.
- **Not to be confused with:** **Fine-Tuning** — fine-tuning retrains the AI so new habits and knowledge become part of its memory, while RAG leaves the AI as-is and hands it helpful reference notes right when you ask a question.

## MCP

- **3-Word Hook:** Universal connection standard
- **Analogy:** Like USB-C for AI apps: instead of building a custom adapter between every AI and every app or database, both sides use one shared plug standard. Once an AI app speaks MCP, it can plug straight into any MCP-ready tool, file system, or service.
- **Core Payoff:** Saves developers from rebuilding custom connections from scratch, so AI tools and everyday apps can plug into each other easily.
- **Not to be confused with:** **Tool Calling** — tool calling is an AI's ability to ask a computer to run a specific action (like checking the weather), while MCP is the shared plug standard that lets any AI discover and connect to outside tools and data.

## Skills

- **3-Word Hook:** On-demand specialist playbook
- **Analogy:** Like an everyday cook who glances at an order and grabs a specialist chef's recipe card only when someone orders that dish—complete with prep steps, timing tips, and plating tricks. The cook doesn't memorize every specialty ahead of time; they pull out the exact playbook the moment it's needed.
- **Core Payoff:** Packages expert step-by-step instructions so an AI can nail tricky tasks reliably without cramming every rule into its instructions all the time.
- **Not to be confused with:** **MCP** — MCP gives the kitchen its tools and ingredients (*what* the AI can reach), while Skills are the recipe cards (*how* to do the job well).

## Harness

- **3-Word Hook:** Runs, guides, limits
- **Analogy:** Like the cockpit and safety controls built around a jet engine: the engine gives raw power, while the cockpit manages fuel, maps, speed limits, and course corrections when things get bumpy. Without it, you just have raw power sitting on the runway; with it, you can actually fly from takeoff to landing.
- **Core Payoff:** Turns a raw AI brain into a reliable helper by managing its step-by-step actions, memory, safety rules, and error checks.
- **Not to be confused with:** **Model** — the model is the AI brain that generates the next response, while the harness is the surrounding software that feeds it context, connects its tools, enforces safety rules, and keeps it on track.

## Fine-Tuning

- **3-Word Hook:** Extra specialist training
- **Analogy:** Like a doctor who already finished medical school going through extra training to become a heart surgeon. Instead of checking a handbook before every move, the doctor builds specialized instincts through focused practice.
- **Core Payoff:** Builds a specific style, tone, or specialty straight into an existing AI so it handles that kind of work faster and more consistently.
- **Not to be confused with:** **RAG** — RAG leaves the AI unchanged and hands it reference notes at question time, while fine-tuning gives the AI extra training so those new habits become built in.

## Grounding

- **3-Word Hook:** Tied to reality
- **Analogy:** Like a journalist who backs up every claim in an article with a real document, photo, or direct quote instead of writing from memory. No matter how smooth the story sounds, every fact stays tied to proof you can actually check.
- **Core Payoff:** Keeps an AI's answers anchored to real, checkable facts—cutting down made-up claims and making it easy to verify where an answer came from.
- **Not to be confused with:** **RAG** — RAG is one specific technique (*looking up* outside documents), while grounding is the bigger goal of tying answers to real-world proof—whether through RAG, web search, calculators, or live camera and sensor data.

## Sandbox

- **3-Word Hook:** Safe isolated workspace
- **Analogy:** Like a sealed science-lab glovebox where a chemist mixes risky ingredients through built-in rubber gloves. Even if something sparks or spills inside, the glass wall keeps the rest of the lab completely safe.
- **Core Payoff:** Lets a program or AI run code and test untrusted files freely while containing the damage if something crashes or goes wrong.
- **Not to be confused with:** **Harness** — the harness runs, guides, and limits the AI's overall plan, while the sandbox is the locked room where risky actions safely take place.

## Inference

- **3-Word Hook:** Running trained AI
- **Analogy:** Like a pianist performing on stage after months of practice. Practice is where they learned how to play; the concert is simply using those already-learned skills to play the music in front of them.
- **Core Payoff:** Turns a finished AI into something useful—generating answers, translations, images, or predictions whenever you give it a new input.
- **Not to be confused with:** **Training** (and **Fine-Tuning**) — training is practice time when the AI actually learns and changes, while inference is showtime when it stays locked and uses what it already learned to answer you.

## Hallucination

- **3-Word Hook:** Confidently inventing facts
- **Analogy:** Like an improv actor asked about a book they never read who smoothly makes up believable plot twists, character names, and quotes without pausing. They sound 100% sure because their goal is to keep the scene flowing smoothly, not to check what's actually true.
- **Core Payoff:** Knowing this happens changes how you use AI—you treat smooth, confident answers as a rough draft until you double-check them with real sources, tools, or tests.
- **Not to be confused with:** **Lying** — lying means knowing the truth and choosing to hide it on purpose, while a hallucinating AI has no intention to trick you; it is just guessing the most natural-sounding words even when they aren't true.

## Governance

- **3-Word Hook:** Accountable system oversight
- **Analogy:** Like an aviation safety board that sets safety standards, assigns who is legally responsible for each plane, requires flight-recorder logs, and can ground a fleet if risks appear. It doesn't fly the plane itself—it sets the rules, approvals, and accountability that make flying trustworthy at scale.
- **Core Payoff:** Lets teams use AI responsibly at scale by turning big ideas about safety and fairness into clear ownership, checkable decisions, and repeatable risk checks.
- **Not to be confused with:** **Guardrails** — guardrails are the automatic safety filters that block bad inputs or outputs in the moment, while governance is the bigger system of rules, owners, approvals, and audits that decides which safety checks exist and who is responsible for them.
