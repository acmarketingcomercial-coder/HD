#!/usr/bin/env python3
"""Objective, repeatable technical checks for a CEMESC 9:16 video. No external Python packages."""
import argparse,json,subprocess,sys
from pathlib import Path
def run(args):
    result=subprocess.run(args,capture_output=True,text=True,errors="replace")
    if result.returncode: raise RuntimeError("Command failed: "+" ".join(args)+"\n"+result.stderr[-1000:])
    return result
def numfrac(x):
    a,b=x.split("/") if "/" in x else (x,"1")
    return float(a)/float(b)
ap=argparse.ArgumentParser()
ap.add_argument("video",nargs="?",default="outputs/CEMESC_Balanca_FULL_v01.mp4")
ap.add_argument("--sample",action="store_true",help="Export time-sampled PNGs per act")
ns=ap.parse_args()
v=Path(ns.video).resolve()
if not v.exists(): print("NOT FOUND:",v);sys.exit(2)
folder=v.parent/"qa_evidence";folder.mkdir(parents=True,exist_ok=True)
probe=json.loads(run(["ffprobe","-v","error","-show_format","-show_streams","-of","json",str(v)]).stdout)
(folder/"ffprobe.json").write_text(json.dumps(probe,ensure_ascii=False,indent=2),encoding="utf-8")
video=next((s for s in probe["streams"] if s["codec_type"]=="video"),None)
audio=next((s for s in probe["streams"] if s["codec_type"]=="audio"),None)
issues=[]
if not video: issues.append("NO_VIDEO")
if not audio: issues.append("NO_AUDIO")
if video:
    if (video.get("width"),video.get("height"))!=(1080,1920): issues.append("NOT_1080x1920")
    if abs(numfrac(video.get("avg_frame_rate","0/1"))-30)>0.01: issues.append("FPS_NOT_30")
    if video.get("codec_name")!="h264": issues.append("NOT_H264")
if audio:
    if audio.get("sample_rate")!="48000": issues.append("AUDIO_NOT_48000HZ")
    if audio.get("codec_name")!="aac": issues.append("AUDIO_NOT_AAC")
duration=float(probe.get("format",{}).get("duration") or 0)
print("Video:",v)
print("Duration:",duration,"Video:",video.get("codec_name") if video else None,
      "Audio:",audio.get("codec_name") if audio else None)
print("Issues:",issues if issues else "none in structural checks")
if ns.sample and duration>0:
    for idx,proportion in enumerate((0.015,0.11,0.24,0.42,0.54,0.7,0.84,0.98),1):
        t=duration*proportion
        out=folder/f"shot_{idx:02d}_{t:06.2f}s.png"
        run(["ffmpeg","-y","-v","error","-ss",f"{t:.3f}","-i",str(v),"-frames:v","1",str(out)])
    print("Extracted frames:",folder)
# Check black sequences; output is evidence, not necessarily a fatal error
black=subprocess.run(["ffmpeg","-hide_banner","-i",str(v),"-vf","blackdetect=d=0.20:pix_th=0.10","-an","-f","null","-"],
    capture_output=True,text=True,errors="replace")
black_events=[line for line in black.stderr.splitlines() if "black_start" in line]
(folder/"blackdetect.txt").write_text("\n".join(black_events),encoding="utf-8")
print("Black events (>0.2s):",len(black_events))
# Print true peak / integrated loudness indications if ffmpeg supports ebur128
loud=subprocess.run(["ffmpeg","-hide_banner","-i",str(v),"-filter_complex","ebur128=peak=true",
    "-f","null","-"],capture_output=True,text=True,errors="replace")
(folder/"loudness_ebur128.txt").write_text(loud.stderr[-6000:],encoding="utf-8")
print("Loudness scan status:",loud.returncode,"(inspect evidence file; listening is mandatory)")
(folder/"qa_structural.json").write_text(json.dumps({"input":str(v),"duration_sec":duration,
    "issues":issues,"black_events":black_events},ensure_ascii=False,indent=2),encoding="utf-8")
print("These checks do NOT verify anatomy, copy, licensing, narrative or perceived audio quality.")
sys.exit(1 if issues else 0)
