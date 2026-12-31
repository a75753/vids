# Voiceover → captions → sound effects
For when the user gives a finished voiceover. The voice is the master clock: the picture, captions and SFX are built to it, never the other way round. Everything here is added on top of the existing style (02–08); it changes none of it.

## Rules that never bend
- **The voice is not edited.** No trimming, pause removal, speed change or reordering — only its loudness (gain) is levelled. (Never trim pauses on a provided voiceover.)
- **Captions say exactly what is spoken**: same words, same order, same meaning. Never translate, summarise, "fix" grammar or swap in synonyms. If the speaker misspoke, the caption shows what was said.
- **Captions are English, always.** AerVok shorts are English-only (American English). The captions are the English words exactly as spoken, never reworded.
- **Caption style stays the house style** (`Video.tsx`): 1–3 words, lowercase, white heavy font + black outline, centred at ~70 % height, hard swap, word-synced.
- **SFX at 20–30 % volume** (cue volume 0.20–0.30 with the voice at 1.0), only on something the viewer sees.

## Step 1 · Level the voice (gain only)
```
python3 src/engine/tools/transcribe.py prep <user_file> public/<id>/voice.wav
```
Two-pass linear loudnorm to −16 LUFS, 48 kHz. The tool fails if the length changed.

## Step 2 · Word timings
```
python3 src/engine/tools/transcribe.py words public/<id>/voice.wav words.json [--script user_script.txt]
```
- Whisper with word timestamps, `task=transcribe` (never translate). Language is English (`--lang en`, the default).
- Read `words.txt` start to finish. Listen around every word in `words.meta.json → low_conf`.
- If the user also gave a script, `--script` corrects Whisper's spelling where the script and the audio agree and keeps Whisper's timings. Where they disagree a lot it prints `CHECK` and keeps what was **heard** — the voice wins.
- Whisper needs its model on first use (downloads from huggingface.co). If the sandbox blocks that, ask the user to allow huggingface.co for the sandbox, or to run the same command on their own computer and send `words.json` back.

## Step 3 · Timeline
Copy `words.txt` into `script.txt`, then insert the `[shot]` markers. Don't retype words, because timeline.py matches the script to the timings word by word.
```
python3 src/engine/tools/timeline.py script.txt words.json public/<id>/voice.wav src/videos/<id>/timeline.ts
```
Then stage / takes / set as usual (01–08). `set.tsx`: `AUDIO.voice = '<id>/voice.wav'`.

## Step 4 · Sound effects (`src/videos/<id>/sfx.ts`)
Library: `public/sfx/*.wav` (built by `src/engine/tools/sfx_synth.py`). Every file has the same level, so a volume means the same loudness for every sound.

| sound | use it for |
|---|---|
| whoosh / whoosh_soft / swish | whip pan, fast travel, something flying past / a hand or card moving fast |
| riser | tension in the 1 s before the turn ("You see…") — rarely |
| pop / pop_soft | an object, label, number or person popping into frame |
| click / tick / type | phone or app UI, a button, a counter or clock, typing |
| ding / chime_up / chime_down | the realisation / good outcome / bad outcome |
| thud / impact / stamp | a landing, a heavy drop, a slam, a decision stamped (impact: once per video at most) |
| coin / coins / cash | money landing, a balance going up, a purchase |
| shutter / paper / slide | a white flash, a newspaper or document, a card sliding in |
| boing / buzz_wrong | a cartoon bounce, a wrong choice |
| shop_bell / car_horn | the grocery-store door, the 1930s street |

How to place them:
- **One cue = one visible event.** If you can't write the `why` (what we SEE), there is no cue.
- `t` is when the file starts. Hits (pop, thud, coin, click) start **on the frame** the thing lands or appears. Whooshes start `WHOOSH_LEAD` (0.12 s) **before** the move. `cameraSfx()` suggests cues for the whips, flashes and kicks already in `takes.ts`; keep only the useful ones.
- Lock cues to the story with `at(shot, word, n, offset)` or to staging frames (`R.shot + frame / 30`), so they move when the timeline is regenerated.
- **Few:** about 1 cue every 1.5–3 s on average, ≥ 0.35 s apart, never more than 5 in any 6 s. Not every cut, not every caption.
- **Keep the voice clear.** Noise-type sounds (whoosh, swish, paper) can sit under speech. Tonal sounds (ding, chime, cash, coins, bell) go into a breath gap or on the last word of a sentence, not on top of a stressed word.
- Volume: **0.20** under continuous speech, **0.25** default, **0.30** only for a big moment in a pause. Nothing outside 0.20–0.30.
- The music/ambience bed rule from 02 is unchanged (bed 10–15 dB under the voice).
- The user's own licensed SFX: copy them to `public/sfx/`, level them with `python3 src/engine/tools/sfx_synth.py --level public/sfx/<file>`, then use them by name.

## Step 5 · Checks
- `gates.ts` (run it before every render) also fails on caption and SFX problems: **CAPWORDS** (a word skipped, repeated or reordered), **CAPLEN** (> 3 words), **CAPLANG** (non-Latin letters in a caption), **CAPTIME** (timing out of order or outside the voice), **SFXVOL** (outside 0.20–0.30), **SFXFILE**, **SFXTIME**, **SFXSTACK**. Warnings: CAPWIDE, CAPFLASH, SFXGAP, SFXDENSE, SFXWHY.
- After rendering: `final_check.py` (see `10_STABILITY.md`) checks the voice inside the render is in sync with the original (±20 ms), the length matches, and the loudness. `--master` writes a −14 LUFS copy without touching the picture.
