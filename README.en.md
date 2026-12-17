<p align="center"><a href="README.md">Español</a> · <a href="README.en.md">English</a> · <a href="README.zh-CN.md">中文简体</a> · <a href="README.pt.md">Português</a> · <a href="README.fr.md">Français</a> · <a href="README.de.md">Deutsch</a> · <a href="README.ja.md">日本語</a> · <a href="README.ko.md">한국어</a> · <a href="README.ru.md">Русский</a> · <a href="README.hi.md">हिन्दी</a></p>

<p align="center"><img src="assets/readme-hero.svg" alt="Finca Cafetera — Lucas Mateo Tabares Franco" width="100%"></p>

<p align="center">[![License: MIT](https://img.shields.io/badge/license-MIT-16a34a?style=flat-square)](LICENSE) [![TypeScript](https://img.shields.io/badge/TypeScript-0f3d24?style=flat-square&logo=typescript&logoColor=white)](https://github.com/iglm/finca-bean-ledger) [![Last commit](https://img.shields.io/github/last-commit/iglm/finca-bean-ledger?style=flat-square&color=f59e0b)](https://github.com/iglm/finca-bean-ledger/commits) [![Author](https://img.shields.io/badge/author-Lucas%20Mateo%20Tabares%20Franco-7c4a12?style=flat-square)](https://lucasmateo.cloud)</p>

<p align="center"><strong>English</strong> · <a href="https://lucasmateo.cloud">lucasmateo.cloud</a> · <a href="https://github.com/iglm">Profile of Lucas Mateo Tabares Franco</a></p>

# Finca Cafetera

Web application to keep the complete administration of a coffee farm: plots, tasks, harvest, processing, money, inventory, cost per arroba, and break-even point.

## Architecture at a glance

```mermaid
flowchart LR
  A["🌱 Lotes"] --> B["🧑‍🌾 Labores"]
  B --> C["🧺 Recolección"]
  C --> D["⚙️ Beneficio y calidad"]
  D --> E["💰 Ingresos y egresos"]
  E --> F["📊 Costo por arroba"]
```

## What it includes

| Module | Question it answers |
|---|---|
| Plots and tasks | What is there and what was done? |
| Harvest | How much came in and who is it settled to? |
| Processing | What was the yield? |
| Money and inventory | How much does it cost to produce and from what price is there profit? |

## 🔗 Links

- 📲 **Application**: https://finca-bean-ledger.lovable.app
- 🌐 **Project site**: https://iglm.github.io/finca-cafetera/
- 🔒 [Privacy policy](https://iglm.github.io/privacidad/) · [Terms of use](https://iglm.github.io/terminos/)

## 📋 What it does

- **Farms and plots**: record of the farm's productive structure.
- **Activities and tasks**: scheduling and recording of crop tasks.
- **Harvest**: harvest sheet and settlement of the crop.
- **Quality and processing**: yield factor and processing control.
- **Income, expenses, and sales**: the complete flow of the farm's money.
- **Inventory**: stocks of inputs and coffee.
- **Cost per arroba and break-even point**: calculated automatically from the records, to know how much it costs to produce and from what price there is profit.

## 🚦 Project status

- ✅ Web application published and in use.
- ✅ Correction cycle of the partial reviews closed.
- 🔜 **Route to Google Play**: packaging with Capacitor → signed AAB → closed test (≥12 testers for 14 days) → production publication.
- 📌 Known work recorded in the repository *issues*.

## 🛠️ Stack

- **TanStack Start** + **React** + **TypeScript**
- **Vite** as build tool
- **Tailwind CSS** + **Radix UI** components (shadcn)
- **Supabase** / **Drizzle** for data
- **Vitest** for tests
- Project created and edited with **Lovable**, synchronized with this repository

## 💻 Local development

Requires Node.js and npm.

```sh
git clone https://github.com/iglm/finca-bean-ledger.git
cd finca-bean-ledger
npm i
cp .env.example .env   # completa los valores de tu propio proyecto Supabase
npm run dev
```

The necessary variables are listed, by name only, in
[`.env.example`](.env.example). Never upload a real `.env`.

Available scripts (see `package.json`):

| Script | Action |
|---|---|
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm run preview` | Build preview |
| `npm run lint` | Code review with ESLint |
| `npm test` | Tests with Vitest |

## 👤 Author

**Lucas Mateo Tabares Franco** — Agronomist (Universidad de Caldas), extensionist of the Federación Nacional de Cafeteros, Sevilla, Valle del Cauca, Colombia.

---

© Lucas Mateo Tabares Franco. License: see the "License" section at the end of this README.

## Repository rules

- Each user's farm data is private and never lives in this repository.
- No secret in git (Supabase keys, tokens, real `.env` files).
- Verify by use on the deployed link before approving a version.

## Status and maintenance (2026-12-10)

- Verification by use on deployed link: farm/plot, task, harvest, sale, inventory, and cost per arroba with test data.
- No version is declared ready just for compiling; mobile, contrast, exact texts, and persisted data are reviewed.
- Store publication only with a complete listing and express word from Lucas Mateo Tabares Franco.

## 📸 Screenshots and demo

- Application in use: https://finca-bean-ledger.lovable.app
- Project site: https://iglm.github.io/finca-cafetera/

## 🔐 Security

See [`SECURITY.md`](SECURITY.md): private vulnerability reporting,
no secret in git, and farm records protected by RLS per
owner.

## ⚖️ License

This project is published under the [MIT](LICENSE) license.
Copyright © 2026 **Lucas Mateo Tabares Franco**.

<!-- ecosistema-lucas-mateo-2026-12-10 -->
## Sister field tools

- [agro-field-tools](https://github.com/iglm/agro-field-tools) —
  field calculators by **Lucas Mateo Tabares Franco**: humic acid
  dose with source, drum biodigester, and borer/rust survey
  with synthetic examples.
- [lucas-mateo-books-catalog](https://github.com/iglm/lucas-mateo-books-catalog)
  — open catalog of the author's books with verified DOI.
- Author's website: [lucasmateo.cloud](https://lucasmateo.cloud)

## 🔀 Workflows

These three diagrams show how Finca Cafetera is assembled, how a
coffee family uses it day to day, and how each version is verified
before being approved.

### 1. Architecture

The web application records the farm by modules and calculates the cost per
arroba from those records; each owner's data stays
protected and never lives in this repository.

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

### 2. Workflow and step-by-step use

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

### 3. Verification and quality

Compiling is not enough: each version is tested with test data and
verified by use on the deployed link before being declared ready.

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

*Closing (review 2026-12-13): active and maintained in-house. Use: follow the use sections of this README and verify the result before closing it. No keys, tokens, or private data in this README; secrets live outside the repository, in the secure vault. Author: Lucas Mateo Tabares Franco.*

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
