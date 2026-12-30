# Edexcel DT explainer: video generator

Makes the narrated revision videos for Edexcel A level Product Design (9DT0). Each topic is one file in `modules/`;
the scripts turn it into a 1080p MP4 with a British English voice, animated diagrams, timed questions and model answers.

Rendered with [HyperFrames](https://hyperframes.heygen.com/) and voiced by Kokoro (free, runs locally). MP4s go to `out/`, which git ignores.

## Set up
    npm install
    uv venv -p 3.12 .venv && uv pip install -p .venv/bin/python kokoro-onnx soundfile
    mkdir -p models && cd models
    curl -LO https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/kokoro-v1.0.onnx
    curl -LO https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/voices-v1.0.bin
Also needs ffmpeg and Playwright (Chromium).

## Use
    node scripts/build.mjs m01 --mute && node scripts/gate.mjs m01   # quick layout check, no voice
    scripts/render.sh m01                                            # voice, checks, MP4
    node scripts/combine.mjs                                         # join every module, chapters and captions

- `template/` look and animation, `lib/` scene types and drawing helpers, `AUTHORING.md` how to write a module
- `gate.mjs` steps through every beat of every scene and fails on overflowing, overlapping, clipped or tiny text
- `verify.mjs` checks each finished MP4 for length, sound level, black frames and silence

## Lessons on the site
    node scripts/lessons.mjs          # needs every module rendered; about 35 minutes
    node scripts/lessons.mjs --data   # only chapters, captions and thumbnails

Cuts the module videos into one short video per topic page in `../learn/` for the D&T app's Guided learning section, and writes their chapters and question pause points to `../data/learn.js`.

## Spoken lines

`narration/<module>.json` holds the words the voice says, scene by scene, where they differ from the short lines in `modules/`. The writing rules are in `narration/STYLE.md`.
Whole paragraphs are spoken in one go and then cut between lines. If a cut lands in the wrong place, `python scripts/resplit.py m04 <paragraph hash> 4` speaks it again with a fresh start at line 4 (counting from 0).

`node scripts/glitch.mjs m01 --final --mp4` compares a finished video with its design at the end of every spoken line. Differences of a pixel or two in letter spacing or maths signs come from the renderer's copy of the font and are harmless, so look at a flagged frame before changing anything.
