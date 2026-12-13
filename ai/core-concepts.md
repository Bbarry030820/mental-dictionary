# AI Core Concepts

## Summary

| Concept | 3-Word Hook | Analogy Anchor |
| --- | --- | --- |
| [Attention](#attention) | Dynamic context weighting | Stage spotlight tracking relevant actors |
| [Embeddings](#embeddings) | Meaning as coordinates | Library shelves organized by idea proximity |
| [RAG](#rag) | External knowledge grounding | Open-book exam lookup before answering |
| [MCP](#mcp) | Universal integration interface | USB-C plug standard for AI apps |
| [Skills](#skills) | Modular procedural expertise | Field manuals pulled off the shelf on demand |
| [Harness](#harness) | Controlled execution runtime | Flight cockpit wrapped around a jet engine |
| [Fine-Tuning](#fine-tuning) | Trained model specialization | Medical graduate completing a surgical residency |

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

- **3-Word Hook:** External knowledge grounding
- **Analogy:** Like taking an open-book exam where you look up the exact relevant pages before writing each answer instead of relying purely on memory. Your reasoning ability stays the same, but your facts come directly from verified reference material in front of you.
- **Core Payoff:** Keeps model outputs accurate, current, and traceable to private or changing sources without retraining the model's weights.
- **Not to be confused with:** **Fine-Tuning** — fine-tuning permanently updates a model's weights to reshape its behavior or internalized knowledge, whereas RAG leaves the weights untouched and supplies relevant reference material at query time.

## MCP

- **3-Word Hook:** Universal integration interface
- **Analogy:** Like USB-C for AI apps: instead of wiring a custom cable between every model and every external app or database, both sides speak one shared plug standard. Any compliant client can immediately discover and use any compliant server's tools, data, or prompts.
- **Core Payoff:** Eliminates bespoke one-off glue code so AI applications and external integrations compose cleanly across ecosystems.
- **Not to be confused with:** **Tool Calling** — tool calling is a model's ability to emit structured function requests, whereas MCP is the open protocol that standardizes how external tools, data resources, and prompts are exposed and discovered across clients and servers.

## Skills

- **3-Word Hook:** Modular procedural expertise
- **Analogy:** Like specialized field manuals a generalist technician pulls off the shelf only when a specific job arises—complete with checklists, conventions, and helper scripts. You do not retrain the technician or force them to memorize every manual upfront; they simply load the right playbook when the task calls for it.
- **Core Payoff:** Packages repeatable domain workflows so an agent performs specialized tasks reliably without permanently bloating its base prompt.
- **Not to be confused with:** **MCP** — MCP connects an agent to external tools and data (*what* it can access), whereas Skills teach the agent the domain procedures and judgment for using those capabilities well (*how* to do the job).

## Harness

- **3-Word Hook:** Controlled execution runtime
- **Analogy:** Like a flight cockpit and autopilot system built around a jet engine: the engine generates raw thrust, while the cockpit manages fuel, instruments, safety limits, navigation loops, and recovery when turbulence hits. Without it, you only have raw power in isolation; with it, you can reliably fly from takeoff to landing.
- **Core Payoff:** Turns a raw, stateless model into a reliable, steerable agent by managing its execution loop, context, state, permissions, and verification.
- **Not to be confused with:** **Model** — the model is the reasoning engine that predicts the next output given context, whereas the harness is the surrounding software system that orchestrates prompts, tools, memory, sandboxing, and feedback loops around that model.

## Fine-Tuning

- **3-Word Hook:** Trained model specialization
- **Analogy:** Like sending a broadly educated medical graduate through a surgical residency so specialized habits become second nature. Instead of reading reminders off a clipboard before every incision, the doctor acts on internalized instincts shaped by targeted practice.
- **Core Payoff:** Adapts a pretrained model's default behavior, style, or domain fluency directly into its learned parameters for faster, more consistent specialized performance.
- **Not to be confused with:** **RAG** — RAG leaves the model unchanged and injects external reference material at query time, whereas fine-tuning runs additional training to bake specialized behavior or domain patterns directly into the model itself.
