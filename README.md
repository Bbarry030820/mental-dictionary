# Mental Dictionary

A personal reference library for complex concepts distilled into **3-word hooks** and **concrete analogies**—built for rapid recall and clear mental boundaries.

## Entry Format

Every concept entry follows the same four-part structure:

- **3-Word Hook:** Functional and scalable across edge cases (describes what the concept *does*, never a list of parts).
- **Analogy:** 1–2 sentences mapping the core mechanism to a concrete, everyday situation.
- **Core Payoff:** 1 sentence on what the concept unlocks.
- **Not to be confused with:** The closest neighboring concept plus a 1-line distinction.

## Conventions

1. Keep every 3-word hook strictly three words and resilient to edge cases.
2. Write in plain, everyday English accessible to teens and complete beginners—no unexplained jargon, and no talking down.
3. Maintain a summary table at the top of every domain file (and the `Domains` table below) whenever a concept is added or edited.

## Domains

| Domain | File | Concepts |
| --- | --- | --- |
| AI | [ai/core-concepts.md](ai/core-concepts.md) | Attention, Embeddings, RAG, MCP, Skills, Harness, Fine-Tuning, Grounding, Sandbox, Inference, Hallucination, Governance |
| Computer Science | [computer-science/core-concepts.md](computer-science/core-concepts.md) | Recursion, Hashing, Big-O Notation, Caching, Concurrency, Future and Promise, Lazy Loading, Actor Model |
| Java | [java/core-concepts.md](java/core-concepts.md) | JVM, Class, Object, Encapsulation, Inheritance, Polymorphism, Interface, Exception, Garbage Collection, Generics, Abstract Class, Constructor, Static, Package, Collections, Lambda, Stream, Optional, Thread, Annotation, Bytecode, Primitive Type, Final, Enum, Record, Immutability, String Pool, Overloading, Overriding, Synchronization |
| Design Patterns | [design-patterns/core-concepts.md](design-patterns/core-concepts.md) | Singleton, Factory Method, Builder, Adapter, Decorator, Facade, Proxy, Observer, Strategy, Template Method, Abstract Factory, Prototype, Bridge, Composite, Flyweight, Chain of Responsibility, Command, Interpreter, Iterator, Mediator, Memento, State, Visitor, Dependency Injection, Repository, DTO, MVC, Unit of Work, Specification, Null Object, Object Pool, Producer-Consumer |
| System Design | [system-design/core-concepts.md](system-design/core-concepts.md) | Circuit Breaker, Retry with Backoff, Bulkhead, API Gateway, Pub-Sub, Cache-Aside, Outbox, CQRS, Saga, Rate Limiter, Event Sourcing, Strangler Fig, Backend for Frontend, Layered Architecture, Hexagonal Architecture |

## Search Interface

Run the local server to search concepts directly from your Markdown files in the browser:

```sh
python3 serve.py --open
```

The page reads every domain `.md` file automatically (and also works on any static host such as GitHub Pages by reading the `Domains` table above).
