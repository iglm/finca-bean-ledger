<p align="center"><a href="README.md">Español</a> · <a href="README.en.md">English</a> · <a href="README.zh-CN.md">中文简体</a> · <a href="README.pt.md">Português</a> · <a href="README.fr.md">Français</a> · <a href="README.de.md">Deutsch</a> · <a href="README.ja.md">日本語</a> · <a href="README.ko.md">한국어</a> · <a href="README.ru.md">Русский</a> · <a href="README.hi.md">हिन्दी</a></p>

<p align="center"><img src="assets/readme-hero.svg" alt="Finca Cafetera — Lucas Mateo Tabares Franco" width="100%"></p>

<p align="center">[![License: MIT](https://img.shields.io/badge/license-MIT-16a34a?style=flat-square)](LICENSE) [![TypeScript](https://img.shields.io/badge/TypeScript-0f3d24?style=flat-square&logo=typescript&logoColor=white)](https://github.com/iglm/finca-bean-ledger) [![Last commit](https://img.shields.io/github/last-commit/iglm/finca-bean-ledger?style=flat-square&color=f59e0b)](https://github.com/iglm/finca-bean-ledger/commits) [![Author](https://img.shields.io/badge/author-Lucas%20Mateo%20Tabares%20Franco-7c4a12?style=flat-square)](https://lucasmateo.cloud)</p>

<p align="center"><strong>日本語</strong> · <a href="https://lucasmateo.cloud">lucasmateo.cloud</a> · <a href="https://github.com/iglm">Lucas Mateo Tabares Franco のプロフィール</a></p>

# Finca Cafetera

コーヒー農場の完全な管理を行う Web アプリケーション：区画、作業、収穫、加工、お金、在庫、アローバあたりのコスト、損益分岐点。

## 一目で見るアーキテクチャ

```mermaid
flowchart LR
  A["🌱 Lotes"] --> B["🧑‍🌾 Labores"]
  B --> C["🧺 Recolección"]
  C --> D["⚙️ Beneficio y calidad"]
  D --> E["💰 Ingresos y egresos"]
  E --> F["📊 Costo por arroba"]
```

## 含まれるもの

| モジュール | 答える質問 |
|---|---|
| 区画と作業 | 何があり、何をしたか？ |
| 収穫 | どれだけ入り、誰に精算するか？ |
| 加工 | 歩留まりはどうだったか？ |
| お金と在庫 | 生産コストはいくらで、どの価格から利益が出るか？ |

## 🔗 リンク

- 📲 **アプリケーション**：https://finca-bean-ledger.lovable.app
- 🌐 **プロジェクトサイト**：https://iglm.github.io/finca-cafetera/
- 🔒 [プライバシーポリシー](https://iglm.github.io/privacidad/) · [利用規約](https://iglm.github.io/terminos/)

## 📋 何をするか

- **農場と区画**：農場の生産構造の記録。
- **活動と作業**：作物作業の計画と記録。
- **収穫**：収穫表と収穫物の精算。
- **品質と加工**：歩留まり係数と加工の管理。
- **収入、支出、販売**：農場のお金の完全な流れ。
- **在庫**：投入材とコーヒーの在庫。
- **アローバあたりのコストと損益分岐点**：記録から自動計算され、生産コストと、どの価格から利益が出るかを知るため。

## 🚦 プロジェクトの状態

- ✅ Web アプリケーションは公開され、使用中。
- ✅ 部分レビューの修正サイクルは終了。
- 🔜 **Google Play への道**：Capacitor でパッケージング → 署名済み AAB → クローズドテスト（≥12 人のテスター、14 日間）→ 本番公開。
- 📌 既知の作業はリポジトリの *issues* に記録。

## 🛠️ スタック

- **TanStack Start** + **React** + **TypeScript**
- ビルドツールとして **Vite**
- **Tailwind CSS** + **Radix UI** コンポーネント（shadcn）
- データに **Supabase** / **Drizzle**
- テストに **Vitest**
- プロジェクトは **Lovable** で作成・編集され、このリポジトリと同期

## 💻 ローカル開発

Node.js と npm が必要です。

```sh
git clone https://github.com/iglm/finca-bean-ledger.git
cd finca-bean-ledger
npm i
cp .env.example .env   # completa los valores de tu propio proyecto Supabase
npm run dev
```

必要な変数は名前のみで
[`.env.example`](.env.example) に列挙されています。本物の `.env` を決してアップロードしないでください。

利用可能なスクリプト（`package.json` を参照）：

| スクリプト | アクション |
|---|---|
| `npm run dev` | 開発サーバー |
| `npm run build` | 本番ビルド |
| `npm run preview` | ビルドのプレビュー |
| `npm run lint` | ESLint によるコードレビュー |
| `npm test` | Vitest によるテスト |

## 👤 著者

**Lucas Mateo Tabares Franco** — 農学技師（Universidad de Caldas）、Federación Nacional de Cafeteros の普及員、コロンビア、バジェ・デル・カウカ県セビリア。

---

© Lucas Mateo Tabares Franco。ライセンス：この README の末尾の「ライセンス」セクションを参照。

## リポジトリのルール

- 各ユーザーの農場データは私的であり、決してこのリポジトリに住みません。
- git に秘密はありません（Supabase キー、トークン、本物の `.env`）。
- バージョンを良しとする前に、デプロイ済みリンクで使用により検証します。

## 状態と保守（2026-12-10）

- デプロイ済みリンクで使用による検証：農場／区画、作業、収穫、販売、在庫、アローバあたりのコストをテストデータで。
- コンパイルだけで準備完了と宣言されるバージョンはありません。モバイル、コントラスト、正確なテキスト、永続化されたデータをレビューします。
- ストア公開は、完全な掲載情報と Lucas Mateo Tabares Franco の明示的な言葉がある場合のみ。

## 📸 スクリーンショットとデモ

- 使用中のアプリケーション：https://finca-bean-ledger.lovable.app
- プロジェクトサイト：https://iglm.github.io/finca-cafetera/

## 🔐 セキュリティ

[`SECURITY.md`](SECURITY.md) を参照：脆弱性の私的報告、
git に秘密なし、農場記録は所有者ごとの RLS で保護。

## ⚖️ ライセンス

このプロジェクトは [MIT](LICENSE) ライセンスで公開されています。
著作権 © 2026 **Lucas Mateo Tabares Franco**。

<!-- ecosistema-lucas-mateo-2026-12-10 -->
## 姉妹フィールドツール

- [agro-field-tools](https://github.com/iglm/agro-field-tools) —
  **Lucas Mateo Tabares Franco** のフィールド計算機：出典付き腐植酸
  用量、ドラム式バイオダイジェスター、合成例付きの
  コーヒーベリーボーラー／さび病調査。
- [lucas-mateo-books-catalog](https://github.com/iglm/lucas-mateo-books-catalog)
  — 検証済み DOI 付きの著者の本のオープンカタログ。
- 著者の Web：[lucasmateo.cloud](https://lucasmateo.cloud)

## 🔀 ワークフロー

この 3 つの図は、Finca Cafetera がどう組み立てられているか、コーヒー
家族が日常でどう使うか、各バージョンが良しとされる前に
どう検証されるかを示します。

### 1. アーキテクチャ

Web アプリケーションはモジュールごとに農場を記録し、それらの記録からアローバあたりの
コストを計算します。各所有者のデータは保護されたままで、
決してこのリポジトリに住みません。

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

### 2. ワークフローと段階的な使用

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

### 3. 検証と品質

コンパイルでは不十分です。各バージョンはテストデータでテストされ、
準備完了と宣言される前にデプロイ済みリンクで使用により検証されます。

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

*締め（2026-12-13 レビュー）：アクティブで、家が保守しています。使い方：この README の使用セクションに従い、閉じる前に結果を検証すること。この README にキー、トークン、私的データはありません。秘密はリポジトリの外、安全な保管庫にあります。著者：Lucas Mateo Tabares Franco。*

<!-- donaciones-lucas-mateo -->
## このプロジェクトを支援する

このプロジェクトはそのライセンスの下で無料かつオープンソースであり、今後もそうあり続けます。役に立つと感じ、Lucas Mateo Tabares Franco の仕事を支援したい場合は、任意で寄付できます。寄付は使用の要件ではなく、機能やサポートを購入するものでもなく、ライセンスを変更するものでもありません。

- **Binance Pay ID（Binance UID）:** `73300140`

<details>
<summary>暗号資産による寄付</summary>

- **USDT（BEP20 / BNB Smart Chain ネットワーク）:** `0x21a82b85832c9bd69f09481ade36322aff25d125`
- **BTC（Bitcoin ネットワーク）:** `16QGQmpUQBnkSLtwcQQk8oYvLP9Er6EJQT`
- **TRX（Tron / TRC20 ネットワーク；最低入金 >0.99 TRX）:** `TT3zts896npdPcZgv8wTtJRQV7TJzSxaxv`

各資産に示されたネットワークのみを使用してください。別のネットワークで送ると資金を失う可能性があります。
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
