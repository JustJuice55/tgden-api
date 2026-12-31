#!/usr/bin/env node
// Search the tgden Telegram catalog through the public MCP endpoint. No API key needed. Node 18+ (built-in fetch).
// Usage: node search.js "crypto"

const MCP = "https://tgden.com/api/mcp";

async function search(query, { limit = 5, type = "all" } = {}) {
  const res = await fetch(MCP, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json, text/event-stream" },
    body: JSON.stringify({
      jsonrpc: "2.0",
      id: 1,
      method: "tools/call",
      params: { name: "search_telegram", arguments: { query, type, limit } },
    }),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const { result } = await res.json();
  if (result.isError) throw new Error(result.content[0].text);
  return result.structuredContent.items ?? [];
}

const q = process.argv[2] || "crypto";
for (const it of await search(q)) {
  console.log(`@${(it.username || "—").padEnd(20)} ${it.title || ""}`);
}
