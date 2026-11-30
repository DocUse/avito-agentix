# AIgent – лендинг AI-агента для Авито

Одностраничный сайт AI-агента для Авито. Свёрстан по макету Figma, адаптирован под мобильные устройства.

## Стек

- React 19 + TypeScript
- Vite 6
- Чистый CSS с дизайн-токенами (без UI-фреймворков)
- Self-hosted Roboto (woff2)

## Локальный запуск

```bash
npm install
npm run dev
```

Сборка:

```bash
npm run build
npm run preview
```

## Что где править

- `src/config.ts` – Telegram-ссылка и e-mail для всех CTA. **Перед публикацией замените `telegramUrl` на реальный контакт.**
- `src/components/FAQ.tsx` – тексты вопросов и ответов.
- `src/components/Agents.tsx` – карточки выбора агента и модальное окно готового агента.
- `src/styles/global.css` – токены, типографика, адаптив.
- `src/styles/flow.css` – страницы «Собрать агента под себя», модальные окна и моушен.
- `public/motion/publication/` – моушен-демонстрация.
- `src/assets/` – изображения и иконки из макета.

## Деплой

- Живой сайт: https://avi-aigent.ru/
- TimeWeb Cloud: приложение `Avito AIgent`, проект `Avito AIgent`
- Основной домен: `https://avi-aigent.ru/` (технический домен TimeWeb остаётся резервным)
- Сборка: `npm ci && npm run build`, каталог `/dist`
- Каждый пуш в `main` запускает авто-деплой через GitHub-интеграцию TimeWeb.
- CI: `.github/workflows/ci.yml` проверяет сборку на GitHub Actions.

> Технический домен TimeWeb можно заменить на собственный в настройках приложения. После смены домена обновите canonical/OG-URL и `public/sitemap.xml`.

- Build command: `npm ci && npm run build`
- Index dir: `/dist`
- Node: 22

## Структура

```
src/
  components/   секции страницы и UI-компоненты
  assets/       изображения, иконки, шрифты
  styles/       глобальные стили
  config.ts     контакты и ссылки
```
