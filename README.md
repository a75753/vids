# AerVok Animated Shorts

A starter kit for 2D-character / 3D-world animated story shorts in the Ricks Clips style, set up for an English-speaking (American) audience.

## 📁 Project Structure

```
vids-1/
├── .github/workflows/render.yml    # GitHub Actions cloud rendering
├── render_colab.ipynb              # Google Colab fallback renderer
├── code/                           # Main TypeScript/Remotion project
│   ├── package.json
│   ├── src/
│   │   ├── index.ts                # Entry point
│   │   ├── Root.tsx                # Remotion root
│   │   ├── engine/                 # Core engine (chars, sets, camera, look, render, checks)
│   │   │   ├── chars/              # Character rig (Lite)
│   │   │   ├── chars_full/         # Character rig (Full light)
│   │   │   ├── kits/               # Environment kits (grocery, downtown)
│   │   │   ├── look/               # Premium light + colour
│   │   │   ├── render/             # Video composition
│   │   │   ├── core/               # Clock, staging
│   │   │   ├── camera/             # Framing solver, takes
│   │   │   ├── check/              # Logic, framing, stability gates
│   │   │   ├── audio/              # SFX track
│   │   │   └── tools/              # Python render/transcribe/SFX tools
│   │   └── videos/                 # Story videos
│   │       ├── _template/          # Copy to start new story
│   │       └── 01_example/         # Example story
│   └── public/sfx/                 # SFX library (WAV)
├── library/
│   ├── characters/                 # Cast definitions
│   └── environments/               # Environment docs
└── references/                     # Workflow guides (00-10)
```

## 🚀 Quick Start

### Local Development

```bash
cd code
npm install
npm run gates        # Run all checks
npm run still        # Single frame preview (Lite)
npm run preview      # 540x960 preview video (Lite)
npm run studio       # Live Remotion studio
```

### Cloud Rendering (GitHub Actions) - **Recommended**

1. Push to GitHub:
   ```bash
   git add .
   git commit -m "Initial commit"
   git push -u origin main
   ```

2. Go to **Actions** tab → **Render Animated Short** → **Run workflow**
3. Set:
   - `video_id`: Your story folder (e.g., `02_my_story`)
   - `look`: `lite` (default) or `full`
   - `workers`: `2` (default)
4. Download the MP4 from **Artifacts** when complete

### Fallback: Google Colab

1. Open `render_colab.ipynb` in [Google Colab](https://colab.research.google.com/)
2. Set `VIDEO_ID`, `LOOK`, `WORKERS` in first cell
3. Runtime → Change runtime type → **T4 GPU**
4. Run all cells (Runtime → Run all)
5. Download the MP4 when complete

## 🎬 Creating Your Own Video

1. **Copy the template:**
   ```bash
   cp -r code/src/videos/_template code/src/videos/02_my_story
   ```

2. **Add voiceover:**
   - Place your `.wav` file at `code/public/02_my_story/voice.wav`
   - Run transcription: `python code/src/engine/tools/transcribe.py --video 02_my_story`

3. **Edit story files:**
   - `timeline.ts` - Words + shots (generated from voiceover)
   - `stage.ts` - Character positions
   - `takes.ts` - Camera moves
   - `set.tsx` - Sets and props
   - `look.ts` - Mood/lighting
   - `sfx.ts` - Sound effects

4. **Run checks & render:**
   ```bash
   cd code
   npm run gates
   # Then use GitHub Actions or Colab for final render
   ```

## ⚙️ Configuration

### Render Output Location

- **Local preview:** `code/out/preview_lite.mp4` (kept in git)
- **Final renders:** `code/out/{video_id}_{look}.mp4` (gitignored)
- **Frame sequences:** `frames/{video_id}_{look}/` (gitignored, cloud only)

### Light Tiers

| Tier | Description | Use Case |
|------|-------------|----------|
| **Lite** | Premium light + colour, sun shadows, grade, AO, outlines | Default, fast |
| **Full** | Lite + sun-following face shading, brush line weight | Premium quality |

Set via `REMOTION_LOOK=lite|full` env var.

## 📚 References

| File | Purpose |
|------|---------|
| `references/00_IDEAS_AND_SCRIPT.md` | Finding true-story ideas, writing script |
| `references/01_WORKFLOW.md` | 4-step method, versions, render, checks |
| `references/02_STORY_FORMULA.md` | Hook, arc, details, ending, captions, sound |
| `references/03_CAMERA_GRAMMAR.md` | Measured camera rules |
| `references/04_SHAPE_GUIDE.md` | Character shapes, proportions |
| `references/05_AGENT_TEAM.md` | Agent prompts for improvement |
| `references/06_CHECKS.md` | Logic + framing checklists |
| `references/07_BASIC_LIGHT.md` | Simple light rules |
| `references/08_PREMIUM_LIGHT.md` | Premium light method (Lite/Full) |
| `references/09_VOICEOVER_CAPTIONS_SFX.md` | Voice → words → captions → SFX |
| `references/10_STABILITY.md` | Smooth animation, stability gates |

## 🔧 Key Commands

```bash
# Code quality
npm run gates              # All checks (logic, framing, stability, captions, SFX)
npm run stability          # Stability check only

# Previews
npm run still              # 1 frame at frame 60 (Lite)
npm run still:full         # 1 frame at frame 60 (Full)
npm run preview            # 540x960 MP4 (Lite)
npm run preview:full       # 540x960 MP4 (Full)
npm run studio             # Live Remotion studio

# Voice/SFX (Python tools)
python src/engine/tools/transcribe.py --video 02_my_story
python src/engine/tools/asr_sherpa.py --video 02_my_story  # If HF blocked
python src/engine/tools/timeline.py --video 02_my_story
npm run sfx                # Synthesize SFX library
npx tsx src/engine/tools/sfx_dump.ts  # Export story SFX cues
python src/engine/tools/mix_sfx.py    # Mix SFX at 30% voice level

# Cloud render (runs in GitHub Actions / Colab)
python src/engine/tools/render_frames.py --video 02_my_story --workers 2
python src/engine/tools/assemble.py --frames frames/... --audio mix.wav --output out/...
python src/engine/tools/final_check.py out/...
```

## 📝 Notes

- **Renders are not stored locally** (except `preview_lite.mp4`, `preview_full.mp4`, `still.png`, `still_full.png`)
- **Voiceover is master** - never edit timing, only gain-level
- **Captions = spoken words exactly** - no rewording
- **SFX at 30% voice level** - one cue per visible event, ~1 every 2-3s
- **Default: Lite light, American English, 1930s grocery store setting**

## 📄 License

Based on the free Ricks Clips skill by AI Man (@aiman.creator). AerVok edition: English-only, American style.