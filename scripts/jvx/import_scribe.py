#!/usr/bin/env python3
"""Importa transcrições com timestamps do ElevenLabs Scribe (JSON baixado/colado PELO USUÁRIO) — NÃO chama nenhum serviço.
Uso: import_scribe.py --pai pai.json --narradora nar.json --filho filho.json [--apply]
JSON esperado (Scribe): {"text": "...", "words": [{"text","start","end","type":"word|spacing|audio_event"}]}
Gera src/jvx/data/transcript.json (palavras com tempos locais e globais, em s e quadros) e imprime a comparação com a hipótese
atual de timeline.json. Só com --apply marca transcriptStatus = CONFERIDA_SCRIBE e reescreve os segmentos por frase."""
import argparse, json, os, re
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
D = os.path.join(ROOT, "src/jvx/data"); FPS = 24
ap = argparse.ArgumentParser()
for k in ("pai", "narradora", "filho"): ap.add_argument("--" + k)
ap.add_argument("--apply", action="store_true"); a = ap.parse_args()
tl = json.load(open(os.path.join(D, "timeline.json")))
out = {"source": "ElevenLabs Scribe (importado de arquivo)", "tracks": {}}
for k in ("pai", "narradora", "filho"):
    p = getattr(a, k)
    if not p: continue
    j = json.load(open(p)); off = tl["tracks"][k]["startFrame"]
    ws = [w for w in j.get("words", []) if w.get("type", "word") == "word"]
    words = [{"text": w["text"], "startS": w["start"], "endS": w["end"],
              "startFrame": off + round(w["start"] * FPS), "endFrame": off + round(w["end"] * FPS)} for w in ws]
    sents, cur = [], []
    for w in words:
        cur.append(w)
        if re.search(r"[.!?:]$", w["text"]): sents.append(cur); cur = []
    if cur: sents.append(cur)
    segs = [{"startS": s[0]["startS"], "endS": s[-1]["endS"], "startFrame": s[0]["startFrame"], "endFrame": s[-1]["endFrame"],
             "text": " ".join(w["text"] for w in s)} for s in sents]
    out["tracks"][k] = {"text": j.get("text", ""), "words": words, "sentences": segs}
    print(f"== {k}: {len(words)} palavras, {len(segs)} frases (hipótese atual: {len(tl['tracks'][k]['segments'])} segmentos)")
    for s in segs: print(f"  {s['startS']:7.2f}-{s['endS']:7.2f}  {s['text']}")
json.dump(out, open(os.path.join(D, "transcript.json"), "w"), ensure_ascii=False, indent=1)
if a.apply:
    for k, t in out["tracks"].items(): tl["tracks"][k]["segments"] = t["sentences"]
    tl["transcriptStatus"] = "CONFERIDA_SCRIBE (revisar escuta humana)"
    json.dump(tl, open(os.path.join(D, "timeline.json"), "w"), ensure_ascii=False)
    print("timeline.json atualizada.")
else: print("(sem --apply: timeline.json NÃO alterada; revise e rode de novo com --apply)")
