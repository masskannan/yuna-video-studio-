import math, sys, wave
import numpy as np

SR = 44100

def synth_bgm(out_wav: str, mood: str = "upbeat", dur_s: float = 24.0):
    n = int(SR * max(8.0, min(90.0, dur_s)))
    t = np.linspace(0.0, n / SR, n, endpoint=False)
    bpm = 116.0 if mood == "upbeat" else (104.0 if mood == "tech" else 88.0)
    beat_s = 60.0 / bpm
    chords = {
        "upbeat":   [(261.63, 329.63, 392.00), (220.00, 261.63, 329.63), (174.61, 220.00, 261.63), (196.00, 246.94, 293.66)],
        "tech":     [(220.00, 261.63, 329.63), (196.00, 246.94, 293.66), (174.61, 220.00, 261.63), (164.81, 196.00, 246.94)],
        "suspense": [(146.83, 174.61, 220.00), (138.59, 174.61, 207.65), (130.81, 164.81, 196.00), (123.47, 146.83, 185.00)],
    }.get(mood, [(261.63, 329.63, 392.00), (220.00, 261.63, 329.63)])

    sig = np.zeros(n, dtype=np.float32)
    bar_s = beat_s * 4.0
    total_bars = int(math.ceil((n / SR) / bar_s))
    for b in range(total_bars):
        i0 = int(b * bar_s * SR)
        i1 = min(n, int((b + 1) * bar_s * SR))
        if i1 <= i0:
            continue
        tb = t[i0:i1] - t[i0]
        env = np.minimum(1.0, tb / 0.08) * np.minimum(1.0, ((i1 - i0) / SR - tb) / 0.12)
        c = chords[b % len(chords)]
        pad = sum(np.sin(2.0 * math.pi * f * tb) for f in c) * 0.10
        arp_idx = (tb / (beat_s * 0.5)).astype(int) % len(c)
        arp_f = np.array([c[k] * 2.0 for k in arp_idx])
        arp_t = tb % (beat_s * 0.5)
        arp = np.sin(2.0 * math.pi * arp_f * arp_t) * np.exp(-arp_t * 6.5) * 0.09
        sig[i0:i1] += (pad * env + arp).astype(np.float32)

    # Soft pulse kick on beats
    for k in range(int((n / SR) / beat_s)):
        ks = int(k * beat_s * SR)
        ke = min(n, ks + int(0.12 * SR))
        if ke <= ks:
            continue
        tk = t[ks:ke] - t[ks]
        kick = np.sin(2.0 * math.pi * (95.0 * np.exp(-tk * 18.0) + 42.0) * tk) * np.exp(-tk * 22.0) * 0.18
        sig[ks:ke] += kick.astype(np.float32)

    sig = np.clip(sig, -0.85, 0.85)
    pcm = (sig * 32767.0).astype(np.int16)
    with wave.open(out_wav, "wb") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(SR)
        wf.writeframes(pcm.tobytes())

if __name__ == "__main__":
    out_p = sys.argv[1] if len(sys.argv) > 1 else "assets/audio/bgm_auto.wav"
    mood_p = sys.argv[2] if len(sys.argv) > 2 else "upbeat"
    dur_p = float(sys.argv[3]) if len(sys.argv) > 3 else 24.0
    synth_bgm(out_p, mood_p, dur_p)
    print("SYNTH_BGM_OK:", out_p, mood_p)
