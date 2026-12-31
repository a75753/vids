#!/usr/bin/env python3
"""CPU-only version of transcribe.py"""
import sys, os, re, json, subprocess, difflib

def run(cmd): return subprocess.run(cmd, capture_output=True, text=True)
def dur(p): return float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', p]).decode())

norm = lambda s: re.sub(r"[^a-z0-9']", '', s.lower())

def whisper(path, lang, model):
    """returns (words [(w, s, e, p)], detected language) - FORCES CPU"""
    try:
        from faster_whisper import WhisperModel
        # FORCE CPU - no CUDA
        m = WhisperModel(model, device='cpu', compute_type='int8')
        segs, info = m.transcribe(path, language=lang, task='transcribe', word_timestamps=True, beam_size=5,
                                  condition_on_previous_text=False, vad_filter=False)
        W = [(w.word.strip(), w.start, w.end, w.probability) for s in segs for w in (s.words or []) if w.word.strip()]
        return W, info.language
    except ImportError:
        import whisper as ow
        m = ow.load_model(model)
        r = m.transcribe(path, language=lang, task='transcribe', word_timestamps=True, condition_on_previous_text=False)
        W = [(w['word'].strip(), w['start'], w['end'], w.get('probability', 1.0)) for s in r['segments'] for w in s.get('words', []) if w['word'].strip()]
        return W, r.get('language', lang)

def fix_with_script(W, script):
    """replace Whisper's spelling by the script's where they are the same words (small differences); keep timings"""
    toks = [t for t in script.split() if not re.fullmatch(r'\[\w+\]', t)]
    a, b = [norm(w[0]) for w in W], [norm(t) for t in toks]
    sm = difflib.SequenceMatcher(a=a, b=b, autojunk=False); out, report = [], []
    for op, i1, i2, j1, j2 in sm.get_opcodes():
        if op == 'equal':
            out += [(toks[j], *W[i][1:]) for i, j in zip(range(i1, i2), range(j1, j2))]
        elif op == 'replace' and (i2 - i1) <= 3 and (j2 - j1) <= 3:
            s, e = W[i1][1], W[i2 - 1][2]; n = j2 - j1; L = [len(norm(t)) or 1 for t in toks[j1:j2]]; acc = s
            for k, t in enumerate(toks[j1:j2]):
                d = (e - s) * L[k] / sum(L); out.append((t, round(acc, 3), round(acc + d, 3), min(w[3] for w in W[i1:i2]))); acc += d
            report.append(f'  fixed  {" ".join(w[0] for w in W[i1:i2])!r} -> {" ".join(toks[j1:j2])!r} @ {s:.2f}s')
        else:
            out += W[i1:i2]
            if i2 > i1 or j2 > j1:
                report.append(f'  CHECK  heard {" ".join(w[0] for w in W[i1:i2])!r} vs script {" ".join(toks[j1:j2])!r}'
                              f' @ {W[i1][1] if i1 < len(W) else W[-1][2]:.2f}s  (kept what was heard - listen and decide)')
    return out, report

if __name__ == '__main__':
    a = sys.argv[1:]
    if len(a) < 3 or a[0] not in ('prep', 'words'): print(__doc__); sys.exit(2)
    if a[0] == 'prep': prep(a[1], a[2]); sys.exit()
    voice, out = a[1], a[2]
    opt = lambda k, d=None: a[a.index(k) + 1] if k in a else d
    lang, model = opt('--lang', 'en'), opt('--model', 'medium')
    try:
        W, det = whisper(voice, lang, model)
    except ImportError:
        print('No Whisper here. pip install faster-whisper (or openai-whisper).'); sys.exit(3)
    rep = []
    if '--script' in a:
        sc = open(opt('--script')).read()
        W, rep = fix_with_script(W, sc)
    words = [{'w': w, 's': round(s, 3), 'e': round(max(e, s + 0.02), 3), 'p': round(float(p), 3)} for w, s, e, p in W]
    low = [f"{x['w']} @{x['s']:.2f}s ({x['p']:.2f})" for x in words if x['p'] < 0.5]
    meta = {'lang': det, 'model': model, 'low_conf': low, 'script_fixes': rep}
    json.dump(words, open(out, 'w'), ensure_ascii=False, indent=0)
    base = os.path.splitext(out)[0]
    json.dump(meta, open(base + '.meta.json', 'w'), ensure_ascii=False, indent=1)
    open(base + '.txt', 'w').write(' '.join(x['w'] for x in words) + '\n')
    print(f"{len(words)} words · language {det}"
          f" · {len(low)} low-confidence words")
    for r in rep: print(r)
    if low: print('  listen to:', ', '.join(low[:20]) + (' ...' if len(low) > 20 else ''))