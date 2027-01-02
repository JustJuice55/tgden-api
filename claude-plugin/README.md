# TGDen for Claude

Find public Telegram channels, group chats and bots from a conversation with Claude, check whether a
chat is alive before you join it, and see what people are asking for in Telegram by country and topic.

It is made for people who move to a new city, look for a professional community, or research a market.

## What you can ask

- "Find Telegram chats about renting a flat in Dubai."
- "Which large Telegram channels write about data science in English?"
- "Is the Telegram chat @balichat real people or mostly ads?"
- "What are people in Thailand asking for in Telegram chats this week?"
- "Show apartments for rent in Phuket that were posted in Telegram."

Claude answers with real handles, member counts and links, so you can open each chat yourself.

## Install

```
/plugin install tgden --marketplace JustJuice55/tgden-api
```

## What the plugin contains

- **One remote server**, `https://tgden.com/api/mcp`, with ten read-only tools: search for channels,
  chats and bots, a check of one group chat, the numbers of one channel, channels by topic, requests
  by country and topic, and public classified listings by words, country or type.
- **One skill**, `telegram-search`, which tells Claude how to word a search, how to show the results
  and which limits to name.

It has no hooks and no scripts, runs nothing on your computer and installs no packages.

## What it sends

When Claude calls a tool, it sends the search words, or the chat or channel handle, to `tgden.com`
over HTTPS. Nothing else from your conversation or your files is sent. You need no Telegram account,
no TGDen account and no key. TGDen does not keep the text of these requests, apart from short records
about errors; the [privacy policy](https://tgden.com/en/privacy) has the details.

## Limits

- The index covers channels and groups that are open, and chats that anyone can enter through a
  published link. It has no access to private conversations.
- It cannot join a chat, send a message or read your Telegram.
- Member counts are snapshots of the catalogue, not live numbers.
- Example requests are short quotes. Contacts are masked and the author is not named.
- Adult, dating and gambling entries are left out.
- Some chats are too quiet or too new to be judged, and the answer then says so.
- 240 calls per hour from one address.

TGDen is independent. It is not affiliated with, endorsed by or sponsored by Telegram.

Questions: [hello@tgden.com](mailto:hello@tgden.com) or the [support page](https://tgden.com/en/support).
