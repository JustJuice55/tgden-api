/* global importScripts, chrome, search, searchUrl, siteUrl */
if (typeof importScripts === "function") importScripts("lib.js");

const lang = () => chrome.i18n.getMessage("lang");
const xml = (s) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;" })[c]);

chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.removeAll(() =>
    chrome.contextMenus.create({ id: "find", contexts: ["selection"], title: chrome.i18n.getMessage("menu", ["%s"]) }));
});

chrome.contextMenus.onClicked.addListener((info) => {
  const words = (info.selectionText || "").replace(/\s+/g, " ").trim().slice(0, 120);
  if (words) chrome.tabs.create({ url: searchUrl(words, lang(), "menu") });
});

let turn = 0;
chrome.omnibox.onInputChanged.addListener((text, suggest) => {
  const mine = ++turn;
  if (text.trim().length < 2) return;
  // Wait for a pause in typing: one question to the site instead of one per letter.
  setTimeout(async () => {
    if (mine !== turn) return;
    try {
      const found = await search(text, lang());
      if (mine !== turn) return;
      suggest([...found.chats, ...found.channels].slice(0, 6).map((i) => ({
        content: siteUrl(i.href, "omnibox"),
        // Firefox shows the text as is, Chrome reads it as XML.
        description: typeof importScripts === "function" ? `${xml(i.label)} <dim>${xml(i.sub || "")}</dim>` : `${i.label} · ${i.sub || ""}`,
      })));
    } catch { /* the address bar simply shows no hints */ }
  }, 300);
});

chrome.omnibox.onInputEntered.addListener((text, where) => {
  const url = text.startsWith("https://tgden.com/") ? text : searchUrl(text, lang(), "omnibox");
  if (where === "currentTab") chrome.tabs.update({ url });
  else chrome.tabs.create({ url, active: where === "newForegroundTab" });
});
