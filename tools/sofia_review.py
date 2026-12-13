#!/usr/bin/env python3
"""Build the kitchen screen's Sofía review set from the Sofía course content.

Usage: python3 tools/sofia_review.py <path-to-tu-camino>/content > review.json

The output is saved on the hub at /config/pik_sofia/review.json and served to the
card by the pik_sofia component behind Home Assistant login. It is never
committed here: the course is private. Text is copied exactly as authored.
"""
import json
import os
import re
import sys


def segs(block):
    """Text as [[lang, text], ...] so Spanish can be set apart; falls back to body."""
    body = (block or {}).get("body") or ""
    plan = (block or {}).get("spokenPlan") or []
    joined = "".join(str(p.get("text") or "") for p in plan)
    if plan and joined.strip() == body.strip():
        return [[p.get("lang") or "en", p.get("text") or ""] for p in plan]
    return [["en", body]]


def main(content_dir):
    manifest = json.load(open(os.path.join(content_dir, "manifest.json")))
    modules, items = [], []
    for m in sorted(manifest["modules"], key=lambda x: x["ord"]):
        data = json.load(open(os.path.join(content_dir, m["file"])))
        idx = len(modules)
        n = 0
        for sc in (data.get("reviewScenarios") or {}).values():
            choices = sc.get("choices") or []
            fb = sc.get("feedbackByChoice") or {}
            prompt = (sc.get("prompt") or {}).get("body")
            if not prompt or len(choices) < 2 or sum(1 for c in choices if c.get("correct")) != 1:
                continue
            if any(not c.get("text") or c.get("id") not in fb for c in choices):
                continue
            items.append([idx, segs(sc["prompt"]),
                          [[c["text"], 1 if c.get("correct") else 0, segs(fb[c["id"]])] for c in choices]])
            n += 1
        num = int(re.search(r"_m(\d+)$", m["id"]).group(1))
        modules.append({"id": m["id"], "level": m["level"].upper(), "num": num, "title": m["title"], "n": n})
    json.dump({"v": 1, "version": manifest.get("version", ""), "modules": modules, "items": items},
              sys.stdout, ensure_ascii=False, separators=(",", ":"))


if __name__ == "__main__":
    main(sys.argv[1])
