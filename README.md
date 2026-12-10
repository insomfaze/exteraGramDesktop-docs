# exteraGram Desktop Plugin API

Документация Python SDK для плагинов exteraGram Desktop: https://insomfaze.github.io/exteraGramDesktop-docs/

Для нейросетей и инструментов: [`llms.txt`](https://insomfaze.github.io/exteraGramDesktop-docs/llms.txt)
(оглавление) и [`llms-full.txt`](https://insomfaze.github.io/exteraGramDesktop-docs/llms-full.txt)
(вся документация одним файлом). Каждая страница доступна и как Markdown: `<страница>.md`.

## Разработка

Нужен Node.js 22.18 или новее (скрипты на TypeScript запускаются напрямую).

```sh
npm install
npm run dev        # локальный сервер с автообновлением страниц
npm run build      # сборка в .vitepress/dist
npm run typecheck
```

Сайт собирается и публикуется GitHub Actions при каждом push в `main`.

## Устройство

- `content/` — страницы. В корне — выпущенная версия SDK, в `content/<версия>/` — ещё не вышедшая.
  Такая версия открывается только по прямой ссылке: её нет в меню, поиске и поисковиках, у неё своё
  меню с кнопкой «Обновления».
- `content/en/` — английский перевод выпущенной версии (`/en/`). Его правят вручную вместе с русской
  страницей; названия разделов на английском — поля `titleEn`/`summaryEn` в `pages.ts`.
- `.vitepress/pages.ts` — список страниц и версий: из него строятся меню, главные страницы и `llms.txt`.
- `.vitepress/config.mts` — настройки VitePress, `.vitepress/theme/` — тема в цветах exteraGram.
- `.vitepress/llms.ts` — генерация `llms.txt`, `llms-full.txt` и Markdown-копий страниц.
- `scripts/import-docs.ts` — перенос документации из `docs/` репозитория клиента:
  `node scripts/import-docs.ts <путь к docs> <версия>`.
