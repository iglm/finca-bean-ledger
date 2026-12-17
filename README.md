<p align="center"><a href="README.md">Español</a> · <a href="README.en.md">English</a> · <a href="README.zh-CN.md">中文简体</a> · <a href="README.pt.md">Português</a> · <a href="README.fr.md">Français</a> · <a href="README.de.md">Deutsch</a> · <a href="README.ja.md">日本語</a> · <a href="README.ko.md">한국어</a> · <a href="README.ru.md">Русский</a> · <a href="README.hi.md">हिन्दी</a></p>

<p align="center"><img src="assets/readme-hero.svg" alt="Finca Cafetera — Lucas Mateo Tabares Franco" width="100%"></p>

<p align="center">[![License: MIT](https://img.shields.io/badge/license-MIT-16a34a?style=flat-square)](LICENSE) [![TypeScript](https://img.shields.io/badge/TypeScript-0f3d24?style=flat-square&logo=typescript&logoColor=white)](https://github.com/iglm/finca-bean-ledger) [![Last commit](https://img.shields.io/github/last-commit/iglm/finca-bean-ledger?style=flat-square&color=f59e0b)](https://github.com/iglm/finca-bean-ledger/commits) [![Author](https://img.shields.io/badge/author-Lucas%20Mateo%20Tabares%20Franco-7c4a12?style=flat-square)](https://lucasmateo.cloud)</p>

<p align="center"><strong>Español</strong> · <a href="https://lucasmateo.cloud">lucasmateo.cloud</a> · <a href="https://github.com/iglm">Perfil de Lucas Mateo Tabares Franco</a></p>

# Finca Cafetera

Aplicación web para llevar la administración completa de una finca de café: lotes, labores, recolección, beneficio, dinero, inventario, costo por arroba y punto de equilibrio.

## Arquitectura en una mirada

```mermaid
flowchart LR
  A["🌱 Lotes"] --> B["🧑‍🌾 Labores"]
  B --> C["🧺 Recolección"]
  C --> D["⚙️ Beneficio y calidad"]
  D --> E["💰 Ingresos y egresos"]
  E --> F["📊 Costo por arroba"]
```

## Qué incluye

| Módulo | Pregunta que responde |
|---|---|
| Lotes y labores | ¿Qué hay y qué se hizo? |
| Recolección | ¿Cuánto entró y a quién se liquida? |
| Beneficio | ¿Cuál fue el rendimiento? |
| Dinero e inventario | ¿Cuánto cuesta producir y desde qué precio se gana? |

## 🔗 Enlaces

- 📲 **Aplicación**: https://finca-bean-ledger.lovable.app
- 🌐 **Sitio del proyecto**: https://iglm.github.io/finca-cafetera/
- 🔒 [Política de privacidad](https://iglm.github.io/privacidad/) · [Términos de uso](https://iglm.github.io/terminos/)

## 📋 Qué hace

- **Fincas y lotes**: registro de la estructura productiva de la finca.
- **Actividades y labores**: programación y registro de las labores del cultivo.
- **Recolección**: planilla de recolección y liquidación de la cosecha.
- **Calidad y beneficio**: factor de rendimiento y control del beneficio.
- **Ingresos, egresos y ventas**: el flujo completo del dinero de la finca.
- **Inventario**: existencias de insumos y de café.
- **Costo por arroba y punto de equilibrio**: calculados automáticamente a partir de los registros, para saber cuánto cuesta producir y desde qué precio se gana.

## 🚦 Estado del proyecto

- ✅ Aplicación web publicada y en uso.
- ✅ Ciclo de correcciones de las revisiones parciales cerrado.
- 🔜 **Ruta a Google Play**: empaquetado con Capacitor → AAB firmado → prueba cerrada (≥12 probadores durante 14 días) → publicación en producción.
- 📌 Trabajo conocido y registrado en los *issues* del repositorio.

## 🛠️ Stack

- **TanStack Start** + **React** + **TypeScript**
- **Vite** como herramienta de construcción
- **Tailwind CSS** + componentes **Radix UI** (shadcn)
- **Supabase** / **Drizzle** para datos
- **Vitest** para pruebas
- Proyecto creado y editado con **Lovable**, sincronizado con este repositorio

## 💻 Desarrollo local

Requiere Node.js y npm.

```sh
git clone https://github.com/iglm/finca-bean-ledger.git
cd finca-bean-ledger
npm i
cp .env.example .env   # completa los valores de tu propio proyecto Supabase
npm run dev
```

Las variables necesarias están listadas, solo con nombres, en
[`.env.example`](.env.example). Nunca subas un `.env` real.

Scripts disponibles (ver `package.json`):

| Script | Acción |
|---|---|
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Construcción de producción |
| `npm run preview` | Vista previa de la construcción |
| `npm run lint` | Revisión de código con ESLint |
| `npm test` | Pruebas con Vitest |

## 👤 Autor

**Lucas Mateo Tabares Franco** — Ingeniero Agrónomo (Universidad de Caldas), extensionista de la Federación Nacional de Cafeteros, Sevilla, Valle del Cauca, Colombia.

---

© Lucas Mateo Tabares Franco. Licencia: ver la sección «Licencia» al final de este README.

## Reglas del repositorio

- Los datos de fincas de cada usuario son privados y nunca viven en este repositorio.
- Ningún secreto en git (claves de Supabase, tokens, `.env` reales).
- Verificar por uso en el enlace desplegado antes de dar por buena una versión.

## Estado y mantenimiento (2026-12-10)

- Verificación por uso en enlace desplegado: finca/lote, labor, recolección, venta, inventario y costo por arroba con datos de prueba.
- Ninguna versión se declara lista solo por compilar; se revisan móvil, contraste, textos exactos y datos persistidos.
- Publicación en tiendas solo con ficha completa y palabra expresa de Lucas Mateo Tabares Franco.

## 📸 Capturas y demostración

- Aplicación en uso: https://finca-bean-ledger.lovable.app
- Sitio del proyecto: https://iglm.github.io/finca-cafetera/

## 🔐 Seguridad

Ver [`SECURITY.md`](SECURITY.md): reporte privado de vulnerabilidades,
ningún secreto en git y registros de finca protegidos por RLS por
propietario.

## ⚖️ Licencia

Este proyecto se publica bajo la licencia [MIT](LICENSE).
Copyright © 2026 **Lucas Mateo Tabares Franco**.

<!-- ecosistema-lucas-mateo-2026-12-10 -->
## Herramientas hermanas de campo

- [agro-field-tools](https://github.com/iglm/agro-field-tools) —
  calculadoras de campo de **Lucas Mateo Tabares Franco**: dosis de
  ácidos húmicos con fuente, biodigestor en caneca y sondeo broca/roya
  con ejemplos sintéticos.
- [lucas-mateo-books-catalog](https://github.com/iglm/lucas-mateo-books-catalog)
  — catálogo abierto de los libros del autor con DOI verificado.
- Web del autor: [lucasmateo.cloud](https://lucasmateo.cloud)

## 🔀 Flujos de trabajo

Estos tres diagramas muestran cómo está armada Finca Cafetera, cómo la
usa una familia cafetera en el día a día y cómo se verifica cada versión
antes de darla por buena.

### 1. Arquitectura

La aplicación web registra la finca por módulos y calcula el costo por
arroba desde esos registros; los datos de cada propietario quedan
protegidos y nunca viven en este repositorio.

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

### 2. Flujo de trabajo y uso paso a paso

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

### 3. Verificación y calidad

Compilar no basta: cada versión se prueba con datos de prueba y se
verifica por uso en el enlace desplegado antes de declararla lista.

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

*Cierre (revisión 2026-12-13): activo y en mantenimiento por la casa. Uso: seguir las secciones de uso de este README y verificar el resultado antes de darlo por cerrado. Sin claves, tokens ni datos privados en este README; los secretos viven fuera del repositorio, en el almacén seguro. Autor: Lucas Mateo Tabares Franco.*

<!-- donaciones-lucas-mateo -->
## Apoya este proyecto

Este proyecto es gratuito y de código abierto bajo su licencia, y seguirá siéndolo. Si te resulta útil y quieres apoyar el trabajo de Lucas Mateo Tabares Franco, puedes hacer una donación voluntaria. Donar no es requisito para usarlo, no compra funciones ni soporte, y no cambia la licencia.

- **Binance Pay ID (UID de Binance):** `73300140`

<details>
<summary>Donación con criptomonedas</summary>

- **USDT (red BEP20 / BNB Smart Chain):** `0x21a82b85832c9bd69f09481ade36322aff25d125`
- **BTC (red Bitcoin):** `16QGQmpUQBnkSLtwcQQk8oYvLP9Er6EJQT`
- **TRX (red Tron / TRC20; depósito mínimo >0,99 TRX):** `TT3zts896npdPcZgv8wTtJRQV7TJzSxaxv`

Usa únicamente la red indicada para cada activo; enviar por otra red puede causar la pérdida de los fondos.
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
