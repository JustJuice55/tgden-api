// Shared by the popup and the background script. No data leaves the browser except the words being searched.
const SITE = "https://tgden.com";

// Gambling and adult entries stay out of the results.
const SKIP = /casino|toss\b|colou?r trading|teen ?patti|rummy|aviator|1xbet|jackpot|lotter|bet(ting)?\b|slot|gambl|dating|zoosk|18\+|\bsex|escort|porn|onlyfans|казино|ставк|вписк|знакомств|интим|эскорт|секс|порно/i;

// t.me addresses that are not a channel, a chat or a bot.
const NOT_A_NAME = new Set(["joinchat", "addstickers", "addemoji", "addtheme", "addlist", "share", "proxy", "socks", "login", "setlanguage", "confirmphone", "invoice", "contact", "boost", "giftcode", "nft"]);

function siteUrl(path, medium) {
  const u = new URL(path, SITE);
  u.searchParams.set("utm_source", "browser-extension");
  u.searchParams.set("utm_medium", medium);
  return u.href;
}

function searchUrl(query, lang, medium) {
  return siteUrl(`/${lang}/search?q=${encodeURIComponent(query.trim())}`, medium);
}

// "https://t.me/s/durov/12" -> "durov"; private links, stickers and other sites -> null.
function nameFromUrl(address) {
  let u;
  try { u = new URL(address); } catch { return null; }
  const host = u.hostname.toLowerCase();
  let name = null;
  if (host === "web.telegram.org") name = (u.hash.match(/^#@(\w+)/) || [])[1];
  else if (["t.me", "telegram.me", "telegram.dog"].includes(host)) {
    const parts = u.pathname.split("/").filter(Boolean);
    name = parts[0] === "s" ? parts[1] : parts[0];
  } else if (host.endsWith(".t.me")) name = host.slice(0, -5);
  if (!name || NOT_A_NAME.has(name.toLowerCase())) return null;
  return /^[A-Za-z][A-Za-z0-9_]{3,31}$/.test(name) ? name : null;
}

// The site's answer -> two short lists. An exact @name goes first.
function pick(answer, query) {
  const wanted = query.trim().replace(/^@/, "").toLowerCase();
  const list = (key) => {
    const group = (answer.groups || []).find((g) => g.key === key);
    return ((group && group.items) || [])
      .filter((i) => i.username && i.href && i.href.startsWith("/") && !SKIP.test(`${i.label} ${i.username}`))
      // A chat of a few dozen people is rarely what anyone is looking for, unless it was called by name.
      .filter((i) => !/^\d{1,2}\s/.test(i.sub || "") || i.username.toLowerCase() === wanted)
      .sort((a, b) => (b.username.toLowerCase() === wanted) - (a.username.toLowerCase() === wanted))
      .slice(0, 4);
  };
  return { chats: list("chats"), channels: list("channels") };
}

async function search(query, lang) {
  const r = await fetch(`${SITE}/api/suggest?locale=${lang}&q=${encodeURIComponent(query.trim())}`, { credentials: "omit" });
  if (!r.ok) throw new Error(String(r.status));
  return pick(await r.json(), query);
}

if (typeof module !== "undefined") module.exports = { siteUrl, searchUrl, nameFromUrl, pick, SKIP };
