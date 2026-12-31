#!/usr/bin/env python3
"""Search the tgden Telegram catalog through the public MCP endpoint. No API key needed. Stdlib only.

Usage: python search.py "crypto"
"""
import json
import sys
import urllib.request

MCP = "https://tgden.com/api/mcp"


def search(query: str, limit: int = 5, kind: str = "all") -> list[dict]:
    body = {"jsonrpc": "2.0", "id": 1, "method": "tools/call",
            "params": {"name": "search_telegram", "arguments": {"query": query, "type": kind, "limit": limit}}}
    # Always send a real User-Agent — the CDN rejects the default library UA.
    req = urllib.request.Request(MCP, data=json.dumps(body).encode("utf-8"), method="POST", headers={
        "Content-Type": "application/json",
        "Accept": "application/json, text/event-stream",
        "User-Agent": "tgden-api-example/1.0",
    })
    with urllib.request.urlopen(req, timeout=15) as resp:
        result = json.load(resp)["result"]
    if result.get("isError"):
        raise RuntimeError(result["content"][0]["text"])
    return result["structuredContent"].get("items", [])


if __name__ == "__main__":
    q = sys.argv[1] if len(sys.argv) > 1 else "crypto"
    for it in search(q):
        print(f"@{it.get('username') or '—':<20} {it.get('title', '')}")
