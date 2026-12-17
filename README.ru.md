<p align="center"><a href="README.md">Español</a> · <a href="README.en.md">English</a> · <a href="README.zh-CN.md">中文简体</a> · <a href="README.pt.md">Português</a> · <a href="README.fr.md">Français</a> · <a href="README.de.md">Deutsch</a> · <a href="README.ja.md">日本語</a> · <a href="README.ko.md">한국어</a> · <a href="README.ru.md">Русский</a> · <a href="README.hi.md">हिन्दी</a></p>

<p align="center"><img src="assets/readme-hero.svg" alt="Finca Cafetera — Lucas Mateo Tabares Franco" width="100%"></p>

<p align="center">[![License: MIT](https://img.shields.io/badge/license-MIT-16a34a?style=flat-square)](LICENSE) [![TypeScript](https://img.shields.io/badge/TypeScript-0f3d24?style=flat-square&logo=typescript&logoColor=white)](https://github.com/iglm/finca-bean-ledger) [![Last commit](https://img.shields.io/github/last-commit/iglm/finca-bean-ledger?style=flat-square&color=f59e0b)](https://github.com/iglm/finca-bean-ledger/commits) [![Author](https://img.shields.io/badge/author-Lucas%20Mateo%20Tabares%20Franco-7c4a12?style=flat-square)](https://lucasmateo.cloud)</p>

<p align="center"><strong>Русский</strong> · <a href="https://lucasmateo.cloud">lucasmateo.cloud</a> · <a href="https://github.com/iglm">Профиль Lucas Mateo Tabares Franco</a></p>

# Finca Cafetera

Веб-приложение для полного управления кофейной фермой: участки, работы, сбор, обработка, деньги, инвентарь, стоимость за арробу и точка безубыточности.

## Архитектура одним взглядом

```mermaid
flowchart LR
  A["🌱 Lotes"] --> B["🧑‍🌾 Labores"]
  B --> C["🧺 Recolección"]
  C --> D["⚙️ Beneficio y calidad"]
  D --> E["💰 Ingresos y egresos"]
  E --> F["📊 Costo por arroba"]
```

## Что включает

| Модуль | Вопрос, на который отвечает |
|---|---|
| Участки и работы | Что есть и что было сделано? |
| Сбор | Сколько вошло и кому это рассчитывается? |
| Обработка | Каков был выход? |
| Деньги и инвентарь | Сколько стоит производить и с какой цены есть прибыль? |

## 🔗 Ссылки

- 📲 **Приложение**: https://finca-bean-ledger.lovable.app
- 🌐 **Сайт проекта**: https://iglm.github.io/finca-cafetera/
- 🔒 [Политика конфиденциальности](https://iglm.github.io/privacidad/) · [Условия использования](https://iglm.github.io/terminos/)

## 📋 Что делает

- **Фермы и участки**: запись производственной структуры фермы.
- **Деятельность и работы**: планирование и запись работ по культуре.
- **Сбор**: лист сбора и расчёт урожая.
- **Качество и обработка**: коэффициент выхода и контроль обработки.
- **Доходы, расходы и продажи**: полный поток денег фермы.
- **Инвентарь**: запасы расходных материалов и кофе.
- **Стоимость за арробу и точка безубыточности**: рассчитываются автоматически из записей, чтобы знать, сколько стоит производить и с какой цены есть прибыль.

## 🚦 Состояние проекта

- ✅ Веб-приложение опубликовано и используется.
- ✅ Цикл исправлений частичных проверок закрыт.
- 🔜 **Путь к Google Play**: упаковка с Capacitor → подписанный AAB → закрытый тест (≥12 тестировщиков в течение 14 дней) → публикация в production.
- 📌 Известная работа записана в *issues* репозитория.

## 🛠️ Стек

- **TanStack Start** + **React** + **TypeScript**
- **Vite** как инструмент сборки
- **Tailwind CSS** + компоненты **Radix UI** (shadcn)
- **Supabase** / **Drizzle** для данных
- **Vitest** для тестов
- Проект создан и редактируется с **Lovable**, синхронизирован с этим репозиторием

## 💻 Локальная разработка

Требует Node.js и npm.

```sh
git clone https://github.com/iglm/finca-bean-ledger.git
cd finca-bean-ledger
npm i
cp .env.example .env   # completa los valores de tu propio proyecto Supabase
npm run dev
```

Необходимые переменные перечислены только по именам в
[`.env.example`](.env.example). Никогда не загружай настоящий `.env`.

Доступные скрипты (см. `package.json`):

| Скрипт | Действие |
|---|---|
| `npm run dev` | Сервер разработки |
| `npm run build` | Production-сборка |
| `npm run preview` | Предпросмотр сборки |
| `npm run lint` | Проверка кода с ESLint |
| `npm test` | Тесты с Vitest |

## 👤 Автор

**Lucas Mateo Tabares Franco** — инженер-агроном (Universidad de Caldas), консультант Federación Nacional de Cafeteros, Севилья, Валье-дель-Каука, Колумбия.

---

© Lucas Mateo Tabares Franco. Лицензия: см. раздел «Лицензия» в конце этого README.

## Правила репозитория

- Данные ферм каждого пользователя приватны и никогда не живут в этом репозитории.
- Никакого секрета в git (ключи Supabase, токены, настоящие `.env`).
- Проверять использованием на развёрнутой ссылке, прежде чем одобрить версию.

## Состояние и поддержка (2026-12-10)

- Проверка использованием на развёрнутой ссылке: ферма/участок, работа, сбор, продажа, инвентарь и стоимость за арробу с тестовыми данными.
- Никакая версия не объявляется готовой только за компиляцию; проверяются мобильный вид, контраст, точные тексты и сохранённые данные.
- Публикация в магазинах только с полным описанием и явным словом Lucas Mateo Tabares Franco.

## 📸 Скриншоты и демо

- Приложение в использовании: https://finca-bean-ledger.lovable.app
- Сайт проекта: https://iglm.github.io/finca-cafetera/

## 🔐 Безопасность

См. [`SECURITY.md`](SECURITY.md): приватное сообщение об уязвимостях,
никакого секрета в git и записи фермы, защищённые RLS по
владельцу.

## ⚖️ Лицензия

Этот проект публикуется под лицензией [MIT](LICENSE).
Copyright © 2026 **Lucas Mateo Tabares Franco**.

<!-- ecosistema-lucas-mateo-2026-12-10 -->
## Сестринские полевые инструменты

- [agro-field-tools](https://github.com/iglm/agro-field-tools) —
  полевые калькуляторы **Lucas Mateo Tabares Franco**: доза
  гуминовых кислот с источником, биодигестер в бочке и обследование на бурильщика/ржавчину
  с синтетическими примерами.
- [lucas-mateo-books-catalog](https://github.com/iglm/lucas-mateo-books-catalog)
  — открытый каталог книг автора с проверенным DOI.
- Веб автора: [lucasmateo.cloud](https://lucasmateo.cloud)

## 🔀 Рабочие процессы

Эти три диаграммы показывают, как собрана Finca Cafetera, как её
использует кофейная семья в повседневности и как проверяется каждая версия,
прежде чем её одобрить.

### 1. Архитектура

Веб-приложение записывает ферму по модулям и рассчитывает стоимость за
арробу из этих записей; данные каждого владельца остаются
защищёнными и никогда не живут в этом репозитории.

```mermaid
flowchart LR
  A["📱 Caficultora o caficultor"] --> B["🌐 App web React y TanStack Start"]
  B --> C["🌱 Lotes y labores"]
  B --> D["🧺 Recolección y liquidación"]
  B --> E["⚙️ Beneficio y calidad"]
  B --> F["💰 Dinero e inventario"]
  C --> G[("🗄️ Supabase con RLS por propietario")]
  D --> G
  E --> G
  F --> G
  G --> H["📊 Costo por arroba y punto de equilibrio"]
  H --> A
  I["🛠️ Lovable sincronizado con este repo"] --> B
```

### 2. Рабочий процесс и пошаговое использование

```mermaid
flowchart TD
  A["1. Crear la finca y sus lotes"] --> B["2. Programar y registrar las labores"]
  B --> C["3. Anotar la recolección y liquidar la cosecha"]
  C --> D["4. Registrar el beneficio y el factor de rendimiento"]
  D --> E["5. Llevar ingresos, egresos, ventas e inventario"]
  E --> F["6. Revisar costo por arroba y punto de equilibrio"]
  F --> G{"¿El precio de venta deja ganancia?"}
  G -->|Sí| H["✅ Vender y seguir registrando"]
  G -->|No| I["🔎 Revisar labores, insumos y rendimiento"]
  I --> B
```

### 3. Проверка и качество

Компиляции недостаточно: каждая версия тестируется с тестовыми данными и
проверяется использованием на развёрнутой ссылке, прежде чем объявить её готовой.

```mermaid
flowchart TD
  A["📥 Cambio en la aplicación"] --> B["🧪 npm test con Vitest y npm run lint"]
  B --> C["🏗️ npm run build de producción"]
  C --> D["📱 Verificar por uso en el enlace desplegado"]
  D --> E{"¿Finca, lote, labor, recolección, venta e inventario persisten?"}
  E -->|No| X["↩️ Corregir y repetir la verificación"]
  X --> B
  E -->|Sí| F{"¿El costo por arroba cuadra con los registros?"}
  F -->|No| X
  F -->|Sí| G["👀 Revisar móvil, contraste y textos exactos"]
  G --> H["✅ Versión lista, sin secretos ni datos privados en git"]
```

---

*Закрытие (проверка 2026-12-13): активен и поддерживается домом. Использование: следовать разделам использования этого README и проверять результат перед закрытием. Никаких ключей, токенов и приватных данных в этом README; секреты живут вне репозитория, в безопасном хранилище. Автор: Lucas Mateo Tabares Franco.*

<!-- donaciones-lucas-mateo -->
## Поддержать этот проект

Этот проект бесплатен и имеет открытый исходный код по своей лицензии и останется таким. Если он полезен вам и вы хотите поддержать работу Lucas Mateo Tabares Franco, вы можете сделать добровольное пожертвование. Пожертвование не требуется для использования, не покупает функции или поддержку и не меняет лицензию.

- **Binance Pay ID (UID Binance):** `73300140`

<details>
<summary>Пожертвование криптовалютой</summary>

- **USDT (сеть BEP20 / BNB Smart Chain):** `0x21a82b85832c9bd69f09481ade36322aff25d125`
- **BTC (сеть Bitcoin):** `16QGQmpUQBnkSLtwcQQk8oYvLP9Er6EJQT`
- **TRX (сеть Tron / TRC20; минимальный депозит >0,99 TRX):** `TT3zts896npdPcZgv8wTtJRQV7TJzSxaxv`

Используйте только сеть, указанную для каждого актива; отправка по другой сети может привести к потере средств.
</details>

<!-- donaciones-lucas-mateo -->
## Support this project

This project is free and open source under its license, and it will stay that way. If you find it useful and want to support the work of Lucas Mateo Tabares Franco, you may make a voluntary donation. Donating is not required to use it, does not buy features or support, and does not change the license.

- **Binance Pay ID (Binance UID):** `73300140`

<details>
<summary>Cryptocurrency donation</summary>

- **USDT (BEP20 / BNB Smart Chain network):** `0x21a82b85832c9bd69f09481ade36322aff25d125`
- **BTC (Bitcoin network):** `16QGQmpUQBnkSLtwcQQk8oYvLP9Er6EJQT`
- **TRX (Tron / TRC20 network; minimum deposit >0.99 TRX):** `TT3zts896npdPcZgv8wTtJRQV7TJzSxaxv`

Use only the network shown for each asset; sending on another network may cause loss of funds.
</details>
