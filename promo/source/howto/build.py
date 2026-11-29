"""Assemble "How to use TrainTanmay" (captions only, generated music, no voice).
   TT_WORK=<folder> python howto/build.py            (MODE=phone for the vertical cut)
Needs numpy and ffmpeg (with libass). Reads clips/ and writes out/ under TT_WORK."""
import json, os, re, subprocess, sys, wave
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__)); SRC = os.path.dirname(HERE)
sys.path.insert(0, HERE); from script import STEPS, CHAPTERS, read_time
WORK = os.environ.get('TT_WORK') or SRC
PHONE = os.environ.get('MODE') == 'phone'; SUF = '-phone' if PHONE else ''
VW, VH = (1080, 1920) if PHONE else (1920, 1080)
C = lambda n: os.path.join(WORK, 'clips', n)
OUT = os.path.join(WORK, 'out'); os.makedirs(OUT, exist_ok=True)
SAY = {s[0]: s for s in STEPS}
SCENES = ['h_home', 'h_dt', 'h_ph', 'h_ch', 'h_ma', 'h_es', 'h_fo', 'h_save', 'h_league', 'h_access', 'h_end']
XF = 0.35

def dur(path): return float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', path]))
segs = [('intro', 0, dur(C('intro' + SUF + '.mp4')))]          # (clip, in, out)
for n in SCENES: segs.append((n, 0.15, dur(C(n + SUF + '.mp4')) - 0.05))
segs.append(('outro', 0, dur(C('outro' + SUF + '.mp4'))))
starts, t = [], 0.0
for i, (n, a, b) in enumerate(segs):
    if i: t -= XF
    starts.append(t); t += b - a
TOTAL = t
lines, clicks = [], []
for i, (n, a, b) in enumerate(segs):
    p = C(n + SUF + '.marks.json')
    if os.path.exists(p):
        for sid, mt in json.load(open(p)): lines.append((sid, starts[i] + mt - a))
    p = C(n + SUF + '.json')
    if os.path.exists(p):
        for c in json.load(open(p))['clicks']:
            if a <= c <= b: clicks.append(starts[i] + c - a)
print('total %.1f s, %d captions' % (TOTAL, len(lines)))

# ---------------- music (generated, so no licensing questions) ----------------
SR = 44100; N = int((TOTAL + 1) * SR)
rng = np.random.default_rng(3)
def lp(x, f, o=2):
    """Low-pass with a Butterworth-shaped response, done in the frequency domain (numpy only, no scipy)."""
    X = np.fft.rfft(x); fr = np.fft.rfftfreq(len(x), 1 / SR)
    return np.fft.irfft(X / np.sqrt(1 + (fr / f) ** (2 * o)), len(x))
def note(m): return 440 * 2 ** ((m - 69) / 12)
def saw(f, n): tt = np.arange(n) / SR; return 2 * ((f * tt + rng.random()) % 1.0) - 1
def pad(fs_, n):
    x = sum(saw(f * (1 + d), n) for f in fs_ for d in (-0.006, 0, 0.006)) / (3 * len(fs_))
    e = np.minimum(1, np.arange(n) / SR / 0.6) * np.minimum(1, (n - np.arange(n)) / SR / 0.6)
    return lp(x, 1400) * e
BPM = 92; BEAT = 60 / BPM; BAR = 4 * BEAT
PROG = [[60, 64, 67, 71], [57, 60, 64, 67], [53, 57, 60, 64], [55, 59, 62, 67]]  # Cmaj7 Am7 Fmaj7 G
music = np.zeros(N); bi = 0; tb = 0.0
while tb < TOTAL + BAR:
    ch = PROG[bi % 4]; n = int(BAR * 1.15 * SR); i = int(tb * SR)
    seg = pad([note(m) for m in ch], n) * 0.5 + pad([note(ch[0] - 24)], n) * 0.5
    music[i:i + n] += seg[:max(0, N - i)]
    for s in range(8):  # soft plucked arpeggio
        m = ch[[0, 2, 1, 3, 2, 1, 3, 2][s]] + 12; nn = int(0.6 * SR); tt = np.arange(nn) / SR
        pl = np.sin(2 * np.pi * note(m) * tt) * np.exp(-tt * 6) * 0.25 + np.sin(4 * np.pi * note(m) * tt) * np.exp(-tt * 9) * 0.06
        j = int((tb + s * BEAT / 2) * SR); music[j:j + nn] += pl[:max(0, N - j)]
    bi += 1; tb += BAR
music = music / (np.max(np.abs(music)) + 1e-9)
tt = np.arange(N) / SR
gain = 0.5 * np.clip(tt / 1.5, 0, 1) * np.clip((TOTAL - tt) / 3.0, 0, 1)
sfx = np.zeros(N)
for c in clicks:
    nn = int(0.04 * SR); x = np.arange(nn) / SR
    tick = np.sin(2 * np.pi * 1800 * x) * np.exp(-x * 220) + 0.5 * np.sin(2 * np.pi * 700 * x) * np.exp(-x * 120)
    i = int(c * SR); sfx[i:i + nn] += tick[:max(0, N - i)] * 0.10
mix = music * gain + sfx
mix = np.tanh(mix * 1.05) / np.tanh(1.05)
mix = mix / np.max(np.abs(mix)) * 0.85
st = np.stack([mix, mix], 1)
with wave.open(os.path.join(OUT, 'howto' + SUF + '.wav'), 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st * 32767).astype('<i2').tobytes())

# ---------------- captions ----------------
MAXC = 62 if PHONE else 140          # wide: whole caption at once; phone: split long ones at a sentence or comma
def chunks(text, d):
    if len(text) <= MAXC: return [(0, d, text)]
    parts = re.split(r'(?<=[.!?,:])\s+', text); out, cur = [], ''
    for p in parts:
        if cur and len(cur) + 1 + len(p) > MAXC: out.append(cur); cur = p
        else: cur = (cur + ' ' + p).strip()
    if cur: out.append(cur)
    total = sum(len(c) for c in out); res, t0 = [], 0.0
    for c in out: dd = d * len(c) / total; res.append((t0, t0 + dd, c)); t0 += dd
    return res
def ts(x, ass=True):
    h = int(x // 3600); m = int(x % 3600 // 60); s = x % 60
    return f"{h}:{m:02d}:{s:05.2f}" if ass else f"{h:02d}:{m:02d}:{int(s):02d},{int(round((s % 1) * 1000)) % 1000:03d}"
# colours are &HAABBGGRR; BorderStyle 3 draws a box in the outline colour
cap_fs, cap_mv, cap_ml = (56, 200, 70) if PHONE else (46, 64, 180)
ass = f"""[Script Info]
ScriptType: v4.00+
PlayResX: {VW}
PlayResY: {VH}
WrapStyle: 0

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Cap,Segoe UI,{cap_fs},&H00FFFFFF,&H000000FF,&H2A1A0B0E,&H00000000,-1,0,0,0,100,100,0,0,3,{22 if PHONE else 18},0,2,{cap_ml},{cap_ml},{cap_mv},1
Style: Chap,Segoe UI,{40 if PHONE else 30},&H00220B0E,&H000000FF,&H0017C9FF,&H00000000,-1,0,0,0,100,100,1,0,3,{14 if PHONE else 11},0,{8 if PHONE else 7},40,40,{262 if PHONE else 126},1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""
srt, k, ends = '', 0, {}
for sid, st0 in lines:
    text = SAY[sid][3] or SAY[sid][2]; d = read_time(text)
    for a, b, c in chunks(text, d):
        ass += f"Dialogue: 0,{ts(st0 + a)},{ts(st0 + b + 0.15)},Cap,,0,0,0,,{{\\fad(120,100)}}{c}\n"
        k += 1; srt += f"{k}\n{ts(st0 + a, False)} --> {ts(st0 + b + 0.15, False)}\n{c}\n\n"
    ends[sid] = st0 + d
order = []   # chapter labels: from the chapter's first caption to just before the next chapter
for sid, st0 in lines:
    ch = SAY[sid][1]
    if not order or order[-1][0] != ch: order.append([ch, st0, ends[sid]])
    else: order[-1][2] = ends[sid]
for i, (ch, a, b) in enumerate(order):
    b = order[i + 1][1] - 0.2 if i + 1 < len(order) else b + 0.4
    ass += f"Dialogue: 1,{ts(a)},{ts(b)},Chap,,0,0,0,,{{\\fad(200,200)}}{i + 1}  {CHAPTERS[ch].upper()}\n"
open(os.path.join(OUT, 'howto' + SUF + '.ass'), 'w', encoding='utf-8').write(ass)
open(os.path.join(OUT, 'howto' + SUF + '.srt'), 'w', encoding='utf-8').write(srt)
open(os.path.join(OUT, 'howto' + SUF + '.vtt'), 'w', encoding='utf-8').write('WEBVTT\n\n' + re.sub(r'(\d\d:\d\d:\d\d),(\d\d\d)', r'\1.\2', re.sub(r'^\d+\n', '', srt, flags=re.M)))

# ---------------- video ----------------
inputs, fc = [], []
for i, (n, a, b) in enumerate(segs):
    inputs += ['-i', C(n + SUF + '.mp4')]
    fc.append(f"[{i}:v]trim={a}:{b},setpts=PTS-STARTPTS,fps=30,scale={VW}:{VH},setsar=1,format=yuv420p[v{i}]")
prev, acc = 'v0', segs[0][2] - segs[0][1]
for i in range(1, len(segs)):
    off = acc - XF; lab = f'x{i}'
    fc.append(f"[{prev}][v{i}]xfade=transition=fade:duration={XF}:offset={off:.3f}[{lab}]")
    prev = lab; acc = off + (segs[i][2] - segs[i][1])
# captions are drawn at full size, then the whole picture goes down to 720p: the pop-up and help page show it
# under 1000 px wide, and it keeps the file small enough to stream on a phone. Relative path: ffmpeg runs inside out/
OW, OH = (720, 1280) if PHONE else (1280, 720)
fc.append(f"[{prev}]ass=howto{SUF}.ass,scale={OW}:{OH}:flags=lanczos[vout]")
dst = 'howto' + SUF + '.mp4'
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', *inputs, '-i', 'howto' + SUF + '.wav', '-filter_complex', ';'.join(fc),
                '-map', '[vout]', '-map', f'{len(segs)}:a', '-c:v', 'libx264', '-crf', '25', '-preset', 'medium', '-pix_fmt', 'yuv420p',
                '-c:a', 'aac', '-b:a', '128k', '-movflags', '+faststart', '-t', f'{TOTAL:.3f}', dst], check=True, cwd=OUT)
# poster: the title card once it has settled
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-ss', '2.6', '-i', dst, '-frames:v', '1', '-q:v', '3', 'howto' + SUF + '.jpg'], check=True, cwd=OUT)
print('done', os.path.join(OUT, dst), round(TOTAL, 1), 's')
