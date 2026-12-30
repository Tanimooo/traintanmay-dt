# Conversational narration

Each `narration/<id>.json` replaces the spoken lines of a module: `{"<scene index>": ["beat 1", "beat 2", ...], ...}`. Cover every scene, including "0" (the title). The pictures do not change.

**Goal:** it should sound like a good teacher talking a student through the diagram, not like someone reading slides.

Example, before: "Granules drop from the hopper, and a screw drags them along."
After: "So, have a look at the hopper on the left. That's where the plastic granules go in, and as the screw turns, it drags them along the barrel."

How to write it
- Contractions everywhere (it's, that's, you'll, don't). Talk to "you". Explain why, and link one idea to the next (so, because, which means, but).
- Mix sentence lengths. Let some run to 20 or 25 words. Avoid runs of clipped fragments.
- A light touch: at most one aside per scene, no jokes that need a wink, no hype, no exclamation marks. Vary your openings; "So", "Now", "Okay" and "Right" are fine, but not every time. Do not repeat the same catchphrase ("here's the clever bit", "have a look") within a module.
- Point at the picture when it helps, but only say left, right, colours or positions that you have checked in the drawing.
- Commas and full stops control the breathing. No dashes, brackets, semicolons, colons or ellipses.

Fixed rules
- Exactly the same number of lines per scene, and line n must cover the same thing as the original line n, because the drawing changes on it. Say the thing that appears near the start of its line.
- Every line must end a sentence (full stop or question mark), and be one or more whole sentences.
- Do not add facts, numbers, dates or claims, or drop any that matter. If an original fact looks wrong, keep it and report it.
- Question scenes: line 1 is the question, read by a second voice. Keep it word for word as it is. The model answer lines must still say what is on screen, in the same order, but as natural speech ("First, ..., which means ..."). Keep them close to the current length. Last line, if there is a tip: friendly.
- Spell out units, symbols and numbers as the originals do (millimetres, per cent, "A B S"). British spelling. Keep any odd spellings that are there for pronunciation.
- Length: about 1.25 times the original words for the whole module. Not over 1.35. Put the extra words into explanations, not questions.
