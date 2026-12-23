---
name: add-concept
description: Add a new concept to the personal 3-word hook and analogy dictionary
---

Add a new concept to the personal dictionary by following these steps in order:

1. **Identify Inputs:**
   - Determine the **Concept Name** and **Target Domain File** (e.g., `ai/core-concepts.md` or `computer-science/algorithms.md`) from the user's message.
   - If either is missing, ask the user before proceeding.

2. **Read Existing Context:**
   - Read `README.md` (if present) and the target domain Markdown file to check the existing formatting, tone, and summary table columns.
   - Check if the concept already exists in the file so you do not create a duplicate.

3. **Draft the Entry (Do Not Write Yet):**
   - Write in plain, everyday English accessible to teens and complete beginners (avoid unexplained jargon without sounding childish).
   - Propose a draft entry in chat using this exact format:
     - **3-Word Hook:** Functional, scalable across edge cases (avoid listing parts).
     - **Analogy:** 1–2 sentences mapping the core mechanism to a concrete, everyday situation.
     - **Core Payoff:** 1 sentence on what this unlocks (for failure modes or anti-patterns, frame it around what recognizing the concept enables).
     - **Not to be confused with:** Closest neighboring concept + 1-line distinction.
   - Also draft the single new row for the domain file's top summary table.

4. **Pause for User Confirmation:**
   - Stop and ask the user to approve the draft or rewrite the 3-word hook and analogy in their own words. Do not modify any files until the user confirms.

5. **Update the Domain File and README:**
   - Once approved, insert the new row into the summary table at the top of the target domain file.
   - Append the full entry block to the bottom of the target domain file, preserving clean Markdown spacing.
   - Update the `Domains` table in `README.md` to include the new concept (and add a new domain row if a new domain file was created).
   - Show the user a concise summary of the updated files and entry.
