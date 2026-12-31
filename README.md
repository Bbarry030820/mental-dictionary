# Mental Dictionary

A personal reference library for complex concepts distilled into **mental images**, **3-word hooks**, and **concrete analogies**—built for rapid recall and clear mental boundaries.

## Entry Format

Every concept entry follows the same five-part structure, ordered for recall:

- **Mental Image:** 2–4 words naming one instantly picturable object or micro-scene that triggers the concept and naturally unpacks the hook.
- **3-Word Hook:** Functional and scalable across edge cases (describes what the concept *does*, never a list of parts).
- **Analogy:** 1–2 sentences mapping the core mechanism to a concrete, everyday situation built directly from the mental image.
- **Core Payoff:** 1 sentence on what the concept unlocks.
- **Not to be confused with:** The closest neighboring concept plus a 1-line distinction.

## Conventions

1. Keep every mental image concrete, 2–4 words, aligned 1-to-1 with the analogy, and visually distinct from the concept in **Not to be confused with**.
2. Keep every 3-word hook strictly three words and resilient to edge cases.
3. Maintain a summary table (`Concept | Mental Image | 3-Word Hook`) at the top of every domain file and update it whenever a concept is added or edited.

## Domains

| Domain | File | Concepts |
| --- | --- | --- |
| AI | [ai/core-concepts.md](ai/core-concepts.md) | Attention, Embeddings, RAG, MCP, Skills, Harness, Fine-Tuning, Grounding, Sandbox, Inference, Hallucination, Governance |
| Computer Science | [computer-science/core-concepts.md](computer-science/core-concepts.md) | Recursion, Hashing, Big-O Notation, Caching, Concurrency |
| Java | [java/core-concepts.md](java/core-concepts.md) | JVM, Bytecode, Garbage Collection, Interface, Generics, Streams, Checked Exceptions |

## Search Interface

Run the local server to search concepts directly from your Markdown files in the browser:

```sh
python3 serve.py --open
```

The page reads every domain `.md` file automatically (and also works on any static host such as GitHub Pages by reading the `Domains` table above).
