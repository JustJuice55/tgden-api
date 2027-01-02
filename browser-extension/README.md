# TGDen browser extension

Search public Telegram channels and group chats from the browser toolbar. Free, no sign-in, no Telegram account.

- **Toolbar button**: type a topic, a city or a name and get group chats and channels with their size.
- **On a t.me page**: one click looks up the channel or chat you have open.
- **Right click** on selected words: search Telegram for them.
- **Address bar**: type `tg`, a space and your words.

Results open on [tgden.com](https://tgden.com), an independent index of public Telegram. It is not affiliated with Telegram.

## What it can access

`activeTab` (the address of the tab, only when you click the button) and `contextMenus` (the right-click item). It cannot read the pages you visit. The only thing it sends is the text you search for, to `tgden.com`. See the [privacy policy](https://tgden.com/en/privacy).

## Try it from source

1. Open `chrome://extensions` (or `edge://extensions`), turn on Developer mode, choose **Load unpacked** and pick `browser-extension/src`.
2. For Firefox 140 or newer: `python3 browser-extension/build.py`, then load `dist/tgden-firefox-*.zip` in `about:debugging`.

There is no build step beyond packing: the files in `src/` are what runs. Tests: `node --test browser-extension/tests/extension.test.cjs`.
