#!/usr/bin/env python3
"""Síntese procedural original de música e SFX — ISABELA-BUMPER-08.

100% gerado localmente (numpy/scipy), sem APIs pagas e sem amostras de terceiros,
conforme docs/isabela-bumper-08/PRODUCAO.md §6 ("Preferir biblioteca licenciada
local ou síntese original"). Lê os tempos reais de
src/isabela-bumper-08/audio-cues.json (derivados de timing.ts) para alinhar
música e SFX às marcas de cena de fato, não aos segundos aproximados do briefing.

Saída: public/isabela-bumper-08/audio/ (ignorado pelo git, .gitignore já cobre
/public/isabela-bumper-08/). WAV 48kHz estéreo, 32-bit float intermediário.
"""
import json
import math
import os

import numpy as np
import soundfile as sf
import pyloudnorm as pyln
from scipy.signal import resample

SR = 48000
FPS = 30

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CUES_PATH = os.path.join(ROOT, "src", "isabela-bumper-08", "audio-cues.json")
OUT_DIR = os.path.join(ROOT, "public", "isabela-bumper-08", "audio")
os.makedirs(OUT_DIR, exist_ok=True)

with open(CUES_PATH, "r", encoding="utf-8") as f:
    cues = json.load(f)

TOTAL_FRAMES = cues["totalFrames"]
TOTAL_SEC = TOTAL_FRAMES / FPS
BPM = cues["bpm"]
BEAT = 60.0 / BPM  # 0.5s a 120bpm


def frames_to_sec(fr):
    return fr / FPS


def silence(dur_sec):
    return np.zeros(int(round(dur_sec * SR)), dtype=np.float64)


def fade(sig, in_ms=3, out_ms=8):
    n_in = max(1, int(SR * in_ms / 1000))
    n_out = max(1, int(SR * out_ms / 1000))
    n_in = min(n_in, len(sig) // 2) or 1
    n_out = min(n_out, len(sig) // 2) or 1
    sig = sig.copy()
    sig[:n_in] *= np.linspace(0, 1, n_in)
    sig[-n_out:] *= np.linspace(1, 0, n_out)
    return sig


def noise(dur_sec, seed):
    rng = np.random.default_rng(seed)
    return rng.standard_normal(int(round(dur_sec * SR)))


def tone(freq, dur_sec, seed=0):
    t = np.linspace(0, dur_sec, int(round(dur_sec * SR)), endpoint=False)
    return np.sin(2 * math.pi * freq * t)


def lowpass_ma(sig, window):
    if window <= 1:
        return sig
    kernel = np.ones(window) / window
    return np.convolve(sig, kernel, mode="same")


def highpass_simple(sig, alpha=0.95):
    out = np.zeros_like(sig)
    prev_x = 0.0
    prev_y = 0.0
    for i, x in enumerate(sig):
        y = alpha * (prev_y + x - prev_x)
        out[i] = y
        prev_x = x
        prev_y = y
    return out


def stereo(mono, width=0.0, seed=1):
    mono = np.asarray(mono, dtype=np.float64)
    if width <= 0:
        return np.stack([mono, mono], axis=1)
    rng = np.random.default_rng(seed)
    delay = rng.integers(1, 6)
    r = np.concatenate([np.zeros(delay), mono[:-delay] if delay else mono])
    r = r[: len(mono)]
    return np.stack([mono, r], axis=1)


# ---------------------------------------------------------------------------
# SFX — um gerador por cue id (síntese procedural, sem samples externos)
# ---------------------------------------------------------------------------

def sfx_ribbon_swish_in(dur):
    n = noise(dur, seed=10)
    sweep = lowpass_ma(n, 6)
    env = np.linspace(1.0, 0.05, len(sweep)) ** 1.5
    sig = sweep * env
    sig = highpass_simple(sig, 0.86)
    return fade(sig / (np.max(np.abs(sig)) + 1e-9), 1, 10)


def sfx_wheel_roll(dur):
    n = noise(dur, seed=11)
    textured = lowpass_ma(n, 18)
    t = np.linspace(0, 1, len(textured))
    ramp_env = np.clip(t * 3.2, 0, 1) * np.clip((1 - t) * 2.4, 0, 1) + 0.15
    hum = 0.15 * tone(70, dur, seed=11)
    sig = textured * ramp_env * 0.8 + hum
    return fade(sig / (np.max(np.abs(sig)) + 1e-9), 15, 60)


def sfx_product_pass(dur, seed):
    n = noise(dur, seed=seed)
    sweep = lowpass_ma(n, 4)
    t = np.linspace(0, 1, len(sweep))
    env = np.sin(np.pi * t) ** 1.2
    sig = highpass_simple(sweep, 0.9) * env
    return fade(sig / (np.max(np.abs(sig)) + 1e-9), 2, 8)


def sfx_basket_contacts(dur):
    chunks = []
    n_taps = 3
    tap_dur = dur / n_taps
    for i in range(n_taps):
        seed = 20 + i
        t = np.linspace(0, tap_dur, int(round(tap_dur * SR)), endpoint=False)
        body_freq = 180 - i * 30
        body = np.sin(2 * math.pi * body_freq * t) * np.exp(-t * 28)
        click = lowpass_ma(noise(tap_dur, seed=seed), 3) * np.exp(-t * 60)
        tap = body * 0.6 + click * 0.5
        chunks.append(fade(tap, 1, 20))
        if i < n_taps - 1:
            chunks.append(silence(0.02))
    sig = np.concatenate(chunks)
    return sig / (np.max(np.abs(sig)) + 1e-9)


def sfx_brake(dur):
    n = noise(dur, seed=30)
    rub = lowpass_ma(n, 10)
    t = np.linspace(0, 1, len(rub))
    env = (1 - t) ** 0.6
    low = 0.3 * tone(55, dur, seed=30) * env
    sig = rub * env * 0.8 + low
    return fade(sig / (np.max(np.abs(sig)) + 1e-9), 2, 25)


def sfx_logo_reveal_shine(dur):
    t = np.linspace(0, dur, int(round(dur * SR)), endpoint=False)
    f0, f1 = 520, 1760
    freq = np.linspace(f0, f1, len(t))
    phase = 2 * math.pi * np.cumsum(freq) / SR
    shine = np.sin(phase)
    shimmer = 0.4 * np.sin(phase * 2.01)
    env = np.sin(np.pi * np.linspace(0, 1, len(t))) ** 0.7
    sig = (shine + shimmer) * env
    return fade(sig / (np.max(np.abs(sig)) + 1e-9), 3, 40)


def sfx_typographic_snap(dur, pitch=1.0):
    t = np.linspace(0, dur, int(round(dur * SR)), endpoint=False)
    click = lowpass_ma(noise(dur, seed=int(40 * pitch)), 2)
    tone_part = np.sin(2 * math.pi * (900 * pitch) * t) * np.exp(-t * 90)
    env = np.exp(-t * 70)
    sig = click * env * 0.7 + tone_part * 0.6
    return fade(sig / (np.max(np.abs(sig)) + 1e-9), 0.5, 6)


def sfx_instagram_click(dur):
    t = np.linspace(0, dur, int(round(dur * SR)), endpoint=False)
    sig = np.sin(2 * math.pi * 1400 * t) * np.exp(-t * 110)
    sig += 0.3 * lowpass_ma(noise(dur, seed=50), 2) * np.exp(-t * 140)
    return fade(sig / (np.max(np.abs(sig)) + 1e-9), 0.5, 5)


def sfx_final_whoosh(dur):
    n = noise(dur, seed=60)
    sweep = lowpass_ma(n, 5)
    t = np.linspace(0, 1, len(sweep))
    env = np.sin(np.pi * np.clip(t * 1.3, 0, 1)) * (1 - t) ** 0.4 + 0.08
    body = 0.25 * tone(90, dur, seed=60) * (1 - t)
    sig = sweep * env * 0.85 + body
    return fade(sig / (np.max(np.abs(sig)) + 1e-9), 3, 90)


SFX_GENERATORS = {
    "ribbon_swish_in": lambda dur: sfx_ribbon_swish_in(dur),
    "wheel_roll": lambda dur: sfx_wheel_roll(dur),
    "product_pass_1": lambda dur: sfx_product_pass(dur, seed=21),
    "product_pass_2": lambda dur: sfx_product_pass(dur, seed=22),
    "basket_contacts": lambda dur: sfx_basket_contacts(dur),
    "brake": lambda dur: sfx_brake(dur),
    "logo_reveal_shine": lambda dur: sfx_logo_reveal_shine(dur),
    "typographic_snap_1": lambda dur: sfx_typographic_snap(dur, pitch=1.0),
    "typographic_snap_2": lambda dur: sfx_typographic_snap(dur, pitch=1.18),
    "instagram_click": lambda dur: sfx_instagram_click(dur),
    "final_whoosh": lambda dur: sfx_final_whoosh(dur),
}


# Ganho relativo por cue — mantém headroom para a mixagem com a música sem
# estourar (0 dBFS por item isolado seria alto demais ao somar com o bed).
SFX_GAIN = {
    "ribbon_swish_in": 0.55,
    "wheel_roll": 0.42,
    "product_pass_1": 0.5,
    "product_pass_2": 0.5,
    "basket_contacts": 0.48,
    "brake": 0.55,
    "logo_reveal_shine": 0.5,
    "typographic_snap_1": 0.6,
    "typographic_snap_2": 0.6,
    "instagram_click": 0.4,
    "final_whoosh": 0.58,
}


def render_sfx():
    for cue in cues["sfx"]:
        dur = cue["durationFrames"] / FPS
        gen = SFX_GENERATORS[cue["id"]]
        mono = gen(dur) * SFX_GAIN.get(cue["id"], 0.5)
        st = stereo(mono, width=0.15, seed=hash(cue["id"]) % 1000)
        path = os.path.join(OUT_DIR, f"sfx_{cue['id']}.wav")
        sf.write(path, st, SR, subtype="PCM_16")
        print(f"sfx_{cue['id']}.wav  {dur:.3f}s  peak={np.max(np.abs(st)):.3f}")


# ---------------------------------------------------------------------------
# Música — instrumental retail pop/funk percussivo, 120 BPM, 4 compassos (8s)
# ---------------------------------------------------------------------------

def kick(dur=0.22):
    t = np.linspace(0, dur, int(round(dur * SR)), endpoint=False)
    freq = np.linspace(120, 45, len(t))
    phase = 2 * math.pi * np.cumsum(freq) / SR
    sig = np.sin(phase) * np.exp(-t * 16)
    return sig


def clap(dur=0.15, seed=1):
    t = np.linspace(0, dur, int(round(dur * SR)), endpoint=False)
    n = noise(dur, seed=seed)
    env = np.exp(-t * 28) + 0.5 * np.exp(-((t - 0.02) ** 2) / (2 * 0.0008 ** 2))
    sig = highpass_simple(n, 0.9) * env
    return sig


def hihat(dur=0.06, seed=2, open_hat=False):
    t = np.linspace(0, dur, int(round(dur * SR)), endpoint=False)
    n = noise(dur, seed=seed)
    sig = highpass_simple(n, 0.96)
    decay = 10 if open_hat else 45
    sig *= np.exp(-t * decay)
    return sig


def bass_note(freq, dur=0.22):
    t = np.linspace(0, dur, int(round(dur * SR)), endpoint=False)
    sig = np.sin(2 * math.pi * freq * t) + 0.3 * np.sin(2 * math.pi * freq * 2 * t)
    sig *= np.exp(-t * 7)
    return sig


def pluck(freq, dur=0.3):
    t = np.linspace(0, dur, int(round(dur * SR)), endpoint=False)
    sig = np.sin(2 * math.pi * freq * t) + 0.5 * np.sin(2 * math.pi * freq * 2 * t)
    sig *= np.exp(-t * 9)
    return sig


def sustain_pad(freq, dur):
    """Pad sustentado (ataque/release suaves) para preencher energia média sem
    elevar picos — essencial para aproximar o alvo de loudness integrado."""
    t = np.linspace(0, dur, int(round(dur * SR)), endpoint=False)
    sig = (
        np.sin(2 * math.pi * freq * t)
        + 0.6 * np.sin(2 * math.pi * freq * 2 * t + 0.3)
        + 0.3 * np.sin(2 * math.pi * freq * 3 * t + 0.6)
    )
    attack = np.clip(t / 0.08, 0, 1)
    release = np.clip((dur - t) / 0.12, 0, 1)
    sig *= attack * release
    return sig


def place(buf, sound, start_sec):
    start = int(round(start_sec * SR))
    end = min(len(buf), start + len(sound))
    if start >= len(buf):
        return
    buf[start:end] += sound[: end - start]


def compress(sig, threshold=0.22, ratio=4.0, attack_ms=5, release_ms=90, makeup=1.0):
    """Compressor feedforward simples com envelope follower (sem dependências externas)."""
    attack = math.exp(-1.0 / (SR * attack_ms / 1000.0))
    release = math.exp(-1.0 / (SR * release_ms / 1000.0))
    env = 0.0
    out = np.empty_like(sig)
    abs_sig = np.abs(sig)
    for i, x in enumerate(abs_sig):
        coeff = attack if x > env else release
        env = coeff * env + (1 - coeff) * x
        if env > threshold:
            gain_db = -(1 - 1 / ratio) * 20 * math.log10(env / threshold)
            gain = 10 ** (gain_db / 20)
        else:
            gain = 1.0
        out[i] = sig[i] * gain
    return out * makeup


def true_peak_dbtp(mono_or_stereo):
    up = resample(mono_or_stereo, mono_or_stereo.shape[0] * 4, axis=0)
    tp = np.max(np.abs(up)) + 1e-12
    return 20 * math.log10(tp)


def render_music():
    n_samples = int(round(TOTAL_SEC * SR))
    buf = np.zeros(n_samples, dtype=np.float64)

    n_beats = int(round(TOTAL_SEC / BEAT))  # 16 batidas em 8s a 120bpm
    bass_pattern_hz = [98.0, 98.0, 110.0, 130.8]  # G2-ish, repetido por compasso

    for b in range(n_beats):
        t0 = b * BEAT
        beat_in_bar = b % 4
        bar = b // 4

        # Kick nos tempos 1 e 3 de cada compasso
        if beat_in_bar in (0, 2):
            place(buf, kick(0.22) * 0.9, t0)
        # Clap/snare nos tempos 2 e 4
        if beat_in_bar in (1, 3):
            place(buf, clap(0.16, seed=100 + b) * 0.7, t0)
        # Hi-hat em semicolcheias (percussão seca contínua, pede mais presença)
        for sub in range(4):
            place(buf, hihat(0.045, seed=300 + b * 4 + sub, open_hat=(sub == 3 and beat_in_bar == 3)) * 0.3, t0 + sub * BEAT / 4)
        # Baixo curto no tempo 1 e 3
        if beat_in_bar in (0, 2):
            place(buf, bass_note(bass_pattern_hz[bar % len(bass_pattern_hz)], 0.22) * 0.55, t0)
        # Pluck brilhante sincopado
        if beat_in_bar == 1:
            place(buf, pluck(bass_pattern_hz[bar % len(bass_pattern_hz)] * 4, 0.3) * 0.22, t0 + BEAT * 0.5)

    # Pad sustentado por compasso — preenche energia média contínua sem criar
    # novos picos (ataque/release suaves), permitindo aproximar o loudness alvo
    # sem comprimir agressivamente os transientes de bateria.
    n_bars = n_beats // 4
    for bar in range(n_bars):
        t0 = bar * 4 * BEAT
        place(buf, sustain_pad(bass_pattern_hz[bar % len(bass_pattern_hz)] * 2, 4 * BEAT * 0.95) * 0.5, t0)

    # Acentos nos pontos-chave do cue sheet (frames -> segundos)
    for fr in cues["musicAccentFrames"]:
        t0 = frames_to_sec(fr)
        place(buf, pluck(523.25, 0.35) * 0.3, t0)

    # Resolução final: fade suave nos últimos ~0.5s, sem cauda após 8s
    tail_start = TOTAL_SEC - 0.5
    tail_len = int(round(0.5 * SR))
    tail_start_idx = int(round(tail_start * SR))
    fadeout = np.linspace(1, 0, tail_len) ** 1.5
    buf[tail_start_idx : tail_start_idx + tail_len] *= fadeout
    buf[: int(0.01 * SR)] *= np.linspace(0, 1, int(0.01 * SR))

    # Normaliza bruto antes da compressão (referência de headroom)
    raw_peak = np.max(np.abs(buf)) + 1e-9
    buf = buf / raw_peak

    # Mix alvo: -14 a -16 LUFS-I, true peak <= -1 dBTP (PRODUCAO.md §6).
    # Compressor + busca de ganho de makeup para aproximar -15 LUFS-I real,
    # sempre com limite de pico final por dBTP (sem clipping).
    meter = pyln.Meter(SR)
    target_lufs = -15.0
    peak_ceiling_db = -1.2  # margem de segurança abaixo do teto de -1 dBTP
    peak_ceiling_lin = 10 ** (peak_ceiling_db / 20)

    # O ganho de "makeup" sozinho é cancelado pela normalização final de pico;
    # o que muda o loudness integrado real é o LIMIAR do compressor (afeta a
    # forma relativa do sinal antes do escalonamento final ao teto de pico).
    best = None
    for threshold in np.arange(0.22, 0.02, -0.02):
        compressed = compress(buf, threshold=float(threshold), ratio=5.0, makeup=1.0)
        pk = np.max(np.abs(compressed)) + 1e-12
        compressed = compressed * (peak_ceiling_lin / pk)
        lufs = meter.integrated_loudness(compressed)
        if best is None or abs(lufs - target_lufs) < abs(best[1] - target_lufs):
            best = (compressed, lufs, threshold)
        if lufs >= target_lufs - 1.0:
            break

    final_buf, final_lufs, used_threshold = best
    st = stereo(final_buf, width=0.08, seed=7)
    tp_db = true_peak_dbtp(st)
    path = os.path.join(OUT_DIR, "music_bed.wav")
    sf.write(path, st, SR, subtype="PCM_16")
    print(
        f"music_bed.wav  {TOTAL_SEC:.3f}s  LUFS-I={final_lufs:.2f}  "
        f"true_peak~={tp_db:.2f} dBTP  compressor_threshold={used_threshold:.2f}"
    )
    if not (-16.5 <= final_lufs <= -13.5):
        print(
            f"AVISO: loudness medido ({final_lufs:.2f} LUFS-I) fora da faixa-alvo "
            "-14 a -16 LUFS-I. Reportar como pendência real, não maquiar o número."
        )


if __name__ == "__main__":
    render_sfx()
    render_music()
    print("OK — áudio sintetizado em", OUT_DIR)
