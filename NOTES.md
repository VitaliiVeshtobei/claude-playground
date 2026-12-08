# Notes

## Feature 1

### Prompt

Створи сторінку-каталог з картками Картини: Art Institute of Chicago.
Дані бери з Art Institute of Chicago.
Документація API: https://api.artic.edu/docs/.
Стек: [твій стек і чим стилізувати].
Готово, коли на сторінці є 20 карток із картинкою і назвою. Поки дані завантажуються, видно індикатор.
Перевір результат у браузері: покажи, що перевірив, що побачив і чого не перевірив.
Якщо в консолі є помилки, наведи їх.
Перед планом спитай мене про все, що незрозуміло.
Після затвердження плану спершу створи в NOTES.md розділ «Feature 1» з підрозділами Prompt, Plan changes і Plan.
У Prompt встав цей промпт без змін.
У Plan changes перелічи українською, що я просив змінити в плані, або напиши None.
У Plan встав затверджений план без змін, тільки зроби його заголовки на три рівні нижчими.

### Plan changes

- Написати план українською мовою.
- Після затвердження: замінити джерело даних на Rick and Morty API (https://rickandmortyapi.com/documentation), бо запити до API Art Institute of Chicago з браузера падали з `Failed to fetch`.

### Plan

#### План: каталог персонажів — Rick and Morty API

##### Контекст

У репозиторії була лише стартова демо-сторінка Vite. Мета — одна сторінка-каталог із 20 картками з картинкою і назвою. Поки дані завантажуються, видно індикатор.

Спершу план був для API Art Institute of Chicago. У браузері запити до нього падали з `Failed to fetch`, тому джерело даних замінено на Rick and Morty API (https://rickandmortyapi.com/documentation).

Підтверджені відповіді:
- Стек: наявний Vite 8 + React 19 + TypeScript + Tailwind CSS 4. Без нових залежностей.
- Стартове демо: замінити і видалити.

Факти про API:
- `GET https://rickandmortyapi.com/api/character` повертає першу сторінку з 20 персонажами в полі `results`.
- У кожного персонажа є `id`, `name` і `image` (URL картинки).
- Відповідь має `access-control-allow-origin: *`, тож запит із браузера дозволено.

##### Кроки

###### 1. Спершу NOTES.md

Додати розділ `## Feature 1` з підрозділами `### Prompt`, `### Plan changes`, `### Plan`.

###### 2. Модуль API — `src/api/rickAndMorty.ts` (новий)

- Тип: `Character { id: number; name: string; image: string }`.
- `fetchCharacters(signal: AbortSignal): Promise<Character[]>` робить запит до `/api/character`.
- Кидати `Error`, якщо HTTP-статус не OK. `statusText` додавати до тексту, лише коли він не порожній.
- Кидати `Error`, якщо у відповіді немає масиву `results`.

###### 3. Картка — `src/components/CharacterCard.tsx` (новий)

- `<article>` з `<img>` (`loading="lazy"`, `alt=""`, квадратна, `object-cover`) і `<h2>` з іменем (обрізане до 2 рядків).
- Лише класи Tailwind.

###### 4. Сторінка — `src/App.tsx` (замінити)

- Стан: `status: 'loading' | 'error' | 'success'`, персонажі, текст помилки.
- `useEffect` з `AbortController`; скасування запиту при cleanup (StrictMode у dev запускає ефект двічі).
- Завантаження: спінер + текст «Loading characters…» у елементі з `role="status"`.
- Помилка: повідомлення з `role="alert"`.
- Успіх: заголовок «Characters — Rick and Morty» і адаптивна сітка (1 / 2 / 3 / 4 колонки) з 20 карток.
- Мова тексту в інтерфейсі: англійська, як у стартовому UI.

###### 5. Прибирання стартового демо

- Видалити `src/App.css`, `src/assets/hero.png`, `src/assets/react.svg`, `src/assets/vite.svg`.
- `src/index.css`: залишити лише `@import "tailwindcss";`.
- `index.html`: `<title>` = «Characters — Rick and Morty».

##### Перевірка

1. `npm run build` (tsc + vite build) і `npm run lint` мають пройти.
2. `npm run dev`, відкрити сторінку в Chrome (claude-in-chrome).
3. Порахувати картки: 20; у кожній картці `<img>` завантажено (`naturalWidth > 0`) і назва не порожня.
4. Індикатор: затримати `fetch` і зробити скриншот елемента `role="status"`.
5. Прочитати консоль і мережеві запити: навести кожну помилку.
6. Звіт: що перевірив, що побачив, чого не перевірив.

##### Поза межами задачі

- Без тестів: у проєкті немає test runner, а його додавання — нова залежність.
- `public/icons.svg` після видалення демо не використовується; його залишено.

### Code review

`/code-review` знайшов 7 зауважень:

1. `src/api/rickAndMorty.ts:19` (важливе): відповідь 2xx без масиву `results` робить сторінку порожньою замість повідомлення про помилку. Рішення: виправити.
2. `src/App.tsx:39` (дрібне): після помилки немає кнопки «Повторити». Рішення: не приймалось, виправити не просили.
3. `src/api/rickAndMorty.ts:13` (дрібне): кількість 20 карток залежить від розміру сторінки на сервері, код її не обмежує. Рішення: не приймалось, виправити не просили.
4. `src/api/rickAndMorty.ts:17` (дрібне): через HTTP/2 `statusText` порожній, і текст помилки закінчується зайвим пробілом. Рішення: виправити.
5. `src/components/CharacterCard.tsx:12` (дрібне): `alt` картинки повторює ім'я з `<h2>`, екранний читач читає ім'я двічі. Рішення: виправити.
6. `NOTES.md:28` (дрібне): розділ «Plan» не відповідає коду після заміни API. Рішення: не приймалось, виправити не просили.
7. `public/icons.svg` (дрібне): файл більше не використовується. Рішення: не приймалось, видалити не просили.

### After review

- Виправити пункти 1, 4 і 5 з рев'ю.

### Browser check

- Відкрив `http://localhost:5173/` (Art Institute of Chicago) → текст «Could not load paintings. Failed to fetch».
- Перезавантажив сторінку з увімкненим читанням консолі й мережі → у консолі лише `[vite] connecting...` і `[vite] connected.`, запитів до artic.edu не записано.
- Виконав JS: `fetch` до `/artworks/search` без заголовка `AIC-User-Agent` і з ним → обидва `Failed to fetch`.
- Відкрив `https://api.artic.edu/api/v1/artworks?limit=1&fields=id,title` у вкладці → прийшов JSON з `iiif_url` = `https://www.artic.edu/iiif/2`.
- Перезавантажив `http://localhost:5173/` і повторив обидва `fetch` → обидва `Failed to fetch`, на сторінці та сама помилка.
- Виконав JS: `fetch` у режимі `no-cors` до API і до IIIF, CORS-запит до api.github.com → `opaque`, `opaque`, 200.
- Виконав JS: `fetch` до API з `credentials: 'include'` → `Failed to fetch`.
- Перезавантажив сторінку після переходу на Rick and Morty API → 20 карток, 18 картинок завантажились, усі імена не порожні, перші три: Rick Sanchez, Morty Smith, Summer Smith.
- Виконав JS: повторний `fetch` двох незавантажених картинок → `avatar/1.jpeg` і `avatar/6.jpeg`: `Failed to fetch`.
- Перезавантажив сторінку → усі 20 картинок завантажились; у мережі для `avatar/1.jpeg` видно `net::ERR_BLOCKED_BY_ORB` (перше завантаження), `CORS (MissingAllowOriginHeader)` (мій діагностичний `fetch`) і 200.
- Вставив iframe із `srcdoc` без HTML від Vite і затримкою `fetch` → сторінка в iframe не відрендерилась, порожній екран.
- Вставив iframe з HTML від Vite і затримкою `fetch` на 8 с → видно спінер і текст «Loading characters…».
- Прибрав iframe і зробив скриншот → сітка карток персонажів із картинками й іменами.
- Прочитав помилки консолі → `Error: @vitejs/plugin-react can't detect preamble. Something is wrong.` (`src/components/CharacterCard.tsx:36`), від iframe без HTML від Vite.
- Очистив консоль і перезавантажив сторінку → 20 карток, 0 незавантажених картинок, 0 порожніх імен; у консолі лише `[vite] connecting...` і `[vite] connected.`
- Після виправлень перезавантажив сторінку → 20 карток, усі картинки завантажились, у всіх `alt=""`.
- Вставив прихований iframe з підміненою відповіддю `200 {}` → «Could not load characters. Unexpected response: no results list», заголовок на місці.
- Вставив прихований iframe з підміненою відповіддю `500` → «Could not load characters. Request failed: 500».
- Прочитав помилки консолі → помилок немає.
