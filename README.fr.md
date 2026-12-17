<p align="center"><a href="README.md">Español</a> · <a href="README.en.md">English</a> · <a href="README.zh-CN.md">中文简体</a> · <a href="README.pt.md">Português</a> · <a href="README.fr.md">Français</a> · <a href="README.de.md">Deutsch</a> · <a href="README.ja.md">日本語</a> · <a href="README.ko.md">한국어</a> · <a href="README.ru.md">Русский</a> · <a href="README.hi.md">हिन्दी</a></p>

<p align="center"><img src="assets/readme-hero.svg" alt="Finca Cafetera — Lucas Mateo Tabares Franco" width="100%"></p>

<p align="center">[![License: MIT](https://img.shields.io/badge/license-MIT-16a34a?style=flat-square)](LICENSE) [![TypeScript](https://img.shields.io/badge/TypeScript-0f3d24?style=flat-square&logo=typescript&logoColor=white)](https://github.com/iglm/finca-bean-ledger) [![Last commit](https://img.shields.io/github/last-commit/iglm/finca-bean-ledger?style=flat-square&color=f59e0b)](https://github.com/iglm/finca-bean-ledger/commits) [![Author](https://img.shields.io/badge/author-Lucas%20Mateo%20Tabares%20Franco-7c4a12?style=flat-square)](https://lucasmateo.cloud)</p>

<p align="center"><strong>Français</strong> · <a href="https://lucasmateo.cloud">lucasmateo.cloud</a> · <a href="https://github.com/iglm">Profil de Lucas Mateo Tabares Franco</a></p>

# Finca Cafetera

Application web pour tenir l'administration complète d'une ferme de café : parcelles, travaux, récolte, traitement, argent, inventaire, coût par arroba et point d'équilibre.

## Architecture en un coup d'œil

```mermaid
flowchart LR
  A["🌱 Lotes"] --> B["🧑‍🌾 Labores"]
  B --> C["🧺 Recolección"]
  C --> D["⚙️ Beneficio y calidad"]
  D --> E["💰 Ingresos y egresos"]
  E --> F["📊 Costo por arroba"]
```

## Ce qu'elle inclut

| Module | Question à laquelle il répond |
|---|---|
| Parcelles et travaux | Qu'y a-t-il et qu'a-t-on fait ? |
| Récolte | Combien est entré et à qui le règle-t-on ? |
| Traitement | Quel a été le rendement ? |
| Argent et inventaire | Combien coûte produire et à partir de quel prix gagne-t-on ? |

## 🔗 Liens

- 📲 **Application** : https://finca-bean-ledger.lovable.app
- 🌐 **Site du projet** : https://iglm.github.io/finca-cafetera/
- 🔒 [Politique de confidentialité](https://iglm.github.io/privacidad/) · [Conditions d'utilisation](https://iglm.github.io/terminos/)

## 📋 Ce qu'elle fait

- **Fermes et parcelles** : enregistrement de la structure productive de la ferme.
- **Activités et travaux** : programmation et enregistrement des travaux de la culture.
- **Récolte** : feuille de récolte et règlement de la moisson.
- **Qualité et traitement** : facteur de rendement et contrôle du traitement.
- **Revenus, dépenses et ventes** : le flux complet de l'argent de la ferme.
- **Inventaire** : stocks d'intrants et de café.
- **Coût par arroba et point d'équilibre** : calculés automatiquement à partir des enregistrements, pour savoir combien coûte produire et à partir de quel prix on gagne.

## 🚦 État du projet

- ✅ Application web publiée et en usage.
- ✅ Cycle de corrections des révisions partielles fermé.
- 🔜 **Route vers Google Play** : empaquetage avec Capacitor → AAB signé → test fermé (≥12 testeurs pendant 14 jours) → publication en production.
- 📌 Travail connu et enregistré dans les *issues* du dépôt.

## 🛠️ Stack

- **TanStack Start** + **React** + **TypeScript**
- **Vite** comme outil de construction
- **Tailwind CSS** + composants **Radix UI** (shadcn)
- **Supabase** / **Drizzle** pour les données
- **Vitest** pour les tests
- Projet créé et édité avec **Lovable**, synchronisé avec ce dépôt

## 💻 Développement local

Requiert Node.js et npm.

```sh
git clone https://github.com/iglm/finca-bean-ledger.git
cd finca-bean-ledger
npm i
cp .env.example .env   # completa los valores de tu propio proyecto Supabase
npm run dev
```

Les variables nécessaires sont listées, par noms seulement, dans
[`.env.example`](.env.example). Ne téléverse jamais un vrai `.env`.

Scripts disponibles (voir `package.json`) :

| Script | Action |
|---|---|
| `npm run dev` | Serveur de développement |
| `npm run build` | Construction de production |
| `npm run preview` | Aperçu de la construction |
| `npm run lint` | Révision de code avec ESLint |
| `npm test` | Tests avec Vitest |

## 👤 Auteur

**Lucas Mateo Tabares Franco** — Ingénieur agronome (Universidad de Caldas), vulgarisateur de la Federación Nacional de Cafeteros, Sevilla, Valle del Cauca, Colombie.

---

© Lucas Mateo Tabares Franco. Licence : voir la section « Licence » à la fin de ce README.

## Règles du dépôt

- Les données de fermes de chaque utilisateur sont privées et ne vivent jamais dans ce dépôt.
- Aucun secret dans git (clés Supabase, jetons, vrais `.env`).
- Vérifier par l'usage sur le lien déployé avant d'approuver une version.

## État et maintenance (2026-12-10)

- Vérification par l'usage sur lien déployé : ferme/parcelle, travail, récolte, vente, inventaire et coût par arroba avec des données de test.
- Aucune version n'est déclarée prête seulement pour compiler ; on révise mobile, contraste, textes exacts et données persistées.
- Publication en boutiques seulement avec fiche complète et parole expresse de Lucas Mateo Tabares Franco.

## 📸 Captures et démonstration

- Application en usage : https://finca-bean-ledger.lovable.app
- Site du projet : https://iglm.github.io/finca-cafetera/

## 🔐 Sécurité

Voir [`SECURITY.md`](SECURITY.md) : rapport privé de vulnérabilités,
aucun secret dans git et enregistrements de ferme protégés par RLS par
propriétaire.

## ⚖️ Licence

Ce projet se publie sous licence [MIT](LICENSE).
Copyright © 2026 **Lucas Mateo Tabares Franco**.

<!-- ecosistema-lucas-mateo-2026-12-10 -->
## Outils sœurs de terrain

- [agro-field-tools](https://github.com/iglm/agro-field-tools) —
  calculateurs de terrain de **Lucas Mateo Tabares Franco** : dose
  d'acides humiques avec source, biodigesteur en fût et sondage scolyte/rouille
  avec des exemples synthétiques.
- [lucas-mateo-books-catalog](https://github.com/iglm/lucas-mateo-books-catalog)
  — catalogue ouvert des livres de l'auteur avec DOI vérifié.
- Web de l'auteur : [lucasmateo.cloud](https://lucasmateo.cloud)

## 🔀 Flux de travail

Ces trois diagrammes montrent comment Finca Cafetera est assemblée, comment
une famille caféière l'utilise au quotidien et comment chaque version se vérifie
avant d'être approuvée.

### 1. Architecture

L'application web enregistre la ferme par modules et calcule le coût par
arroba à partir de ces enregistrements ; les données de chaque propriétaire restent
protégées et ne vivent jamais dans ce dépôt.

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

### 2. Flux de travail et usage pas à pas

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

### 3. Vérification et qualité

Compiler ne suffit pas : chaque version se teste avec des données de test et se
vérifie par l'usage sur le lien déployé avant d'être déclarée prête.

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

*Clôture (révision 2026-12-13) : actif et maintenu par la maison. Usage : suivre les sections d'usage de ce README et vérifier le résultat avant de le clore. Aucune clé, aucun jeton ni donnée privée dans ce README ; les secrets vivent hors du dépôt, dans le coffre sécurisé. Auteur : Lucas Mateo Tabares Franco.*

<!-- donaciones-lucas-mateo -->
## Soutenir ce projet

Ce projet est gratuit et open source sous sa licence, et il le restera. Si vous le trouvez utile et souhaitez soutenir le travail de Lucas Mateo Tabares Franco, vous pouvez faire un don volontaire. Le don n'est pas requis pour l'utiliser, n'achète ni fonctionnalités ni support, et ne change pas la licence.

- **Binance Pay ID (UID Binance):** `73300140`

<details>
<summary>Don en cryptomonnaies</summary>

- **USDT (réseau BEP20 / BNB Smart Chain):** `0x21a82b85832c9bd69f09481ade36322aff25d125`
- **BTC (réseau Bitcoin):** `16QGQmpUQBnkSLtwcQQk8oYvLP9Er6EJQT`
- **TRX (réseau Tron / TRC20 ; dépôt minimum >0,99 TRX):** `TT3zts896npdPcZgv8wTtJRQV7TJzSxaxv`

Utilisez uniquement le réseau indiqué pour chaque actif ; un envoi sur un autre réseau peut entraîner la perte des fonds.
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
