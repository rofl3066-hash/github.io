# Birthday Letter

Личный одностраничный сайт-поздравление в формате письма-сюрприза. Проект сделан на Vite, React, TypeScript, Tailwind CSS и Framer Motion.

## Запуск

```bash
npm install
npm run dev
```

После запуска Vite покажет локальную ссылку, обычно `http://localhost:5173`.

## Где менять тексты

Все основные данные лежат в [src/config/birthday.ts](C:/Users/kolya/Desktop/ДР%20Кати/src/config/birthday.ts):

- `name` и `date`;
- тексты интро, приветствия и финала;
- массивы `qualities`, `memories`, `wishes`, `cutePhrases`;
- подписи кнопок;
- путь к музыке.

## Музыка

Положи файл в:

```text
public/audio/music.mp3
```

Или укажи своё имя файла в `musicPath` внутри [src/config/birthday.ts](C:/Users/kolya/Desktop/ДР%20Кати/src/config/birthday.ts).
Сейчас проект использует:

```ts
musicPath: "/audio/Тёплый чай и ты.mp3";
```

Музыка запускается после нажатия на кнопку открытия письма. Отдельной кнопки включения и выключения нет.

## Сборка

```bash
npm run build
```

Готовые файлы появятся в папке `dist`.

## Деплой на Vercel

1. Загрузи проект в GitHub.
2. Создай новый проект на Vercel и выбери этот репозиторий.
3. Framework Preset: `Vite`.
4. Build Command: `npm run build`.
5. Output Directory: `dist`.
6. Нажми Deploy.

В проект добавлены `public/robots.txt` и meta-тег `noindex, nofollow`, чтобы страница не индексировалась поисковиками.
