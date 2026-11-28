#!/usr/bin/env python3
"""Generate one narration clip per segment with DeepSeek TTS through the TokenDance gateway.

usage: tts.py <narration.json> <outdir> [--voice stella|tide] [--only s01,s02] [--force]
The key is read from TOKENDANCE_API_KEY and never written anywhere.
"""
import json, os, sys, urllib.request, time

URL = "https://tokendance.space/gateway/deepseek/v1/tools/tts"

def main():
    args = sys.argv[1:]
    src, out = args[0], args[1]
    voice = args[args.index("--voice") + 1] if "--voice" in args else "tide"
    only = set(args[args.index("--only") + 1].split(",")) if "--only" in args else None
    force = "--force" in args
    key = os.environ.get("TOKENDANCE_API_KEY")
    if not key:
        sys.exit("TOKENDANCE_API_KEY is not set")
    os.makedirs(out, exist_ok=True)
    for seg in json.load(open(src, encoding="utf-8")):
        if only and seg["id"] not in only:
            continue
        path = os.path.join(out, f"{seg['id']}.wav")
        if os.path.exists(path) and not force:
            continue
        body = json.dumps({"text": seg["tts"], "voice_id": voice, "format": "wav"}).encode()
        req = urllib.request.Request(URL, data=body, method="POST", headers={
            "Authorization": "Bearer " + key, "Content-Type": "application/json"})
        for attempt in range(4):
            try:
                with urllib.request.urlopen(req, timeout=180) as r:
                    data = r.read()
                break
            except Exception as e:  # rate limits and dropped streams: back off and retry
                print(f"{seg['id']}: attempt {attempt + 1} failed: {e}", file=sys.stderr)
                time.sleep(3 * (attempt + 1))
        else:
            sys.exit(f"{seg['id']}: giving up")
        with open(path + ".part", "wb") as f:
            f.write(data)
        os.replace(path + ".part", path)
        print(f"{seg['id']}  {len(data)} bytes")

main()
