# Avito Aigent — лендинг Agentix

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

- `src/config.ts` — Telegram-ссылка и e-mail для всех CTA. **Перед публикацией замените `telegramUrl` на реальный контакт.**
- `src/components/FAQ.tsx` — тексты вопросов и ответов.
- `src/components/Agents.tsx` — тарифы и условия.
- `src/styles/global.css` — токены, типографика, адаптив.
- `src/assets/` — изображения и иконки из макета.

## Деплой

Репозиторий подключён к TimeWeb Cloud (Apps, static frontend). Каждый пуш в `main` запускает сборку и деплой.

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
