# Replicate design example

Vite + React + Tailwind. Лендинг свёрстан под **1920×11820px** (`md` высота в `LandingPage.tsx`).

## Запуск

```bash
npm install
npm run dev
```

Откройте в браузере **http://127.0.0.1:5173/** (адрес из терминала). Не открывайте `index.html` двойным щелчком — нужен dev-сервер или `npm run preview` после сборки.

## Структура проекта

| Путь | Назначение |
|------|------------|
| `src/main.tsx` | Точка входа, `--app-vw`, оболочка лендинга |
| `src/LandingPage.tsx` | Вся вёрстка лендинга |
| `src/svgPaths.ts` | SVG path data для иконок |
| `src/app.css` | Tailwind + тема |
| `public/` | Картинки (`hero.png`, …) и `image/transition.svg` |

Макет Figma: [Replicate design example](https://www.figma.com/design/3rl6CNbRry1T6T75TgIe5t/Replicate-design-example).

## Картинки

Файлы должны лежать в **`public/`** с именами из `LandingPage.tsx` (например `/hero.png`, путь к переходу `${import.meta.env.BASE_URL}image/transition.svg`).
