# ☕ Finca Cafetera — Finca Bean Ledger

El **libro digital de la finca cafetera**: una aplicación web para llevar la administración completa de una finca de café, desde el lote hasta el costo por arroba.

Desarrollada por **Lucas Mateo Tabares Franco**, Ingeniero Agrónomo y extensionista de la Federación Nacional de Cafeteros, pensando en el trabajo real del productor y del técnico en campo.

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
