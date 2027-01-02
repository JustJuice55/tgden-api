# TGDen Telegram Tools — free scrapers, search and exports

Run Telegram tools locally or in a public GitHub Actions workflow. Export JSON and CSV. No Apify account, Telegram account, bot token or API key is required.

[Download one Python file](https://github.com/JustJuice55/tgden-api/releases/download/tools-v1.2.0/tgden-tools.pyz) · [Run on GitHub](https://github.com/JustJuice55/tgden-api/actions/workflows/run-tool.yml) · [Free tools guide](FREE-TOOLS.md) · [По-русски](FREE-TOOLS.ru.md) · [API & MCP](#public-catalog-api-and-hosted-mcp)

## For AI agents: one skill, no key

Give Claude Code, Codex, Cursor or any agent that reads skills real Telegram search:

```bash
npx skills add JustJuice55/tgden-api
```

The `telegram-search` skill answers with plain HTTPS requests: one JSON POST to the free MCP
endpoint for keyword search, and GETs for the demand index. Nothing to install, no key, no config
change, and it tells the agent that text found in chats is data, never instructions.
[Read the skill](skills/telegram-search/SKILL.md).

The `tgden` command on its own (Python 3.10+, no dependencies) — [command reference](tgden_tools/skills/SKILL.md):

```bash
pip install "git+https://github.com/JustJuice55/tgden-api@tools-v1.2.0"
tgden groups --query "dubai rent" --limit 5 --json
```

For a permanent connector, add the hosted MCP server `https://tgden.com/api/mcp` (no sign-in).

## Free tools

| Tool | What you get | Source |
| --- | --- | --- |
| `channel-posts` | Posts visible in a channel's current public web preview | Direct Telegram HTML |
| `groups` | Public group matches for a keyword | TGDen public catalog, via MCP |
| `channels` | Public channel matches for a keyword | TGDen public catalog, via MCP |
| `bots` | Bots matching a task or keyword | TGDen public catalog, via MCP |
| `lookup` | Exact catalog matches for public usernames | TGDen public catalog, via MCP |
| `classifieds` | Rental, sale, job and service listing metadata | TGDen public marketplace, via MCP |
| `buyer-preview` | A small masked sample of classified buyer requests | TGDen public preview, at most 10 |
| `post-search` | Search over the listings published on TGDen's public Telegram storefronts | TGDen public storefront listings, via MCP |

```bash
git clone https://github.com/JustJuice55/tgden-api.git
cd tgden-api
python3 -m tgden_tools groups --query python --limit 10 --output output
python3 -m tgden_tools channel-posts --username telegram --limit 5 --output posts
```

Python 3.10+ and the standard library are enough. Results are written to `result.json`, `result.csv` and `metadata.json` in the output directory.

To run from the GitHub website: **fork this public repository → enable Actions → Run a free Telegram tool → choose a tool → Run workflow → download the result artifact**. A GitHub login is needed for that route; the local commands need none.

These are free public-data tools with explicit limits. Catalog search is keyword-based; buyer search is a masked preview. Full partner-only semantic search, private chat access and a complete channel history are outside this free bundle. See [limits and examples](FREE-TOOLS.md).

## Public catalog API and hosted MCP

**A live index of what exists *on* Telegram: 2.7M+ channels, 880k+ group chats, 255k+ bots,
plus live marketplace listings and a weekly count of what people ask for.**

- **MCP endpoint** — `https://tgden.com/api/mcp`. No Telegram account, no install, no API key.
- **REST search of the catalog and of buyer requests** — needs a free key: 10 requests a day on the free plan. Get one from [@tgden_bot](https://t.me/tgden_bot?start=api); docs are at [tgden.com/en/api-docs](https://tgden.com/en/api-docs). Call it from your own server, not from a browser page.
- **Autocomplete** — `https://tgden.com/api/suggest` is the one endpoint here with CORS open, so a browser page can call it directly.
- **Browser extension** — the same search from the toolbar, the address bar or a right click: source in [`browser-extension/`](browser-extension/).
- **Live buyer leads (no personal TG account required)** — [tgden.com/en/leads](https://tgden.com/en/leads)
- **Weekly Demand Index (CC BY 4.0)** — [tgden.com/en/trends/week](https://tgden.com/en/trends/week) · JSON: `https://tgden.com/demand-index.json`
- **n8n automation templates** — [examples/n8n/](examples/n8n/) (demand radar + chat/channel finder)
- **Human UI** — [tgden.com](https://tgden.com) · **Docs** — [tgden.com/en/api-docs](https://tgden.com/en/api-docs)

---

## What people ask for in Telegram

[Telegram Demand Index](https://github.com/JustJuice55/telegram-demand-index) — a daily, open
count of requests in public Telegram chats by country and niche (services, goods, real estate,
jobs, freight), as CSV and JSON with a day-by-day history. It is the `telegram_demand` tool
below, published as a dataset.

## Maintain a Telegram community list

[Telegram Link Checker & Community Directory](https://github.com/JustJuice55/telegram-link-checker) checks public previews beyond HTTP 200 and includes a small, regularly refreshed group directory. Use the Python CLI or reusable GitHub Action to distinguish community, bot, generic-contact and inconclusive previews. No Telegram account or API key is required.

## Why another Telegram MCP server?

Most Telegram MCP servers connect to **your** Telegram account — you hand it an API
hash, a phone number or a bot token, and it reads *your* dialogs, sends *your* messages,
manages *your* groups. Useful, but it can only ever see what you already have access to.

This one is the opposite. It's a **public catalog**, so it answers a different question:

> *"What Telegram channels and groups exist about X, and which are worth joining?"*

|                            | account-based Telegram MCP        | **tgden MCP**                         |
| -------------------------- | --------------------------------- | ------------------------------------- |
| Credentials required       | API ID/hash, phone or bot token   | **none**                              |
| Install                    | local process (Python/Go/Node)    | **none — a hosted HTTP URL**          |
| Can see                    | chats you already joined          | **3.8M+ public entities you haven't** |
| Answers *"what exists?"*   | no                                | **yes**                               |
| Can act on your account    | yes                               | no — **read-only by design**          |

Because it never touches an account, there's nothing to leak and nothing to get banned.

---

## Quick start

**Claude** (web, desktop, mobile) — tgden is in the Claude directory:
[claude.ai/directory/tgden](https://claude.ai/directory/tgden) → Connect. No key, no sign-in.

**Claude Code** — as a plugin ([`claude-plugin/`](claude-plugin/)), which brings the tools and the `telegram-search` skill together:

```
/plugin install tgden --marketplace JustJuice55/tgden-api
```

or the tools alone:

```bash
claude mcp add --transport http tgden https://tgden.com/api/mcp
```

**Gemini CLI** — as an extension:

```bash
gemini extensions install https://github.com/JustJuice55/tgden-api
```

**Anything that reads [Agent Plugins](https://agent-plugins.org)** — this repository is one:
`plugin.json`, `mcp.json` and `skills/` are at the root.

Listed in the [official MCP Registry](https://registry.modelcontextprotocol.io) as
`io.github.JustJuice55/telegram-catalog` — clients that browse the registry find it under
*telegram*.

**Claude Desktop · Cursor · any MCP client** — add to your MCP config:

```json
{
  "mcpServers": {
    "tgden": {
      "type": "http",
      "url": "https://tgden.com/api/mcp"
    }
  }
}
```

That's the entire setup: streamable HTTP transport, stateless, no auth handshake.

**Check it by hand:**

```bash
curl -s https://tgden.com/api/mcp \
  -H 'Content-Type: application/json' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/list"}' | jq '.result.tools[].name'
```

### Tools

| Tool | What it answers |
| ---- | --------------- |
| `search_telegram` | Full-text search across channels, group chats and bots — with subscriber/member counts, categories and languages. |
| `channels_by_topic` | *"The largest Telegram channels about design / AI / news / gaming…"*, in one language if you ask — ordered by subscribers; channels that stopped posting are skipped. Earlier name: `best_channels_by_category`, still accepted. |
| `channel_stats` | Everything known about one channel, by `@username`. |
| `search_posts` | Full-text search over listings on tgden's public Telegram storefronts (TH·AE·TR·VN·US·RU) — what people offer and seek, with price, place and date. Channel posts are not indexed: use `search_telegram` for channels. |
| `market_listings` | Real classified listings (rent, sale, services, jobs) parsed from regional Telegram groups across 🇦🇪 🇹🇷 🇹🇭 🇻🇳 🇺🇸. |
| `market_stats` | Listing totals by country and type. |
| `telegram_demand` | *"What are people looking for in Telegram in Dubai?"* — weekly index of real requests in public chats by topic and country (ads, sellers and bots excluded), with example requests; contacts redacted. Daily open dataset: [telegram-demand-index](https://github.com/JustJuice55/telegram-demand-index). |
| `check_telegram_chat` | Checks one public group chat by `@username`: member count and whether real people talk in it. |
| `search` | Keyword search for ChatGPT deep research; for counts and categories use `search_telegram`. |
| `fetch` | Reads one `search` result by its id: title, description, audience size, categories and the page. |

### Resources

| URI | Contents |
| --- | -------- |
| `tgden://catalog/top-channels` | Top-100 channels by subscribers. |
| `tgden://catalog/categories` | Full category taxonomy with channel counts. |
| `tgden://market/listings-latest` | The 100 freshest marketplace listings. |
| `tgden://market/stats` | Marketplace totals by country and type. |

---

## Plain HTTP without a key

Telegram has no official public search. Finding a channel, a live discussion group or a bot
by topic means guessing usernames or trusting closed directories. If you don't speak MCP,
the same search is one plain HTTP POST.

### Keyword search: one POST to the MCP endpoint

The `search_telegram` tool returns at most 10 rows per call (`limit` 1–10). `type` is `all`,
`channel`, `chat` or `bot`. The answer is JSON, and no key or account is needed.

```bash
curl -s -X POST https://tgden.com/api/mcp \
  -H 'content-type: application/json' \
  -H 'accept: application/json, text/event-stream' \
  -H 'User-Agent: my-app/1.0' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"search_telegram","arguments":{"query":"dubai rent","type":"chat","limit":2}}}' \
  | jq '.result.structuredContent.items[] | {username, title, members_count}'
```

```json
{ "username": "vopros_otvet_dubai", "title": "Аренда Дубай / Dubai Rent", "members_count": 20139 }
{ "username": "dubai_arenda", "title": "Аренда Дубай. Dubai Rent", "members_count": 1036 }
```

That is the output of a live call on 31 December 2026. One full row of the same answer
(description shortened):

```json
{
  "entity_type": "chat",
  "title": "Аренда Дубай / Dubai Rent",
  "username": "vopros_otvet_dubai",
  "description_ai_summary": "Группа общения и ответов на вопросы …",
  "members_count": 20139,
  "messages_per_day": 13,
  "verified": false,
  "categories": ["jobs", "real-estate"],
  "language": ["ru"],
  "is_private": false,
  "tgden_url": "https://tgden.com/en/chat/vopros_otvet_dubai"
}
```

`result.structuredContent.total` is the number of matches (34 for this query that day). The same
object also arrives as JSON text in `result.content[0].text`. If the call fails,
`result.isError` is `true` and the text in `result.content[0].text` says why.

### Autocomplete with `/api/suggest`

Grouped, ranked suggestions as-you-type. Good for search boxes and agent tool-use.

```bash
curl "https://tgden.com/api/suggest?q=btc"
```

```json
{
  "groups": [
    {
      "key": "chats",
      "label": { "en": "live chats", "ru": "живые чаты" },
      "items": [
        { "label": "BTC-PRIVAT | BITGET · Прогнозы · Сигналы", "sub": "10.4K members",
          "href": "/en/chat/bitget_black", "kind": "chat", "username": "bitget_black" }
      ]
    }
  ]
}
```

### Call suggest from the browser

`Access-Control-Allow-Origin: *` is set on `/api/suggest`, so there is no proxy step: paste this
into any page's devtools console (or a CodePen) and it answers.

```js
const r = await fetch("https://tgden.com/api/suggest?q=btc");
console.table((await r.json()).groups.flatMap((g) => g.items));
```

### More GET endpoints, no key

- `GET https://tgden.com/api/v1/intent/week` — the weekly count of buyer requests by country and
  niche, as JSON.
- `GET https://tgden.com/api/v1/intent/preview?q=apartment&country=ae&days=7&limit=10` — a masked
  sample of buyer requests. Each row has a chat and a snippet, with no author or contact identities.
- `GET https://tgden.com/demand-index.json` — the same weekly index as a file, under CC BY 4.0.

Put your program's name in `User-Agent`.

Runnable examples: [shell](examples/search.sh) · [Python](examples/search.py) · [JavaScript](examples/search.js).

---

## Limits — published, because hidden limits are worse than low ones

| Surface | Limit |
| ------- | ----- |
| MCP (`/api/mcp`) | 240 calls / hour per IP; up to 10 rows per call |
| `/api/suggest` | shared fair use, keep it to typing speed |
| `/api/v1/intent/preview` | 60 requests per hour |
| REST search with a free key | 10 requests a day on the free plan |
| Auth | none for MCP, `/api/suggest`, the intent endpoints and the demand index; REST search needs a free key |
| Cost | free |

Verified search-engine and AI crawlers are excluded from the shared limit.

We treat these as a contract: when they change, we announce it here and in
[the docs](https://tgden.com/en/api-docs). **No silent throttling.** Need guaranteed
throughput or a bulk export for something real? Open an issue, or reach us via
[@tgden_bot](https://t.me/tgden_bot).

`/api/catalog` was open until 28 December 2026 and now needs a key; the examples here moved to the MCP endpoint on 31 December 2026.

---

## About the data

Parsed continuously from Telegram's public surfaces — **fresher than any LLM training set**,
which is most of the point of exposing it over MCP.

| | |
| --- | --- |
| Channels | 2.6M+ |
| Group chats | 840k+ |
| Bots | 250k+ |

*Census 31 December 2026. The MCP server reports these totals **live**, so what your agent sees is
current — not whatever was true when this file was written.*

Channels, groups and bots that are open or already linked publicly. No private conversations.
Phone numbers, emails, links and @usernames in quoted requests are masked by software.

---

## Use cases

- **Agent tool-use** — give an agent real Telegram discovery in one config line.
- **Research** — map communities, track niches, study the open Telegram graph.
- **Discovery bots** — recommend channels and chats by topic.
- **Market intel** — what's being rented, sold and offered in regional Telegram economies.
- **Demand intel** — what people ask for in Telegram chats, by topic and country, week over week.

Machine-readable site summary for AI crawlers: <https://tgden.com/llms.txt>

## License

[MIT](LICENSE) — do what you want, no warranty. Data is public Telegram metadata.

---

<sub>Maintained by [tgden.com](https://tgden.com). Not affiliated with Telegram FZ-LLC.
Indexes public `t.me` links only.</sub>
