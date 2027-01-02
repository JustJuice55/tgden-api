// node --test browser-extension/tests/
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const SRC = path.join(__dirname, "..", "src");
const read = (f) => fs.readFileSync(path.join(SRC, f), "utf8");
const lib = require(path.join(SRC, "lib.js"));
const manifest = JSON.parse(read("manifest.json"));
const words = Object.fromEntries(["en", "ru"].map((l) => [l, JSON.parse(read(`_locales/${l}/messages.json`))]));

test("the name of the open channel is read only from public Telegram addresses", () => {
  const cases = {
    "https://t.me/durov": "durov",
    "https://t.me/durov/142": "durov",
    "https://t.me/s/durov?before=10": "durov",
    "https://telegram.me/Durov": "Durov",
    "https://durov.t.me/": "durov",
    "https://web.telegram.org/k/#@durov": "durov",
    "https://web.telegram.org/a/#-1001234567": null,
    "https://t.me/+AbCdEf123": null,
    "https://t.me/joinchat/AbCdEf123": null,
    "https://t.me/addstickers/cats": null,
    "https://t.me/c/123456/7": null,
    "https://t.me/": null,
    "https://example.com/durov": null,
    "https://nott.me/durov": null,
    "chrome://extensions": null,
    "": null,
  };
  for (const [address, name] of Object.entries(cases)) assert.equal(lib.nameFromUrl(address), name, address);
});

test("links go to the site only and say where the visitor came from", () => {
  const u = new URL(lib.searchUrl("  rent & food  ", "en", "popup"));
  assert.equal(u.origin + u.pathname, "https://tgden.com/en/search");
  assert.equal(u.searchParams.get("q"), "rent & food");
  assert.equal(u.searchParams.get("utm_source"), "browser-extension");
  assert.equal(u.searchParams.get("utm_medium"), "popup");
});

test("gambling and adult entries, foreign links and nameless rows are dropped; the exact name goes first", () => {
  const item = (username, label = username, href = `/en/channel/${username}`) => ({ username, label, href });
  const got = lib.pick({ groups: [
    { key: "channels", items: [item("other"), item("durov"), item("x1", "Casino wins"), item("bad", "Bad", "https://evil.example/"), { label: "nobody", href: "/en" }] },
    { key: "chats", items: [{ ...item("tiny"), sub: "6 members" }, { ...item("big"), sub: "6K members" }] },
    { key: "market", items: [item("lot")] },
  ] }, "@Durov");
  assert.deepEqual(got.channels.map((i) => i.username), ["durov", "other"]);
  assert.deepEqual(got.chats.map((i) => i.username), ["big"]);
  assert.deepEqual(lib.pick({}, "x"), { chats: [], channels: [] });
});

test("the extension asks for no access to the pages people read", () => {
  assert.deepEqual([...manifest.permissions].sort(), ["activeTab", "contextMenus"]);
  for (const key of ["host_permissions", "content_scripts", "optional_host_permissions"]) assert.equal(manifest[key], undefined, key);
});

test("store limits: name, summary and every text exists in both languages", () => {
  assert.deepEqual(Object.keys(words.en).sort(), Object.keys(words.ru).sort());
  for (const l of ["en", "ru"]) {
    assert.equal(words[l].lang.message, l);
    assert.ok(words[l].name.message.length <= 75, l);
    assert.ok(words[l].summary.message.length <= 132, l);
  }
  const used = [...(read("popup.js") + read("background.js")).matchAll(/(?:say|getMessage)\("(\w+)"/g)].map((m) => m[1]);
  used.push(...[...read("manifest.json").matchAll(/__MSG_(\w+)__/g)].map((m) => m[1]));
  for (const key of used) assert.ok(words.en[key], key);
});

test("texts with a place for a word declare it", () => {
  for (const l of ["en", "ru"]) for (const [key, v] of Object.entries(words[l])) {
    if (/\$[A-Za-z]+\$/.test(v.message)) assert.ok(v.placeholders, `${l}.${key}`);
  }
});

test("no remote code and nothing pasted as HTML", () => {
  for (const f of ["popup.js", "background.js", "lib.js"]) assert.doesNotMatch(read(f), /innerHTML|insertAdjacentHTML|\beval\(|new Function|document\.write/, f);
  assert.doesNotMatch(read("popup.html"), /src="https?:/);
  for (const file of Object.values(manifest.icons)) assert.ok(fs.existsSync(path.join(SRC, file)), file);
});
