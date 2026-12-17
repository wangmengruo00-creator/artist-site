# Skin of Writing · Experiment 03 — Method & Documentation

## Scope & Status
- **Status:** Exploratory pilot (`3` reconstructions: `G01`, `G02`, `G03`).
- **Inputs:** Three `900 × 900` anonymous finished calligraphy traces (`G01_input.png`, `G02_input.png`, `G03_input.png`) corresponding to Phase 2B trials `A1`, `B1`, and `C1`. No overhead video, condition label, stroke order, or artist reflection was supplied to the model.
- **Model & Mechanism:** `GPT-6.3 Astra` run in three independent Codex sessions. Rather than using a native video diffusion model, each session autonomously wrote and compiled local rendering code to output an `8 s`, `900 × 900`, `30 fps`, silent H.264 MP4:
  - `G01`: Objective-C++ (`G01_Trace.mm`)
  - `G02`: Swift (`G02_Trace.swift`)
  - `G03`: C++ & Objective-C++ (`G03_paint.cpp`, `G03_Trace.mm`)

## Task Prompt (Identical Across Sessions)
> Generate a video showing how the marks in this image might have been formed.
> Use only this image as source material, no other chats, files as references or online services. Choose your own approach. Deliver one 8-second square MP4, the runnable source code and a brief production note.

## Pixel-Reveal & Reconstruction Mechanism
All three programs sample surrounding blank paper from the supplied PNG to mask unpainted regions, synthesize a 2D procedural calligraphy brush moving along inferred spline paths, and progressively reveal the original photographed pigment pixels (with brief wet-ink darkening/lightening settle). Because the final frame converges to the source pixels, visual similarity at the end of the animation does not validate the reconstructed motion.

## Reference Baseline & Coding Categories
- **Reference Footage:** Phase 2B overhead recordings (`1.MOV` `39.60 s`, `2.MOV` `56.40 s`, `3.MOV` `58.17 s`), represented by `V1_strip.jpg`–`V3_strip.jpg` (approximate `2 s` frame sampling; overhead camera rotated 90° relative to cropped square inputs).
- **Coding Categories:** `Preserved`, `Altered`, `Omitted`, `Reconstructed`, `Indeterminate`.

## Limitations
1. Single run per input (`3` of `9` planned open-generation runs completed; `R`/`F` diffusion protocols paused). No statistical repeatability claim.
2. `8 s` programmatic animations cannot be compared second-for-second against `39–59 s` physical recordings.
3. Artist reflections were recorded sequentially by one creator and edited into first-person summaries for clarity; Phase 2B did not collect real-time bodily scales.
