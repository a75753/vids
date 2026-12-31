---
name: "aervok-animated-shorts"
description: "AerVok Animated Shorts - make viral Ricks-Clips-style 2D-character / 3D-world animated story shorts (YouTube Shorts, TikTok, Reels) in American English with Claude, Three.js and Remotion: find a true story, write the script, and turn the user's English voiceover into a finished, perfectly synced video with word-synced English captions and subtle sound effects. Use when someone wants to plan, script, build, check or improve an animated short, or sends a voiceover / audio file to animate. Use it even if they only say \"make a video from this audio\", \"Ricks Clips style\", \"AerVok short\" or \"animate my voiceover\"."
---

# AerVok Animated Shorts

A starter kit for 2D-character / 3D-world animated story shorts in the Ricks Clips style, set up for an English-speaking (American) audience.
It gets you to roughly 80% of a finished short on day one; your own taste and the last round of fixes do the rest.

Credit: based on the free Ricks Clips skill shared by AI Man (YouTube, @aiman.creator). AerVok edition: English-only, American style.

## Saved defaults: don't ask, just build
The user has already made these choices. Do not ask about them again. When a voiceover arrives, start building straight away and only stop for something that truly cannot be guessed. Say in one line which defaults you used.
- **Language = American English, always.** Scripts, captions, on-screen signs and text are all English.
- **Voice = master, untouched.** No trimming, pause removal, speed change, re-ordering or denoising. Only gain levelling (`transcribe.py prep`); confirm the length is unchanged and the level changed by under 0.1 dB. The user sends a finished file.
- **Story = the voiceover.** Plan the beats from the transcript and go straight to the shot plan; no script questions. The kit is built for 1930s America (main street, grocery store, cars, cast). If the story is set somewhere else, build matching sets and outfits in the kit's style. Never draw real politicians or other real public figures; show them through posters, newspapers, ballots or text.
- **Captions:** English, exactly the spoken words. House style unchanged.
- **Render:** in the cloud sandbox, final 1080x1920 at 30 fps, with `tools/render_frames.py` (see Sandbox recipes).
- **Light:** Lite.
- **Sound effects:** each cue at **30 % of the voiceover's level** (SFX active RMS = 0.30 × voice active RMS, done by `tools/mix_sfx.py`). Keep them sparse: about one every 2–3 s (roughly 20–30 in a 60 s video). Every cue starts on the **exact frame its action appears on screen**; take times from the stage/fx keyframes and the camera cut frames, never from the spoken word. Whooshes only on scene cuts (start 0.12 s before the cut), not on every camera move. No sound over something that isn't visible (off-screen landings, tiny background details, pure "tension" risers).
- **SFX changes after delivery:** never re-render the video. Edit `sfx.ts`, run `tools/sfx_dump.ts` and `tools/mix_sfx.py`, mux the new audio onto the existing video stream (`ffmpeg -i old.mp4 -i mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 320k`), and re-run `final_check.py`.
- **Deliver** the MP4 once final checks pass, with a short summary and one natural next step.

## Sandbox recipes
- **Word timings when huggingface.co is blocked:** use `tools/asr_sherpa.py` (sherpa-onnx + Whisper medium from GitHub releases; setup is in its header). The `phrases` mode splits the voice at pauses and transcribes each phrase. Use the `span` mode on any phrase that looks wrong. Write `phrases.tsv` (start, end, the English words spoken), split again at every inner pause ≥ 0.1 s, then run `tools/align_phrases.py` to get `words.json` for `timeline.py`.
- **Rendering survives restarts:** `tools/render_frames.py` renders a JPEG image sequence in resumable sub-chunks, because the sandbox can restart and kill long jobs. Run two workers on separate frame ranges, keep the bundle outside `/tmp`, and poll in the foreground (`sleep` ≤ 9.5 min), because background jobs stop after the reply ends. Expect about 2.6 s per frame per worker at 1080x1920, so a 60 s video takes about 45 min with two workers. Then `tools/sfx_dump.ts` + `tools/mix_sfx.py` for the audio and `tools/assemble.py` for the MP4.
- **Before rendering:** no coplanar faces in new sets (z-fighting shows up as SHIMMER on doors and plinths). Every cached canvas texture's cache key must include every state it draws (e.g. a stamp that appears later), or the change never shows up in a continuous render. Map stage scenes from `shotAt(f).name`, not from your own second marks, so scene and camera switch on the same frame. Stories outside the grocery store set `STORE_FX = false` in `look.ts`. A stage extra `'sepia'` tints a flashback.
- **Remotion can't download its browser** (remotion.media blocked): add `--gl=swangle --browser-executable=/usr/bin/google-chrome` (or an installed chrome-headless-shell) to `npx remotion still` / `render`. `render_frames.py` already does this.
- **final_check SHIMMER** on walking or waving limbs is motion, not a glitch. Look at the frames before re-rendering anything.

## What is inside
| Folder | What | Read it when |
|---|---|---|
| `references/00_IDEAS_AND_SCRIPT.md` | Finding true-story ideas and writing the 45–60 s script in American English | The user has no voiceover yet |
| `references/01_WORKFLOW.md` | The 4-step method + versions, render, checks | Always first |
| `references/02_STORY_FORMULA.md` | Hook, story arc, details, ending, captions, sound | Writing the script |
| `references/03_CAMERA_GRAMMAR.md` | Measured camera rules (push-ins, travel instead of cutting, framing) | Planning shots |
| `references/04_SHAPE_GUIDE.md` | Character shapes, proportions, line weight | Building/editing characters |
| `references/05_AGENT_TEAM.md` | Ready prompts for the agent team, the director and the judge | Improving a version |
| `references/06_CHECKS.md` | Logic + framing checklists and hard gates | Before every render |
| `references/07_BASIC_LIGHT.md` | Simple light rules | Lighting a scene |
| `references/08_PREMIUM_LIGHT.md` | Premium light: the measure → compare → prompt method, the two light tiers (Lite / Full) and every prompt used | Making it look premium (always, after v1) |
| `references/09_VOICEOVER_CAPTIONS_SFX.md` | Voiceover → word timings → English captions → sound effects | The user gives a voiceover (always), adding SFX |
| `references/10_STABILITY.md` | Smooth, glitch-free animation: build rules, stability gates, final render check (sync, flicker, stutter) | Before every render and before delivery |
| `library/characters/` | The cast (JSON + description) | Casting |
| `library/environments/` | Grocery store, workshop, downtown street, cars, props, base palette | Building the set |
| `code/` | A working mini studio: characters/rig, sets, camera, checkers, premium render with two light tiers (Lite / Full), SFX library + track, caption/SFX/stability gates, voice tools | Building the video — read `code/CODE_README.md` |

## How to work with the user
1. If the user sent a voiceover, skip this: the voiceover is the story (see Saved defaults). Otherwise help pick a story with `00_IDEAS_AND_SCRIPT.md`, fact-check it, and check nobody has already made the same short.
2. Write the script with `00_IDEAS_AND_SCRIPT.md` and `02_STORY_FORMULA.md` (45–60 s, one-sentence hook, no year/"once upon a time" opening). The user records it and sends the audio.
3. Plan shots with `03_CAMERA_GRAMMAR.md`. Reuse what the kit already has as much as possible: cast from `library/characters`, sets from `library/environments` and the code kits (grocery store, 1930s downtown street, cars, parking meters, props). Only build something new when the story really goes somewhere the kit doesn't cover — and build it in the same style.
4. Build with `code/` (see `code/CODE_README.md`): copy `src/videos/_template` or `01_example`, edit timeline/stage/takes/set. Missing pieces: write them in the same style (flat toon materials, dark ink outlines, white ball heads).
5. Run the checks in `06_CHECKS.md` with code, not by eye. Then render in the cloud sandbox with Lite light (Saved defaults; don't ask), using `tools/render_frames.py`.
6. Watch the WHOLE preview (contact sheets every ~0.5 s), fix, and keep every version (v1, v2, v3…) in an archive.
7. The user is the final judge: an agent checks everything word for word; cartoon magic (a chair becoming a cart) is fine.

## Light
Two tiers: **Lite** (premium light + colour) and **Full** (Lite + sun-following face shading + brush line weight). The default is **Lite**; don't ask. After v1, use the method in `08_PREMIUM_LIGHT.md`: measure against the reference, fix the biggest difference, measure again.

## When the user gives a voiceover
The audio is the master: build the whole video to it and never edit its timing (`09_VOICEOVER_CAPTIONS_SFX.md`). It slots into the steps above: the voice replaces step 2 (the script is what is spoken), steps 3–7 stay the same.
1. Level the voice by gain only → `public/<id>/voice.wav`, then get English word timings with Whisper (`tools/transcribe.py`). Read the whole transcript; listen wherever Whisper was unsure.
2. Captions are the English words exactly as spoken: same words, same order, never reworded. The caption style stays exactly as it is.
3. Insert `[shot]` markers into the transcript → `timeline.py` → stage, takes and set in the kit's style (steps 3–4 above).
4. Sound effects in `sfx.ts`: one per visible event, starting on that event's frame, about one every 2–3 s, each mixed at 30 % of the voice level with `tools/mix_sfx.py` (library in `public/sfx/`; see Saved defaults).
5. Build smoothly (`10_STABILITY.md`), then gates (also captions, SFX and stability) → render → `tools/final_check.py` (sync ±20 ms, flicker, stutter, loudness) → contact sheets → fix. Deliver only when everything passes.
