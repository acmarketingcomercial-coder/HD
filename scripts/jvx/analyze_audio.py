#!/usr/bin/env python3
"""Analisa envelope de energia dos WAV (48k mono) e lista pausas/vales. Uso: analyze_audio.py arquivo.wav [limiar_dB] [min_ms]"""
import sys, wave, numpy as np
def load(p):
    w = wave.open(p); sr = w.getframerate()
    x = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float32) / 32768
    return x, sr
def env_db(x, sr, hop_ms=10, win_ms=20):
    h = int(sr*hop_ms/1000); n = int(sr*win_ms/1000)
    out = []
    for i in range(0, len(x)-n, h):
        r = np.sqrt(np.mean(x[i:i+n]**2)+1e-12); out.append(20*np.log10(r))
    return np.array(out), hop_ms/1000
if __name__ == "__main__":
    x, sr = load(sys.argv[1]); thr = float(sys.argv[2]) if len(sys.argv)>2 else -34; minms = int(sys.argv[3]) if len(sys.argv)>3 else 50
    e, dt = env_db(x, sr)
    print(f"dur={len(x)/sr:.3f}s peak={20*np.log10(np.abs(x).max()):.1f}dBFS median_active={np.median(e[e>-45]):.1f}dB")
    low = e < thr; i = 0
    while i < len(e):
        if low[i]:
            j = i
            while j < len(e) and low[j]: j += 1
            if (j-i)*dt*1000 >= minms: print(f"pausa {i*dt:7.2f} - {j*dt:7.2f}  ({(j-i)*dt*1000:4.0f} ms) min={e[i:j].min():.1f}dB")
            i = j
        else: i += 1
