# Brief: redo narration and hunt visual glitches (working dir /home/user/traintanmay-dt/video-generator)

You own only the modules named in your prompt: `narration/<id>.json` (create) and `modules/<id>.mjs` (visual fixes only). Do not touch lib/, scripts/, template/ or other modules; report problems there instead. Do not commit, do not run a build without `--mute`, do not render, do not start agents.

1. Read `narration/STYLE.md`. Run `node scripts/script.mjs <id>` for all lines and on-screen text.
2. Look at every contact sheet in `runs/<id>/played/sheet*.png` (8 frames each: one per step, exactly as the renderer plays it, "sN beat M"). Do this both to know what the picture shows and to hunt for glitches:
   parts that did not move, moved wrongly or are left behind; labels or pointers aimed at the wrong thing; shapes overlapping, clipped or floating; arrows the wrong way; things drawn over text; something shown that contradicts the narration or the physics; text cut off; content that never appears by a scene's last step; big empty panels at the end of a scene.
   Panels that fill up step by step are intended. Look at a single frame (`runs/<id>/played/sN_bM.png`, 1920x1080) when a sheet is unclear. Moments between steps matter too for complicated movement: check a few by adjusting nothing but looking at consecutive beats.
3. Fix real glitches in the module's drawing code with small edits. Animation refs are "beat+delay+delay"; `AUTHORING.md` explains the rules.
4. Write `narration/<id>.json` in the style guide's voice, for every scene including "0".
5. Check: `node scripts/build.mjs <id> --mute && node scripts/gate.mjs <id> --no-shots --dense && node scripts/playcheck.mjs <id> && node scripts/glitch.mjs <id>` must all pass; compare the word count with the original given in your prompt. Then re-view the sheets for scenes you changed, and read your script through once for clipped lines, repeated openers and facts lost or added.

Report briefly: word count per module, each glitch found and fixed (scene, what), anything unsure, any fact that looks wrong.
