---
name: add-concept
description: Add a new concept to the personal 3-word hook and analogy dictionary
---

---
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
   - Propose a draft entry in chat using this exact format:
     - **Mental Image:** 2–4 words naming one instantly picturable object or micro-scene that triggers the mechanism and stays visually distinct from neighboring concepts.
     - **3-Word Hook:** Functional, scalable across edge cases (avoid listing parts).
     - **Analogy:** 1–2 sentences mapping the core mechanism to a concrete, everyday situation built directly from the mental image.
     - **Core Payoff:** 1 sentence on what this unlocks.
     - **Not to be confused with:** Closest neighboring concept + 1-line distinction.
   - Also draft the single new row (`Concept | Mental Image | 3-Word Hook`) for the domain file's top summary table.

4. **Pause for User Confirmation:**
   - Stop and ask the user to approve the draft or swap the mental image, 3-word hook, and analogy for whatever fires fastest from their own memory. Do not modify any files until the user confirms.

5. **Update the Domain File:**
   - Once approved, insert the new row into the summary table at the top of the target domain file.
   - Append the full entry block to the bottom of the target domain file, preserving clean Markdown spacing.
   - Show the user a concise summary of the updated file path and entry.
