#!/usr/bin/env python3
"""Gera src/jvx/data/timeline.json a partir dos três MP3 originais (somente leitura dos áudios).
Segmentação por envelope RMS/silêncios; texto = HIPÓTESE do roteiro de referência (docs/jvx/PRODUCAO.md),
pendente de conferência humana. Visemas = aproximação por envelope + centroide espectral (NÃO fonêmica)."""
import json, subprocess, sys, wave, os, numpy as np
FPS = 24
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
AUD = os.path.join(ROOT, "assets/jvx/audio")
TMP = sys.argv[1] if len(sys.argv) > 1 else "/tmp/jvx_wav"
os.makedirs(TMP, exist_ok=True)

def wav(name):
    out = os.path.join(TMP, name + ".wav")
    subprocess.run(["ffmpeg","-v","error","-y","-i",f"{AUD}/{name}.mp3","-ar","48000","-ac","1",out],check=True)
    w = wave.open(out); x = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float32)/32768
    return x, w.getframerate()

def feats(x, sr, t):
    """energia dB e centroide (Hz) em janela de 40 ms centrada em t"""
    n = int(sr*0.04); c = int(t*sr); a = max(0, c-n//2); seg = x[a:a+n]
    if len(seg) < n: seg = np.pad(seg, (0, n-len(seg)))
    r = np.sqrt(np.mean(seg**2)+1e-12); db = 20*np.log10(r)
    sp = np.abs(np.fft.rfft(seg*np.hanning(n))); fr = np.fft.rfftfreq(n, 1/sr)
    cen = float((sp*fr).sum()/(sp.sum()+1e-9))
    return db, cen

def visemes(x, sr, dur, start_frame, floor=-44, top=-16):
    nfr = int(np.ceil(dur*FPS)); o=[]; w=[]
    for f in range(nfr):
        t = (f+0.5)/FPS + 0.025   # boca antecipa o som ~1 quadro
        db, cen = feats(x, sr, t)
        o.append(float(np.clip((db-floor)/(top-floor),0,1))); w.append(float(np.clip((cen-900)/1800,0,1)))
    o = np.array(o); w = np.array(w)
    # suavização leve (attack rápido / release lento)
    for i in range(1,len(o)):
        o[i] = o[i] if o[i] > o[i-1] else 0.5*o[i]+0.5*o[i-1]
    return [round(float(v),3) for v in o], [round(float(v),3) for v in w]

def peaks(x, sr, a, b, mind=0.16):
    hop = int(sr*0.01); n = int(sr*0.03); e=[]
    for i in range(int(a*sr), int(b*sr)-n, hop):
        e.append(20*np.log10(np.sqrt(np.mean(x[i:i+n]**2)+1e-12)))
    e = np.convolve(np.array(e), np.ones(5)/5, mode="same"); out=[]
    for i in range(2,len(e)-2):
        if e[i]>e[i-1] and e[i]>=e[i+1] and e[i]>-26 and (not out or (i-out[-1])*0.01>mind): out.append(i)
    return [round(a+i*0.01,2) for i in out]

pai, sr = wav("pai-davi"); nar, _ = wav("narradora-aline-mota"); fil, _ = wav("filho-gabriel-franco")
dp, dn, df = len(pai)/sr, len(nar)/sr, len(fil)/sr
# offsets globais (quadros) — o vídeo acompanha o áudio
PAI0 = 0; NAR0 = int(np.ceil(dp*FPS))            # narradora começa no quadro seguinte ao fim do MP3 do pai
NAR_END = NAR0 + dn*FPS
FIL0 = int(np.ceil(NAR_END + 0.40*FPS))           # 0,40 s de respiro antes do "Tá vendo, pai?!"
FIL_END = FIL0 + df*FPS
TAIL = int(round(0.75*FPS))                       # reação muda do pai após a fala
TOTAL = int(np.ceil(FIL_END)) + TAIL

# segmentos (tempos LOCAIS do arquivo em s; texto = hipótese de referência, não transcrição conferida)
PAI_SEG = [(0.00,2.10,"Menino, desliga esse videogame!"),(2.38,3.54,"Você tá gastando a internet"),(3.67,4.12,"toda!")]
NAR_SEG = [
 (0.06,0.59,"Calma aí!"),(0.82,3.10,"Será que o culpado é mesmo o videogame?"),(3.39,4.69,"Vamos fazer uma comparação."),
 (4.92,5.59,"De um lado,"),(5.80,7.29,"três horas jogando on-line."),
 (7.51,11.35,"Do outro, apenas uma hora assistindo à Netflix em 4K."),(11.62,13.79,"Quem você acha que consome mais dados?"),
 (14.08,18.58,"Três horas em muitos jogos on-line podem consumir menos de um gigabyte."),
 (18.80,24.20,"Já uma única hora de Netflix em 4K pode consumir até sete gigabytes!"),
 (24.41,29.16,"Isso acontece porque, em muitos jogos, as imagens são processadas pelo próprio aparelho."),
 (29.36,34.10,"A internet transmite principalmente informações sobre o que está acontecendo na partida."),
 (34.29,35.17,"Já no streaming,"),(35.40,39.01,"as imagens e os sons precisam ser transmitidos continuamente."),
 (39.21,40.01,"Mas atenção:"),(40.17,43.55,"jogar também exige uma conexão com respostas rápidas."),
 (43.72,50.92,"Por isso, na hora de escolher seu plano da Internet JVX, é importante considerar a rotina de toda a família."),
 (51.14,54.12,"E aí, quem seria o maior consumidor de internet na sua casa?")]
FIL_SEG = [(0.00,1.90,"Tá vendo, pai?!")]

def seg(lst, off):
    return [{"startS":a,"endS":b,"startFrame":off+int(round(a*FPS)),"endFrame":off+int(round(b*FPS)),"text":t} for a,b,t in lst]
po, pw = visemes(pai, sr, dp, PAI0); fo, fw = visemes(fil, sr, df, FIL0)
no, nw = visemes(nar, sr, dn, NAR0)
out = {"fps":FPS,"totalFrames":TOTAL,"durationS":round(TOTAL/FPS,3),
 "transcriptStatus":"HIPOTESE: segmentacao por pausas + roteiro de referencia; literal NAO conferida por ASR/escuta humana",
 "tracks":{
  "pai":{"file":"pai-davi.mp3","startFrame":PAI0,"durationS":round(dp,6),"segments":seg(PAI_SEG,PAI0),"mouthOpen":po,"mouthWide":pw},
  "narradora":{"file":"narradora-aline-mota.mp3","startFrame":NAR0,"durationS":round(dn,6),"segments":seg(NAR_SEG,NAR0),"energy":no,"peaksS":peaks(nar,sr,18.8,24.3)},
  "filho":{"file":"filho-gabriel-franco.mp3","startFrame":FIL0,"durationS":round(df,6),"segments":seg(FIL_SEG,FIL0),"mouthOpen":fo,"mouthWide":fw}}}
dst = os.path.join(ROOT, "src/jvx/data"); os.makedirs(dst, exist_ok=True)
json.dump(out, open(os.path.join(dst,"timeline.json"),"w"), ensure_ascii=False)
print("total frames", TOTAL, "s", TOTAL/FPS, "NAR0", NAR0, "FIL0", FIL0)
print("crate-sentence peaks (s local narr):", out["tracks"]["narradora"]["peaksS"])
