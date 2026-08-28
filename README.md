# Kebap Haus — Bad Kissingen

Премиальный одностраничный сайт кебабной. Next.js 14 (App Router) + React 18 + TypeScript + TailwindCSS.

## Быстрый старт

1. Открой папку `kebap-haus` в VS Code.
2. В терминале VS Code выполни:

```bash
npm install
npm run dev
```

3. Открой http://localhost:3000

## Продакшен-сборка

```bash
npm run build
npm start
```

Для деплоя проще всего использовать Vercel: `npx vercel`.

## Структура

- `app/page.tsx` — сборка всех секций страницы
- `app/globals.css` — дизайн-система: палитра, типографика, кинематографичные анимации (hero-таймлайн, reveal-эффекты, tilt, marquee)
- `components/` — секции: Nav, Hero (canvas-частицы, параллакс, intro-таймлайн), Marquee, Signature, MenuSection, Gallery, Story, Contact, Footer
- `components/Reveal.tsx` — scroll-reveal через IntersectionObserver (варианты: fade, blur, mask, wipe, zoom, left, right)
- `components/Tilt.tsx` — 3D-tilt карточек за курсором
- `lib/menu.ts` — данные меню (цены/позиции правятся здесь)
- `public/img/` — оптимизированные фотографии

## Что проверить перед запуском в продакшен

- **Часы работы** в секции Kontakt (`components/Contact.tsx`) — сейчас указано «Täglich bis 21:30 Uhr», уточни у клиента.
- **Цены** в `lib/menu.ts` — сверь с актуальной картой.
- Анимации уважают `prefers-reduced-motion`.
