#!/usr/bin/env python3
"""Minimal zero-dependency A2A client for SimPig (Python 3 stdlib)."""
import json
import urllib.request

A2A_URL = "https://simpig.com/api/a2a"


def send_skill(skill: str, payload: dict) -> dict:
    body = json.dumps(
        {
            "jsonrpc": "2.0",
            "id": 1,
            "method": "SendMessage",
            "params": {
                "message": {
                    "role": "user",
                    "parts": [{"data": {"skill": skill, "input": payload}}],
                }
            },
        }
    ).encode("utf-8")
    req = urllib.request.Request(
        A2A_URL,
        data=body,
        headers={"Content-Type": "application/json", "Accept": "application/json"},
        method="POST",
    )
    with urllib.request.urlopen(req, timeout=15) as resp:
        return json.loads(resp.read().decode("utf-8"))


if __name__ == "__main__":
    result = send_skill("search_destinations", {"query": "Japan", "currency": "USD"})
    print(json.dumps(result, indent=2))
