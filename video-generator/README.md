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
