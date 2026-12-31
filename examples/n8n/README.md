# TGDen n8n Workflow Templates

Free, ready-to-import n8n workflows powered by [TGDen](https://tgden.com) — **no Telegram account, no bot token, and no API key required**.

## Templates

1. **`01_telegram_buyer_demand_radar_n8n.json`**
   - Pulls live weekly buyer-demand counts from `https://tgden.com/demand-index.json` (CC BY 4.0).
   - Filters by `targetNiche` and `targetCountry`, ranks top markets, and outputs a ready-to-send digest for Telegram, Slack, or Google Sheets.
2. **`02_telegram_lead_chat_finder_n8n.json`**
   - Sends one POST to `https://tgden.com/api/mcp` (MCP `search_telegram` with `query`, `type=chat|channel|bot|all` and `limit` up to 10).
   - Outputs normalized rows (`title`, `username`, `members_count`, `categories`, `tg_url`, `tgden_url`, `summary`) ready for Google Sheets, Airtable, or CRM enrichment.

## How to Import

1. Open n8n → **Workflows** → **Add workflow** → **⋮** → **Import from File**.
2. Select either JSON file above.
3. Click **Execute Workflow** (or connect the final node to your Telegram Bot / Slack / Google Sheets node).

## Resources

- Live buyer requests in Telegram chats: https://tgden.com/en/leads
- Weekly Telegram Demand Index (CC BY 4.0): https://tgden.com/en/trends/week
- Hosted MCP server (Claude / ChatGPT / Cursor): `https://tgden.com/api/mcp`
- Free API docs: https://tgden.com/en/api-docs
