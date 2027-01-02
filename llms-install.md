# Install the TGDen MCP server (instructions for AI agents)

TGDen is a hosted MCP server. There is nothing to clone, build or run, and no API key or account is needed.

- Name: `tgden`
- URL: `https://tgden.com/api/mcp`
- Transport: Streamable HTTP
- All tools are read-only

## Cline

**CLI.** Run one command:

```bash
cline mcp install tgden --transport streamableHttp https://tgden.com/api/mcp --yes
```

**VS Code or JetBrains extension.** Add this to the Cline MCP settings file (MCP Servers → Configure → Configure MCP Servers), keeping the servers that are already there:

```json
{
  "mcpServers": {
    "tgden": {
      "type": "streamableHttp",
      "url": "https://tgden.com/api/mcp"
    }
  }
}
```

Set `type` exactly as shown. Without it Cline may treat the URL as an older SSE server.

## Other clients

Use the URL above as a remote (Streamable HTTP) server. If the client only starts local commands, use `npx -y mcp-remote https://tgden.com/api/mcp`.

## Check that it works

Ask: "Find large Telegram channels about data science". The answer should come from the `search_telegram` tool.
