#!/usr/bin/env bash
# Search the tgden Telegram catalog through the public MCP endpoint. No API key needed.
# Usage: ./search.sh "crypto"
set -euo pipefail
Q="${1:-crypto}"
BODY=$(jq -n --arg q "$Q" '{jsonrpc: "2.0", id: 1, method: "tools/call", params: {name: "search_telegram", arguments: {query: $q, type: "all", limit: 5}}}')
curl -s -X POST https://tgden.com/api/mcp \
  -H 'content-type: application/json' \
  -H 'accept: application/json, text/event-stream' \
  -H 'User-Agent: tgden-api-example/1.0' \
  -d "$BODY" \
  | jq -r '.result.structuredContent.items[] | "@\(.username // "—")  \(.title)"'
