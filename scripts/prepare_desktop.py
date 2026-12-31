#!/usr/bin/env python3
"""Stage the existing site for Tauri without editing its source files."""
from pathlib import Path
import argparse
import shutil
import sys

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "desktop-dist"

parser = argparse.ArgumentParser()
parser.add_argument("--require-v2", action="store_true",
                    help="Fail if the sibling v2 OCR assets are missing.")
args = parser.parse_args()

if not (ROOT / "v4" / "index.html").is_file():
    sys.exit("ERROR: v4/index.html is missing.")
if not (ROOT / "index.html").is_file():
    sys.exit("ERROR: root index.html is missing.")

if OUT.exists():
    shutil.rmtree(OUT)
OUT.mkdir(parents=True)
shutil.copy2(ROOT / "index.html", OUT / "index.html")
shutil.copytree(ROOT / "v4", OUT / "v4")
for d in ("sinora", "warraq", "naqsh"):
    if (ROOT / d).is_dir():
        shutil.copytree(ROOT / d, OUT / d, ignore=shutil.ignore_patterns("_handoff"))
v2 = ROOT / "v2"
if v2.is_dir():
    shutil.copytree(v2, OUT / "v2")
elif args.require_v2:
    sys.exit("ERROR: v2/ is missing. OCR needs these local files for offline use.")
else:
    print("WARNING: v2/ is absent; the app shell and other tools are staged, but OCR assets are not.")
print(f"Staged app at {OUT}")
print("No source files were modified.")
