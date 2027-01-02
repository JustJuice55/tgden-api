# Store texts

Name and summary come from `src/_locales/*/messages.json`. Category: Search tools (Chrome, Firefox) / Productivity (Edge).
Privacy policy: https://tgden.com/en/privacy · Support: hello@tgden.com · Site: https://tgden.com

## English

Telegram has millions of public channels and group chats, and its own search mostly matches names. TGDen looks them up by topic, so you can find a chat for a city, a job or a hobby without knowing what it is called.

What you can do:
• Click the button and type two or three words. You get group chats with their member counts, and channels.
• Open any t.me page and click the button to look up that channel or chat.
• Select words on a page, right-click, and search Telegram for them.
• Type tg and a space in the address bar, then your words.

It works in many languages. Use the one that people in the chat speak.

It is free. There is no sign-in and you do not need a Telegram account to search.

Privacy: the extension sends only the words you search for to tgden.com. It cannot read the pages you visit and has no trackers.

Results open on tgden.com, where you can see what a chat is about and how active it is before you join. TGDen is an independent search engine for public Telegram and is not affiliated with Telegram. Private messages and secret chats are never searched. Gambling and adult entries are left out of the results.

## Русский

В Telegram миллионы открытых каналов и чатов, а его собственный поиск смотрит в основном на названия. TGDen ищет по теме: так можно найти чат про город, работу или увлечение, не зная, как он называется.

Что умеет:
• Нажмите на значок и введите два-три слова. Появятся чаты с числом участников и каналы.
• Откройте любую страницу t.me и нажмите на значок, чтобы найти этот канал или чат.
• Выделите слова на странице, нажмите правую кнопку и поищите их в Telegram.
• Введите в адресной строке tg, пробел и свои слова.

Поиск работает на многих языках. Пишите на том, на котором говорят в чате.

Расширение бесплатное. Входить никуда не нужно, аккаунт Telegram для поиска тоже не нужен.

О данных: расширение отправляет на tgden.com только слова, которые вы ищете. Страницы, которые вы открываете, оно не читает, счётчиков в нём нет.

Результаты открываются на tgden.com: там видно, о чём чат и насколько он живой, ещё до вступления. TGDen — независимый поисковик по открытому Telegram, с самим Telegram он не связан. Личные сообщения и секретные чаты в поиск не попадают. Азартные игры и материалы для взрослых в результатах не показываются.

## Answers for the reviewers

- Single purpose: search public Telegram channels and group chats on tgden.com.
- `activeTab`: when the user clicks the toolbar button on a t.me page, the popup reads the tab's address to offer a search for that channel's name.
- `contextMenus`: adds "Search Telegram for …" to the menu for selected text.
- Remote code: none. Data: search text is sent to tgden.com over HTTPS to return results; it is not sold or used for anything else.
- Testing: no account needed. Type "remote jobs" in the popup; or open https://t.me/s/telegram and click the button.
