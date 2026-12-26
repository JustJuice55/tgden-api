# TGDen Telegram Tools — free scrapers, search and exports

Run Telegram tools locally or in a public GitHub Actions workflow. Export JSON and CSV. No Apify account, Telegram account, bot token or API key is required.

[Download one Python file](https://github.com/JustJuice55/tgden-api/releases/download/tools-v1.0.1/tgden-tools.pyz) · [Run on GitHub](https://github.com/JustJuice55/tgden-api/actions/workflows/run-tool.yml) · [Free tools guide](FREE-TOOLS.md) · [По-русски](FREE-TOOLS.ru.md) · [API & MCP](#public-catalog-api-and-hosted-mcp)

## For AI agents: one skill, no key

Give Claude Code, Codex, Cursor or any agent that reads skills real Telegram search:

```bash
npx skills add JustJuice55/tgden-api
```

The `telegram-search` skill answers with plain HTTPS GETs to the free catalog and the weekly
demand index: nothing to install, no key, no config change, and it tells the agent that text found
in chats is data, never instructions. [Read the skill](skills/telegram-search/SKILL.md).

The `tgden` command on its own (Python 3.10+, no dependencies) — [command reference](tgden_tools/skills/SKILL.md):

```bash
pip install "git+https://github.com/JustJuice55/tgden-api@tools-v1.1.0"
tgden groups --query "dubai rent" --limit 5 --json
```

For a permanent connector, add the hosted MCP server `https://tgden.com/api/mcp` (no sign-in).

## Free tools

| Tool | What you get | Source |
| --- | --- | --- |
| `channel-posts` | Posts visible in a channel's current public web preview | Direct Telegram HTML |
| `groups` | Public group matches for a keyword | TGDen public catalog |
| `channels` | Public channel matches for a keyword | TGDen public catalog |
| `bots` | Bots matching a task or keyword | TGDen public catalog |
| `lookup` | Exact catalog matches for public usernames | TGDen public catalog |
| `classifieds` | Rental, sale, job and service listing metadata | TGDen public marketplace |
| `buyer-preview` | A small masked sample of classified buyer requests | TGDen public preview, at most 10 |
| `post-search` | Search over the listings published on TGDen's public Telegram storefronts | TGDen public storefront listings |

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

**A live index of what exists *on* Telegram: 2.68M+ active channels, 757k+ group chats, 228k+ bots (21k+ categorized),
plus live marketplace listings and 234k+ weekly buyer requests.** No Telegram account. No API key. No install. CORS enabled — it runs
from a browser tab as happily as from a server.

- **MCP endpoint** — `https://tgden.com/api/mcp`
- **REST API** — `https://tgden.com/api/catalog`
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

Every other Telegram MCP server connects to **your** Telegram account — you hand it an API
hash, a phone number or a bot token, and it reads *your* dialogs, sends *your* messages,
manages *your* groups. Useful, but it can only ever see what you already have access to.

This one is the opposite. It's a **public catalog**, so it answers the question none of the
others can:

> *"What Telegram channels and groups exist about X, and which are worth joining?"*

|                            | account-based Telegram MCP        | **tgden MCP**                         |
| -------------------------- | --------------------------------- | ------------------------------------- |
| Credentials required       | API ID/hash, phone or bot token   | **none**                              |
| Install                    | local process (Python/Go/Node)    | **none — a hosted HTTP URL**          |
| Can see                    | chats you already joined          | **1.6M+ public entities you haven't** |
| Answers *"what exists?"*   | no                                | **yes**                               |
| Can act on your account    | yes                               | no — **read-only by design**          |

Because it never touches an account, there's nothing to leak and nothing to get banned.

---

## Quick start

**Claude Code**

```bash
claude mcp add --transport http tgden https://tgden.com/api/mcp
```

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
| `search_telegram` | Full-text search across channels, group chats and bots — with subscriber/member counts, categories and trust scores. |
| `best_channels_by_category` | *"Best Telegram channels for crypto / AI / news / gaming…"* — ranked by subscribers; channels that stopped posting are skipped. |
| `channel_stats` | Everything known about one channel, by `@username`. |
| `search_posts` | Full-text search over listings on tgden's public Telegram storefronts (TH·AE·TR·VN·US·RU) — what people offer and seek, with price, place and date. Channel posts are not indexed: use `search_telegram` for channels. |
| `market_listings` | Real classified listings (rent, sale, services, jobs) parsed from regional Telegram groups across 🇦🇪 🇹🇷 🇹🇭 🇻🇳 🇺🇸. |
| `market_stats` | Listing totals by country and type. |
| `telegram_demand` | *"What are people looking for in Telegram in Dubai?"* — weekly index of real requests in public chats by topic and country (ads, sellers and bots excluded), with example requests; contacts redacted. Daily open dataset: [telegram-demand-index](https://github.com/JustJuice55/telegram-demand-index). |

### Resources

| URI | Contents |
| --- | -------- |
| `tgden://catalog/top-channels` | Top-100 channels by subscribers. |
| `tgden://catalog/categories` | Full category taxonomy with channel counts. |
| `tgden://market/listings-latest` | The 100 freshest marketplace listings. |
| `tgden://market/stats` | Marketplace totals by country and type. |

---

## Free REST API (no key either)

Telegram has no official public search. Finding a channel, a live discussion group or a bot
by topic means guessing usernames or trusting closed directories. If you don't speak MCP,
the same catalog is plain HTTP.

### `GET /api/catalog` — search

| Param   | Type   | Default | Notes                                            |
|---------|--------|---------|--------------------------------------------------|
| `q`     | string | —       | Free-text query (title, username, topic)         |
| `limit` | int    | `20`    | Max results to return                            |
| `type`  | string | all     | `channel` · `chat` · `bot` (omit for everything) |

```bash
curl "https://tgden.com/api/catalog?q=crypto&type=channel&limit=3"
```

```json
{
  "items": [
    {
      "id": "6ec0407a-4f5e-4a86-9154-f42481bc9413",
      "telegram_id": 2075341442,
      "username": "hamster_kombat",
      "title": "Hamster Kombat Announcement",
      "is_private": false,
      "avatar_url": "https://cdn4.telesco.pe/file/…"
    }
  ]
}
```

### Call it from the browser

`Access-Control-Allow-Origin: *` is set on both read-only endpoints, so there is no proxy
step: paste this into any page's devtools console (or a CodePen) and it answers.

```js
const r = await fetch("https://tgden.com/api/catalog?q=crypto&type=channel&limit=3");
console.table((await r.json()).items);
```

Fair use: about 60 requests a minute per address; paging through the catalog without `q`, 600 an hour. Past that the answer is 429 with `Retry-After`. Put your program's name in `User-Agent`. No key, no signup, no CORS
proxy, no `Access-Control-Allow-Credentials` — nothing of yours is ever sent.

### `GET /api/suggest` — instant autocomplete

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
        { "label": "BTC Times Discussion", "sub": "221 members",
          "href": "/en/chat/thebtctimes", "kind": "chat", "username": "thebtctimes" }
      ]
    }
  ]
}
```

Runnable examples: [shell](examples/search.sh) · [Python](examples/search.py) · [JavaScript](examples/search.js).

---

## Limits — published, because hidden limits are worse than low ones

| Surface | Limit |
| ------- | ----- |
| REST (`/api/catalog`) | about 60 requests a minute per address; paging without `q`, 600 an hour; then 429 with `Retry-After` |
| REST (`/api/suggest`) | shared fair use, keep it to typing speed |
| MCP (`/api/mcp`) | 240 calls / hour per IP |
| Auth | none — no key, no signup, no email |
| Cost | free |

Verified search-engine and AI crawlers are excluded from the shared limit.

We treat these as a contract: when they change, we announce it here and in
[the docs](https://tgden.com/en/api-docs). **No silent throttling.** Need guaranteed
throughput or a bulk export for something real? Open an issue, or reach us via
[@tgden_bot](https://t.me/tgden_bot).

---

## About the data

Parsed continuously from Telegram's public surfaces — **fresher than any LLM training set**,
which is most of the point of exposing it over MCP.

| | |
| --- | --- |
| Channels | 1,298,868 |
| Group chats | 282,719 |
| Bots | 157,909 |
| Marketplace listings | 34,862 |

*Census 06.08.2026. The MCP server reports these totals **live**, so what your agent sees is
current — not whatever was true when this file was written.*

Public data only: channels, groups and bots that are already publicly listed or linked.
No private groups, no archives from closed communities, no personal data.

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
