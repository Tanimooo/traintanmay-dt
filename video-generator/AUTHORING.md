# Authoring a module (`modules/mNN.mjs`)

Copy the imports from `modules/demo.mjs`; that file is a working example of every scene type.
`export default {num, title, badge?, chips:[4-7 short], intro:'spoken', scenes:[...]}`. The title scene is added for you.

    node scripts/build.mjs m01 --mute && node scripts/gate.mjs m01      # fast layout loop, no voice
    node scripts/gate.mjs m01 --scenes 4,5                              # re-check some scenes after a build
Gate must say PASS. Then READ the contact sheets `runs/m01/shots/sheetNN.png` (all of them): the gate cannot see an
ugly or wrong drawing. Do NOT run build without --mute, do NOT render, do NOT edit template/, lib/ or scripts/ (report bugs instead).

## Narration
- Every scene has `say`: array of beats (strings, or `{say, hold:0.6}`), 1 to 2 short sentences each. Beat n reveals everything marked beat n.
- Punchy British English teacher voice, zero filler, no "in this video". Say WHY (point, because, so what). Never read the screen word for word.
- Spell units and symbols: "millimetres", "ninety degrees", "per cent", "pounds". The build rejects symbols. Acronyms: C A D is read badly from "CAD"? No: "CAD" is fine as a word; write letter names with spaces ("P V C", "A B S", "G R P", "T Q M") where people say letters. Avoid ambiguous "lead", "live", "read", "close".
- Keep each beat under about 12 seconds (30 words). Something must change on screen every beat.

## Scene types (stage 1920x1080; all fields text unless noted)
- `section` {ref:'1.3', title, sub, say:'one line'}: divider for each spec sub-topic
- `diagram` {kicker, title, svg, points?:[{h,t,tip?,b?}], say}: svg canvas is `svg(1130,806,...)` with points, `svg(1800,806,...)` without. Max 4 points, t up to ~90 chars.
- `cards` {cards:[{h,t,eg?,svg?,b?}], cols?}: 2 to 8. svg icons should be `svg(300,190,...)`
- `table` {head, rows:[[..]] or [{cells,b}], widths?:[%]}: max ~8 one-line rows
- `flow` {steps:[{h,t,svg?,b?}]}: 3 to 6 steps
- `question` {command, marks, q, options?, svg?, think?, model:[{t,mark,say?}], tip?, tipSay?, say?}: read out by a second voice, then an automatic
  countdown with PAUSE AND ANSWER, then the model answer one mark point at a time. `say` defaults to q, model `say` defaults to t. With `svg` use `svg(1000,520,...)`, or less height for long questions. More than 5 model points goes to two columns.
- `recap` {title, cards}: same as cards, end of module.
`**bold**` works in points, cards, tables, q and model text. Titles are one line: max ~48 characters.
Default beat for the i-th point/card/row/step is i+1; use `b` to change (`b:'2+0.5'` = half a second after beat 2 begins).

## SVG animation attributes (on `<g>` or any shape; helpers take `attr`)
- `data-b="2"` reveal at beat 2 (`data-b="0"` or none: there from the start). `data-fx="up|fade|pop|left|right|draw"`; `draw` strokes the lines on (stroke-only shapes)
- `data-out="3"` disappear. `data-hi="2;4"` pulse
- `data-move="2:dx,dy,seconds;3:dx,dy"` (absolute offset from original), `data-rot="2:deg,cx,cy,sec"`, `data-scale="2:sx,sy,ox,oy,sec"`, `data-fill="2:#hex"`, `data-morph="2:PATH"` (same command structure)
- `data-spin="degPerSec,cx,cy"` and `data-dash="pxPerSec"` (with stroke-dasharray, for flow) run all scene. They slow rendering: at most 3 scenes per module.
Rules: an animated element must not have its own `transform` (wrap it). One of move/rot/scale/spin per element; nest groups to combine. If it also has data-b use data-fx="fade". Ids in `<defs>` must be unique across the module (prefix `s12-`).
Hidden text still needs room: two labels in one place are only OK if one has data-out before the other arrives.
Helpers in `lib/draw.mjs`: text, box, arrow, label (callout), iso + isoBox (3D cuboids), cyl, ball, chain, gear, hatch, axes, shade, C colours. Put your own helpers in your module.
Draw order for isoBox: far to near, low to high.

## Quality bar
- Diagrams must be technically correct and actually explain the mechanism: moving parts move, molten material flows, sections are hatched. Text on screen is short labels. Not a slideshow of cards: at least half of non-question scenes must be `diagram` (or flow/cards with real svg icons).
- Colour meaning: cyan structure, amber heat/force/emphasis, green good/correct, red problem/hazard, violet second material.
- Labels 26px+ (minimum 24). Leave margins. Leader lines must touch the thing they name and must not cross text.
- Questions: ORIGINAL exam-style, spread evenly (about one every 90 seconds), mixed command words and marks, at least one extended (9 or 12 marks: give 6-9 indicative points plus a conclusion for Evaluate; tip says it is levels marked). Model answers follow Edexcel marking: "explain" 2 = point+link, 3 = point+2 links. Mark tags: '1' per point; for levels questions use short tags such as 'Point', 'Link', 'Judge'. Calculation questions show each line of working.
- Cover EVERY item in the SPEC lines of your source file by name. Facts must agree with the source; if the source looks wrong, verify on the web and report it.
