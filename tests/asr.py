#!/usr/bin/env python3
"""Transcribe narration clips back with DeepSeek ASR to check how the voice read them.

usage: asr.py <clip.wav>...   (prints id<TAB>text)
"""
import json, os, sys, urllib.request, uuid

URL = "https://tokendance.space/gateway/deepseek/v1/tools/asr"
key = os.environ["TOKENDANCE_API_KEY"]
for path in sys.argv[1:]:
    boundary = uuid.uuid4().hex
    data = open(path, "rb").read()
    body = (f"--{boundary}\r\nContent-Disposition: form-data; name=\"file\"; filename=\"{os.path.basename(path)}\"\r\n"
            f"Content-Type: audio/wav\r\n\r\n").encode() + data + f"\r\n--{boundary}--\r\n".encode()
    req = urllib.request.Request(URL, data=body, method="POST", headers={
        "Authorization": "Bearer " + key, "Content-Type": f"multipart/form-data; boundary={boundary}"})
    with urllib.request.urlopen(req, timeout=180) as r:
        res = json.loads(r.read())
    print(f"{os.path.basename(path)}\t{res.get('text')}\t{res.get('duration_ms')}")
