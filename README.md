# Розширення Express-сервера за допомогою мідлварів (MVC)

RESTful API сервер на базі **Node.js** та **Express.js** (ES Modules, `.mjs`), побудований за архітектурою **MVC** з інтеграцією проміжних обробників (**middlewares**) для логування, управління сесіями, аутентифікації, валідації даних, перевірки прав доступу до статей та централізованої обробки помилок.

Усі відповіді сервера повертаються у **текстовому форматі (`text/plain`)**, за винятком відповідей зі статусом `204 No Content`, які повертаються без тіла.

---

## 📁 Структура проєкту (MVC)

- `server.mjs` — точка входу: запускає HTTP-сервер на порту `3000` (або `process.env.PORT`) та експортує `{ server, app }`.
- `src/app.mjs` — конфігурація Express-додатку: парсери `express.json()` та `express.urlencoded()`, підключення мідлвара сесій, маршрутів та глобальних обробників `404` / `500`.
- `src/data/data.mjs` — конфігурація `PORT` і початкові колекції `users` та `articles`.
- `src/models/` — шар моделей (робота з даними):
  - `baseModel.mjs` — базова фабрика CRUD-операцій (`getAll`, `getById`, `create`, `update`, `remove`).
  - `userModel.mjs` — модель користувачів.
  - `articleModel.mjs` — модель статей.
- `src/controllers/` — шар контролерів (формування текстових відповідей та HTTP-статусів):
  - `rootController.mjs` — обробник кореневого маршруту.
  - `usersController.mjs` — обробники для `/users` і `/users/:userID`.
  - `articleController.mjs` — обробники для `/articles` і `/articles/:articleID`.
- `src/routes/` — шар маршрутизації з прив'язкою мідлварів:
  - `rootRouter.mjs` — маршрути для `/`.
  - `usersRouter.mjs` — маршрути для `/users` і `/users/:userID`.
  - `articlesRouter.mjs` — маршрути для `/articles` і `/articles/:articleID`.
- `src/middlewares/` — проміжні обробники:
  - `loggerMid.mjs` — логування вхідних запитів (`timestamp`, `method`, `originalUrl`) та лічильник переглядів у сесії.
  - `workSessionMid.mjs` — управління сесіями на базі `express-session`.
  - `autMid.mjs` — перевірка аутентифікації за заголовком `Authorization` (`401 Unauthorized`).
  - `validation.mjs` — валідація числових ID (`validateNumericId`) та тіла запитів (`validateUser`, `validateArticle`) з поверненням `400 Bad Request`.
  - `articleAccessMid.mjs` — перевірка прав доступу до статей за роллю (`x-user-role` або `req.session.role`) з поверненням `403 Forbidden`.
  - `errorMid.mjs` — глобальна обробка неіснуючих маршрутів (`notFoundHandler`, `404`) та непередбачених помилок (`errorHandler`, `500`).

---

## 🚀 Встановлення та запуск

### 1. Встановлення залежностей

```bash
npm install
```
або через Yarn:
```bash
yarn
```

### 2. Запуск сервера

Режим розробки (автоперезапуск через `nodemon`):
```bash
npm run dev
```
або звичайний запуск:
```bash
npm start
```
(або `yarn dev` / `yarn start`).

Після запуску сервер слухає порт **`3000`** (http://localhost:3000).

---

## 🛣️ Маршрути та підключені мідлвари

### 1. Кореневий маршрут (`/`)
- **`GET /`**
  - **Мідлвари**: `sessionMiddleware` (глобально), `logRequests`.
  - **Опис**: логує метод, URL і часову мітку запиту в консоль, оновлює лічильник переглядів у `req.session.views` та повертає текстову відповідь (`200 OK`).

### 2. Користувачі (`/users` та `/users/:userID`)
Усі маршрути захищені мідлваром аутентифікації (`authenticateUser`), який вимагає непорожній заголовок `Authorization` (інакше — `401 Unauthorized`).

- **`GET /users`**
  - **Мідлвари**: `authenticateUser`.
  - **Відповідь**: список користувачів у текстовому вигляді (`200 OK`).
- **`POST /users`**
  - **Мідлвари**: `authenticateUser`, `validateCreateUser` (перевіряє `name`, додатне число `age`, коректний `email`).
  - **Відповідь**: текст із даними створеного користувача (`201 Created`) або помилка валідації (`400 Bad Request`).
- **`GET /users/:userID`**
  - **Мідлвари**: `authenticateUser`, `validateNumericId('userID')`.
  - **Відповідь**: текстові дані користувача (`200 OK`), `400 Bad Request` (некоректний ID) або `404 Not Found`.
- **`PUT /users/:userID`**
  - **Мідлвари**: `authenticateUser`, `validateNumericId('userID')`, `validateUpdateUser`.
  - **Відповідь**: текст з оновленими даними (`200 OK`), `400 Bad Request` або `404 Not Found`.
- **`DELETE /users/:userID`**
  - **Мідлвари**: `authenticateUser`, `validateNumericId('userID')`.
  - **Відповідь**: статус `204 No Content` без тіла відповіді або `404 Not Found`.

### 3. Статті (`/articles` та `/articles/:articleID`)
Усі маршрути захищені мідлваром перевірки прав доступу (`checkArticleAccess`), який зчитує роль із заголовка `x-user-role` або `req.session.role`:
- для `GET` дозволені ролі: `admin`, `editor`, `author`, `user`, `reader`;
- для `POST`, `PUT`, `DELETE` дозволені ролі: `admin`, `editor`, `author`;
- за відсутності ролі або недостатніх прав повертається **`403 Forbidden`**.

- **`GET /articles`**
  - **Мідлвари**: `checkArticleAccess`.
  - **Відповідь**: список статей у текстовому вигляді (`200 OK`).
- **`POST /articles`**
  - **Мідлвари**: `checkArticleAccess`, `validateCreateArticle` (перевіряє `title`, `content`, числовий `authorId`).
  - **Відповідь**: текст із даними створеної статті (`201 Created`) або `400 Bad Request`.
- **`GET /articles/:articleID`**
  - **Мідлвари**: `checkArticleAccess`, `validateNumericId('articleID')`.
  - **Відповідь**: текстові дані статті (`200 OK`), `400 Bad Request` або `404 Not Found`.
- **`PUT /articles/:articleID`**
  - **Мідлвари**: `checkArticleAccess`, `validateNumericId('articleID')`, `validateUpdateArticle`.
  - **Відповідь**: текст з оновленою статтею (`200 OK`), `400 Bad Request` або `404 Not Found`.
- **`DELETE /articles/:articleID`**
  - **Мідлвари**: `checkArticleAccess`, `validateNumericId('articleID')`.
  - **Відповідь**: статус `204 No Content` без тіла відповіді або `404 Not Found`.

---

## 🧪 Приклади перевірки через `curl`

```bash
# Кореневий маршрут (логування + сесія)
curl -i http://localhost:3000/

# Отримання користувачів без заголовка Authorization -> 401
curl -i http://localhost:3000/users

# Створення користувача з Authorization -> 201
curl -i -X POST http://localhost:3000/users \
  -H "Authorization: Bearer demo-token" \
  -H "Content-Type: application/json" \
  -d '{"name":"Alice","age":24,"email":"alice@example.com"}'

# Доступ до статей без ролі -> 403
curl -i http://localhost:3000/articles

# Читання статей з роллю user -> 200
curl -i http://localhost:3000/articles -H "x-user-role: user"

# Створення статті з роллю admin -> 201
curl -i -X POST http://localhost:3000/articles \
  -H "x-user-role: admin" \
  -H "Content-Type: application/json" \
  -d '{"title":"Middleware Guide","content":"Express middlewares","authorId":1}'
```
