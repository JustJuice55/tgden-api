#!/usr/bin/env python3
"""Packs the extension for the stores: one zip for Chrome and Edge, one for Firefox."""
import json
import zipfile
from pathlib import Path

HERE = Path(__file__).resolve().parent
SRC = HERE / "src"
OUT = HERE / "dist"


def manifest(target: str) -> dict:
    m = json.loads((SRC / "manifest.json").read_text("utf-8"))
    if target == "firefox":
        m["background"] = {"scripts": ["lib.js", "background.js"]}
        m["browser_specific_settings"] = {
            "gecko": {
                "id": "extension@tgden.com",
                "strict_min_version": "140.0",
                # The words you type go to tgden.com to be searched; nothing else is sent.
                "data_collection_permissions": {"required": ["searchTerms"]},
            }
        }
    return m


def build(target: str) -> Path:
    OUT.mkdir(exist_ok=True)
    m = manifest(target)
    path = OUT / f"tgden-{target}-{m['version']}.zip"
    with zipfile.ZipFile(path, "w", zipfile.ZIP_DEFLATED) as z:
        for f in sorted(SRC.rglob("*")):
            if not f.is_file() or f.name.startswith("."):
                continue
            name = f.relative_to(SRC).as_posix()
            body = json.dumps(m, ensure_ascii=False, indent=2).encode() if name == "manifest.json" else f.read_bytes()
            # A fixed date: the same sources always give the same file.
            z.writestr(zipfile.ZipInfo(name, (2027, 1, 1, 0, 0, 0)), body, zipfile.ZIP_DEFLATED)
    return path


if __name__ == "__main__":
    for target in ("chrome", "firefox"):
        p = build(target)
        print(p.relative_to(HERE), p.stat().st_size)
