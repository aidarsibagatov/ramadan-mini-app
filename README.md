# Ramadan Telegram Mini App

React + Vite мини-приложение для Рамадана (Telegram WebApp):
- трекер привычек,
- календарь прогресса,
- раздел с дуа,
- AI-помощник.

## Запуск

```bash
npm install
npm run dev
```

## Сборка

```bash
npm run build
npm run preview
```

## Переменные окружения

Создайте `.env`:

```bash
VITE_GEMINI_API_KEY=your_gemini_api_key
```

## Telegram Mini App

SDK подключен в `index.html`:
- `https://telegram.org/js/telegram-web-app.js`

В приложении используются:
- `window.Telegram.WebApp.ready()`
- `window.Telegram.WebApp.expand()`
- `window.Telegram.WebApp.sendData(...)` для отправки прогресса боту.

## Важно про токен бота

Токен Telegram бота **нельзя хранить во фронтенде** (в React-коде или публичном `.env`).
Его нужно держать только на сервере/в BotFather-инфраструктуре.
Если токен уже был опубликован, обязательно перевыпустите (revoke/regenerate) его в BotFather.
