/* global chrome, search, searchUrl, siteUrl, nameFromUrl, SITE */
const $ = (id) => document.getElementById(id);
const say = (key, ...args) => chrome.i18n.getMessage(key, args);
const lang = say("lang"); // the pages open in the language of the buttons
const LAST = "last";

const make = (tag, text, cls) => {
  const e = document.createElement(tag);
  if (text != null) e.textContent = text;
  if (cls) e.className = cls;
  return e;
};

function row(item) {
  const a = make("a");
  a.href = siteUrl(item.href, "popup");
  a.target = "_blank";
  a.rel = "noopener";
  const face = make("span", [...item.label.replace(/[^\p{L}\p{N}]/gu, "")][0] || "@", "face");
  const img = make("img");
  img.alt = "";
  img.onerror = () => img.remove();
  img.src = `${SITE}/api/avatar/${item.username}`;
  face.append(img);
  const who = make("span", null, "who");
  who.append(make("b", item.label), make("span", item.sub === `@${item.username}` ? item.sub : [item.sub, `@${item.username}`].filter(Boolean).join(" · ")));
  a.append(face, who);
  const li = make("li");
  li.append(a);
  return li;
}

function clear(text) {
  $("chats").hidden = $("channels").hidden = $("all").hidden = true;
  $("note").replaceChildren(...(text ? [text] : []));
}

function examples() {
  const box = make("span", null, "try");
  for (const words of say("examples").split("|")) {
    const b = make("button", words);
    b.type = "button";
    b.onclick = () => { $("q").value = words; run(); };
    box.append(b);
  }
  clear(say("hint"));
  $("note").append(box);
}

let turn = 0;
async function run() {
  const mine = ++turn;
  const words = $("q").value.trim();
  localStorage.setItem(LAST, words);
  if (words.length < 2) return examples();
  if ($("chats").hidden && $("channels").hidden) clear(say("busy"));
  try {
    const found = await search(words, lang);
    if (mine !== turn) return;
    clear();
    for (const key of ["chats", "channels"]) {
      $(key).hidden = !found[key].length;
      $(key).querySelector("ul").replaceChildren(...found[key].map(row));
    }
    if (!found.chats.length && !found.channels.length) return clear(say("empty"));
    $("all").hidden = false;
    $("all").href = searchUrl(words, lang, "popup");
  } catch {
    if (mine === turn) clear(say("fail"));
  }
}

$("q").placeholder = say("placeholder");
$("q").setAttribute("aria-label", say("placeholder"));
$("chats").querySelector("h2").textContent = say("chats");
$("channels").querySelector("h2").textContent = say("channels");
$("all").textContent = say("all");
document.documentElement.lang = lang;

let timer;
$("q").addEventListener("input", () => { clearTimeout(timer); timer = setTimeout(run, 350); });
$("form").addEventListener("submit", (e) => {
  e.preventDefault();
  const words = $("q").value.trim();
  if (words) window.open(searchUrl(words, lang, "popup"), "_blank", "noopener");
});

// The open tab is only offered as a button: nothing is looked up until it is pressed.
chrome.tabs.query({ active: true, currentWindow: true }, ([tab]) => {
  const name = nameFromUrl((tab && tab.url) || "");
  if (!name) return;
  $("here").textContent = say("here", `@${name}`);
  $("here").hidden = false;
  $("here").onclick = () => { $("here").hidden = true; $("q").value = `@${name}`; run(); };
});

$("q").value = localStorage.getItem(LAST) || "";
$("q").select();
run();
