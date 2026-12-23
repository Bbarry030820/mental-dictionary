# AI Core Concepts

## Summary

| Concept | 3-Word Hook | Analogy Anchor |
| --- | --- | --- |
| [Attention](#attention) | Dynamic context weighting | Stage spotlight tracking relevant actors |
| [Embeddings](#embeddings) | Meaning as coordinates | Library shelves organized by idea proximity |
| [RAG](#rag) | Lookup external knowledge | Open-book exam lookup before answering |
| [MCP](#mcp) | Universal integration interface | USB-C plug standard for AI apps |
| [Skills](#skills) | On-demand specialist playbook | Generalist cook pulling a specialist chef's recipe card per order |
| [Harness](#harness) | Runs, guides, constrains | Flight cockpit wrapped around a jet engine |
| [Fine-Tuning](#fine-tuning) | Trained model specialization | Medical graduate completing a surgical residency |
| [Grounding](#grounding) | Tied to reality | Journalist tying every claim to a checkable primary source |
| [Sandbox](#sandbox) | Isolated execution environment | Sealed lab glovebox containing volatile experiments |
| [Inference](#inference) | Trained models predict | Concert pianist performing on stage after months of rehearsal |
| [Hallucination](#hallucination) | Confident plausible invention | Improv actor inventing realistic details about an unread book |

---

## Attention

- **3-Word Hook:** Dynamic context weighting
- **Analogy:** Like a stage spotlight operator who dynamically brightens whichever background actors explain the lead's current line. Even if a crucial clue appeared scenes earlier across the stage, the spotlight locks directly onto it instead of scanning every actor one by one.
- **Core Payoff:** Lets a model resolve ambiguity and connect distant pieces of context directly in parallel.
- **Not to be confused with:** **Context Window** — the context window is the total amount of input a model can hold at once, whereas attention is the mechanism that decides which parts inside it actually matter right now.

## Embeddings

- **3-Word Hook:** Meaning as coordinates
- **Analogy:** Like arranging every book in a vast library on a multi-floor map where books about similar ideas sit on neighboring shelves regardless of their exact title words. To find related material, you check nearby coordinates rather than matching exact spellings.
- **Core Payoff:** Turns fuzzy semantic similarity into fast, measurable geometric distance across text, images, code, or audio.
- **Not to be confused with:** **Tokens** — tokens are the discrete IDs used to slice input into pieces, whereas embeddings are the dense coordinate vectors that encode what those pieces mean in relation to one another.

## RAG

- **3-Word Hook:** Lookup external knowledge
- **Analogy:** Like taking an open-book exam where you look up the exact relevant pages before writing each answer instead of relying purely on memory. Your reasoning ability stays the same, but your facts come directly from verified reference material in front of you.
- **Core Payoff:** Keeps model outputs accurate, current, and traceable to private or changing sources without retraining the model's weights.
- **Not to be confused with:** **Fine-Tuning** — fine-tuning permanently updates a model's weights to reshape its behavior or internalized knowledge, whereas RAG leaves the weights untouched and supplies relevant reference material at query time.

## MCP

- **3-Word Hook:** Universal integration interface
- **Analogy:** Like USB-C for AI apps: instead of wiring a custom cable between every model and every external app or database, both sides speak one shared plug standard. Any compliant client can immediately discover and use any compliant server's tools, data, or prompts.
- **Core Payoff:** Eliminates bespoke one-off glue code so AI applications and external integrations compose cleanly across ecosystems.
- **Not to be confused with:** **Tool Calling** — tool calling is a model's ability to emit structured function requests, whereas MCP is the open protocol that standardizes how external tools, data resources, and prompts are exposed and discovered across clients and servers.

## Skills

- **3-Word Hook:** On-demand specialist playbook
- **Analogy:** Like a generalist line cook who scans a short menu and pulls a specialist chef's recipe card only when that dish is ordered—complete with prep steps, plating standards, and hard-won shortcuts. The cook doesn't memorize every specialty upfront; they borrow the specialist's playbook the moment the order hits the kitchen.
- **Core Payoff:** Bottles domain-expert workflows so a generalist agent executes specialized tasks reliably without permanently bloating its base prompt.
- **Not to be confused with:** **MCP** — MCP gives the kitchen its appliances and ingredients (*what* it can access), whereas Skills are the specialist recipe cards (*how* to make the dish well).

## Harness

- **3-Word Hook:** Runs, guides, constrains
- **Analogy:** Like a flight cockpit and autopilot system built around a jet engine: the engine generates raw thrust, while the cockpit manages fuel, instruments, safety limits, navigation loops, and recovery when turbulence hits. Without it, you only have raw power in isolation; with it, you can reliably fly from takeoff to landing.
- **Core Payoff:** Turns a raw, stateless model into a reliable, steerable agent by managing its execution loop, context, state, permissions, and verification.
- **Not to be confused with:** **Model** — the model is the reasoning engine that predicts the next output given context, whereas the harness is the surrounding software system that orchestrates prompts, tools, memory, sandboxing, and feedback loops around that model.

## Fine-Tuning

- **3-Word Hook:** Trained model specialization
- **Analogy:** Like sending a broadly educated medical graduate through a surgical residency so specialized habits become second nature. Instead of reading reminders off a clipboard before every incision, the doctor acts on internalized instincts shaped by targeted practice.
- **Core Payoff:** Adapts a pretrained model's default behavior, style, or domain fluency directly into its learned parameters for faster, more consistent specialized performance.
- **Not to be confused with:** **RAG** — RAG leaves the model unchanged and injects external reference material at query time, whereas fine-tuning runs additional training to bake specialized behavior or domain patterns directly into the model itself.

## Grounding

- **3-Word Hook:** Tied to reality
- **Analogy:** Like a journalist who ties every claim in a story to a primary document, photo, or direct quote instead of writing from memory. No matter how smoothly the draft reads, every statement stays tethered to something real and checkable.
- **Core Payoff:** Keeps a model's outputs or symbols tethered to verifiable evidence and real-world perception, cutting hallucinations and making results auditable.
- **Not to be confused with:** **RAG** — RAG is one specific retrieval method (*looking up* external documents), whereas grounding is the broader goal of anchoring outputs to verifiable reality—whether via RAG, web search, tool outputs, or visual and sensor input.

## Sandbox

- **3-Word Hook:** Isolated execution environment
- **Analogy:** Like a sealed lab glovebox where a scientist can freely mix and test volatile chemicals through built-in gloves. Even if an experiment sparks or spills inside, the glass barrier keeps the rest of the lab completely untouched.
- **Core Payoff:** Lets an agent or program run code, commands, and untrusted inputs freely while capping the blast radius if something breaks or misbehaves.
- **Not to be confused with:** **Harness** — the harness runs, guides, and constrains the agent's overall loop, whereas the sandbox is the isolated containment boundary where individual actions actually execute safely.

## Inference

- **3-Word Hook:** Trained models predict
- **Analogy:** Like a concert pianist performing on stage after months of rehearsal. Rehearsal is where skill gets built; the performance is simply putting those already-learned reflexes to work on the sheet music in front of them.
- **Core Payoff:** Turns a static, trained model into useful outputs—answers, predictions, classifications, or media—whenever new inputs arrive.
- **Not to be confused with:** **Training** (and **Fine-Tuning**) — training updates a model's weights so it learns new patterns, whereas inference keeps the weights frozen and runs the model forward to produce outputs.

## Hallucination

- **3-Word Hook:** Confident plausible invention
- **Analogy:** Like an improv actor asked about a book they never read who seamlessly invents realistic plot twists, character names, and quotes without breaking stride. The delivery sounds completely authoritative because they're optimizing for what fits the scene, not what actually exists.
- **Core Payoff:** Recognizing it changes how you build with AI—treating fluent output as an untrusted draft until verified through grounding, tools, or evals.
- **Not to be confused with:** **Lying** — lying means knowing the truth and choosing to deceive, whereas a hallucinating model has no intent; it simply predicts the most plausible pattern even when it isn't tied to reality.
