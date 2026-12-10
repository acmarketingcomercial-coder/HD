#!/usr/bin/env python3
"""Verify private assets against the approved immutable manifest. Standard library only."""
from pathlib import Path
import hashlib, json, sys
ROOT = Path(__file__).resolve().parents[1]
manifest = json.loads((ROOT/"assets"/"manifest.json").read_text(encoding="utf-8"))
errors=0
for item in manifest["assets"]:
    f = ROOT/item["path"]
    if not f.is_file():
        print(f"MISSING: {item['path']}")
        errors+=1
        continue
    h = hashlib.sha256()
    with f.open("rb") as stream:
        for part in iter(lambda: stream.read(1024*1024), b""):
            h.update(part)
    verified=h.hexdigest()==item["sha256"]
    print(f"{'OK' if verified else 'HASH-MISMATCH'}: {item['path']} | bytes={f.stat().st_size} | sha256={h.hexdigest()}")
    if not verified: errors+=1
print("Voice supplied: check original V03 content by listening and word-for-word comparison; SHA256 integrity alone is not approval.") if (ROOT/"assets"/"private"/"narracao_v03_fornecida_pendente_conferencia.mp3").exists() else print("MISSING: user-supplied V03 narration. Recheck V2 ZIP extraction.")
if errors:
    print(f"FAILED: {errors} input assets missing or mismatched")
    sys.exit(2)
print("Asset integrity verified; this does NOT validate medical content, rights, narration, or output.")
