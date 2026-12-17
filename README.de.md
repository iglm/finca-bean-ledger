<p align="center"><a href="README.md">Español</a> · <a href="README.en.md">English</a> · <a href="README.zh-CN.md">中文简体</a> · <a href="README.pt.md">Português</a> · <a href="README.fr.md">Français</a> · <a href="README.de.md">Deutsch</a> · <a href="README.ja.md">日本語</a> · <a href="README.ko.md">한국어</a> · <a href="README.ru.md">Русский</a> · <a href="README.hi.md">हिन्दी</a></p>

<p align="center"><img src="assets/readme-hero.svg" alt="Finca Cafetera — Lucas Mateo Tabares Franco" width="100%"></p>

<p align="center">[![License: MIT](https://img.shields.io/badge/license-MIT-16a34a?style=flat-square)](LICENSE) [![TypeScript](https://img.shields.io/badge/TypeScript-0f3d24?style=flat-square&logo=typescript&logoColor=white)](https://github.com/iglm/finca-bean-ledger) [![Last commit](https://img.shields.io/github/last-commit/iglm/finca-bean-ledger?style=flat-square&color=f59e0b)](https://github.com/iglm/finca-bean-ledger/commits) [![Author](https://img.shields.io/badge/author-Lucas%20Mateo%20Tabares%20Franco-7c4a12?style=flat-square)](https://lucasmateo.cloud)</p>

<p align="center"><strong>Deutsch</strong> · <a href="https://lucasmateo.cloud">lucasmateo.cloud</a> · <a href="https://github.com/iglm">Profil von Lucas Mateo Tabares Franco</a></p>

# Finca Cafetera

Webanwendung, um die vollständige Verwaltung eines Kaffeehofs zu führen: Parzellen, Arbeiten, Ernte, Aufbereitung, Geld, Inventar, Kosten pro Arroba und Gewinnschwelle.

## Architektur auf einen Blick

```mermaid
flowchart LR
  A["🌱 Lotes"] --> B["🧑‍🌾 Labores"]
  B --> C["🧺 Recolección"]
  C --> D["⚙️ Beneficio y calidad"]
  D --> E["💰 Ingresos y egresos"]
  E --> F["📊 Costo por arroba"]
```

## Was sie enthält

| Modul | Frage, die es beantwortet |
|---|---|
| Parzellen und Arbeiten | Was gibt es und was wurde getan? |
| Ernte | Wie viel kam herein und wem wird es abgerechnet? |
| Aufbereitung | Wie war der Ertrag? |
| Geld und Inventar | Wie viel kostet die Produktion und ab welchem Preis wird gewonnen? |

## 🔗 Links

- 📲 **Anwendung**: https://finca-bean-ledger.lovable.app
- 🌐 **Projektseite**: https://iglm.github.io/finca-cafetera/
- 🔒 [Datenschutzrichtlinie](https://iglm.github.io/privacidad/) · [Nutzungsbedingungen](https://iglm.github.io/terminos/)

## 📋 Was sie tut

- **Höfe und Parzellen**: Aufzeichnung der Produktionsstruktur des Hofs.
- **Aktivitäten und Arbeiten**: Planung und Aufzeichnung der Kulturarbeiten.
- **Ernte**: Ernteblatt und Abrechnung der Ernte.
- **Qualität und Aufbereitung**: Ertragsfaktor und Kontrolle der Aufbereitung.
- **Einnahmen, Ausgaben und Verkäufe**: der vollständige Fluss des Hofgelds.
- **Inventar**: Bestände an Betriebsmitteln und Kaffee.
- **Kosten pro Arroba und Gewinnschwelle**: automatisch aus den Aufzeichnungen berechnet, um zu wissen, wie viel die Produktion kostet und ab welchem Preis gewonnen wird.

## 🚦 Projektstand

- ✅ Webanwendung veröffentlicht und in Nutzung.
- ✅ Korrekturzyklus der Teilprüfungen geschlossen.
- 🔜 **Weg zu Google Play**: Verpackung mit Capacitor → signiertes AAB → geschlossener Test (≥12 Tester für 14 Tage) → Produktionsveröffentlichung.
- 📌 Bekannte Arbeit in den *Issues* des Repositorys aufgezeichnet.

## 🛠️ Stack

- **TanStack Start** + **React** + **TypeScript**
- **Vite** als Bauwerkzeug
- **Tailwind CSS** + **Radix UI**-Komponenten (shadcn)
- **Supabase** / **Drizzle** für Daten
- **Vitest** für Tests
- Projekt mit **Lovable** erstellt und bearbeitet, mit diesem Repository synchronisiert

## 💻 Lokale Entwicklung

Erfordert Node.js und npm.

```sh
git clone https://github.com/iglm/finca-bean-ledger.git
cd finca-bean-ledger
npm i
cp .env.example .env   # completa los valores de tu propio proyecto Supabase
npm run dev
```

Die notwendigen Variablen sind nur mit Namen in
[`.env.example`](.env.example) aufgeführt. Lade niemals eine echte `.env` hoch.

Verfügbare Skripte (siehe `package.json`):

| Skript | Aktion |
|---|---|
| `npm run dev` | Entwicklungsserver |
| `npm run build` | Produktionsbau |
| `npm run preview` | Bau-Vorschau |
| `npm run lint` | Codeprüfung mit ESLint |
| `npm test` | Tests mit Vitest |

## 👤 Autor

**Lucas Mateo Tabares Franco** — Agraringenieur (Universidad de Caldas), Berater der Federación Nacional de Cafeteros, Sevilla, Valle del Cauca, Kolumbien.

---

© Lucas Mateo Tabares Franco. Lizenz: siehe Abschnitt „Lizenz“ am Ende dieses README.

## Repository-Regeln

- Die Hofdaten jedes Nutzers sind privat und leben niemals in diesem Repository.
- Kein Geheimnis in git (Supabase-Schlüssel, Token, echte `.env`).
- Vor dem Gutheißen einer Version durch Nutzung auf dem bereitgestellten Link verifizieren.

## Stand und Pflege (2026-12-10)

- Verifikation durch Nutzung auf bereitgestelltem Link: Hof/Parzelle, Arbeit, Ernte, Verkauf, Inventar und Kosten pro Arroba mit Testdaten.
- Keine Version wird nur fürs Kompilieren für bereit erklärt; Mobil, Kontrast, exakte Texte und persistierte Daten werden geprüft.
- Store-Veröffentlichung nur mit vollständiger Beschreibung und ausdrücklichem Wort von Lucas Mateo Tabares Franco.

## 📸 Bildschirmfotos und Demo

- Anwendung in Nutzung: https://finca-bean-ledger.lovable.app
- Projektseite: https://iglm.github.io/finca-cafetera/

## 🔐 Sicherheit

Siehe [`SECURITY.md`](SECURITY.md): private Meldung von Schwachstellen,
kein Geheimnis in git und Hofaufzeichnungen durch RLS pro
Eigentümer geschützt.

## ⚖️ Lizenz

Dieses Projekt wird unter der [MIT](LICENSE)-Lizenz veröffentlicht.
Copyright © 2026 **Lucas Mateo Tabares Franco**.

<!-- ecosistema-lucas-mateo-2026-12-10 -->
## Schwester-Feldwerkzeuge

- [agro-field-tools](https://github.com/iglm/agro-field-tools) —
  Feldrechner von **Lucas Mateo Tabares Franco**: Huminsäure-
  dosierung mit Quelle, Fass-Biodigester und Bohrer/Rost-Untersuchung
  mit synthetischen Beispielen.
- [lucas-mateo-books-catalog](https://github.com/iglm/lucas-mateo-books-catalog)
  — offener Katalog der Bücher des Autors mit verifiziertem DOI.
- Web des Autors: [lucasmateo.cloud](https://lucasmateo.cloud)

## 🔀 Arbeitsabläufe

Diese drei Diagramme zeigen, wie Finca Cafetera aufgebaut ist, wie sie
eine Kaffeefamilie im Alltag nutzt und wie jede Version verifiziert wird,
bevor sie für gut befunden wird.

### 1. Architektur

Die Webanwendung zeichnet den Hof nach Modulen auf und berechnet die Kosten pro
Arroba aus diesen Aufzeichnungen; die Daten jedes Eigentümers bleiben
geschützt und leben niemals in diesem Repository.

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

### 2. Arbeitsablauf und Nutzung Schritt für Schritt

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

### 3. Verifikation und Qualität

Kompilieren genügt nicht: Jede Version wird mit Testdaten getestet und
durch Nutzung auf dem bereitgestellten Link verifiziert, bevor sie für bereit erklärt wird.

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

*Abschluss (Überprüfung 2026-12-13): aktiv und vom Haus gepflegt. Nutzung: den Nutzungsabschnitten dieses README folgen und das Ergebnis vor dem Abschluss verifizieren. Keine Schlüssel, Token oder privaten Daten in diesem README; Geheimnisse leben außerhalb des Repositorys im sicheren Tresor. Autor: Lucas Mateo Tabares Franco.*

<!-- donaciones-lucas-mateo -->
## Dieses Projekt unterstützen

Dieses Projekt ist unter seiner Lizenz kostenlos und Open Source und wird es bleiben. Wenn es dir nützlich ist und du die Arbeit von Lucas Mateo Tabares Franco unterstützen möchtest, kannst du freiwillig spenden. Eine Spende ist keine Voraussetzung für die Nutzung, kauft keine Funktionen oder keinen Support und ändert die Lizenz nicht.

- **Binance Pay ID (Binance-UID):** `73300140`

<details>
<summary>Kryptowährungs-Spende</summary>

- **USDT (BEP20- / BNB-Smart-Chain-Netzwerk):** `0x21a82b85832c9bd69f09481ade36322aff25d125`
- **BTC (Bitcoin-Netzwerk):** `16QGQmpUQBnkSLtwcQQk8oYvLP9Er6EJQT`
- **TRX (Tron- / TRC20-Netzwerk; Mindesteinzahlung >0,99 TRX):** `TT3zts896npdPcZgv8wTtJRQV7TJzSxaxv`

Verwende nur das für jeden Vermögenswert angegebene Netzwerk; das Senden über ein anderes Netzwerk kann zum Verlust der Mittel führen.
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
