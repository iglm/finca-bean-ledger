<p align="center"><a href="README.md">Español</a> · <a href="README.en.md">English</a> · <a href="README.zh-CN.md">中文简体</a> · <a href="README.pt.md">Português</a> · <a href="README.fr.md">Français</a> · <a href="README.de.md">Deutsch</a> · <a href="README.ja.md">日本語</a> · <a href="README.ko.md">한국어</a> · <a href="README.ru.md">Русский</a> · <a href="README.hi.md">हिन्दी</a></p>

<p align="center"><img src="assets/readme-hero.svg" alt="Finca Cafetera — Lucas Mateo Tabares Franco" width="100%"></p>

<p align="center">[![License: MIT](https://img.shields.io/badge/license-MIT-16a34a?style=flat-square)](LICENSE) [![TypeScript](https://img.shields.io/badge/TypeScript-0f3d24?style=flat-square&logo=typescript&logoColor=white)](https://github.com/iglm/finca-bean-ledger) [![Last commit](https://img.shields.io/github/last-commit/iglm/finca-bean-ledger?style=flat-square&color=f59e0b)](https://github.com/iglm/finca-bean-ledger/commits) [![Author](https://img.shields.io/badge/author-Lucas%20Mateo%20Tabares%20Franco-7c4a12?style=flat-square)](https://lucasmateo.cloud)</p>

<p align="center"><strong>中文简体</strong> · <a href="https://lucasmateo.cloud">lucasmateo.cloud</a> · <a href="https://github.com/iglm">Lucas Mateo Tabares Franco 的个人资料</a></p>

# Finca Cafetera

用于完整管理咖啡农场的 Web 应用：地块、农活、采收、加工、资金、库存、每阿罗巴成本和盈亏平衡点。

## 一眼看懂架构

```mermaid
flowchart LR
  A["🌱 Lotes"] --> B["🧑‍🌾 Labores"]
  B --> C["🧺 Recolección"]
  C --> D["⚙️ Beneficio y calidad"]
  D --> E["💰 Ingresos y egresos"]
  E --> F["📊 Costo por arroba"]
```

## 包含什么

| 模块 | 它回答的问题 |
|---|---|
| 地块与农活 | 有什么、做了什么？ |
| 采收 | 进来了多少、结算给谁？ |
| 加工 | 出成率是多少？ |
| 资金与库存 | 生产成本多少、从什么价格开始盈利？ |

## 🔗 链接

- 📲 **应用**：https://finca-bean-ledger.lovable.app
- 🌐 **项目网站**：https://iglm.github.io/finca-cafetera/
- 🔒 [隐私政策](https://iglm.github.io/privacidad/) · [使用条款](https://iglm.github.io/terminos/)

## 📋 它做什么

- **农场与地块**：记录农场的生产结构。
- **活动与农活**：安排和记录作物农活。
- **采收**：采收单和收成结算。
- **质量与加工**：出成率系数和加工控制。
- **收入、支出与销售**：农场资金的完整流动。
- **库存**：投入品和咖啡的存货。
- **每阿罗巴成本与盈亏平衡点**：根据记录自动计算，以知道生产成本多少、从什么价格开始盈利。

## 🚦 项目状态

- ✅ Web 应用已发布并在使用。
- ✅ 部分审查的修正周期已关闭。
- 🔜 **通往 Google Play 的路线**：用 Capacitor 打包 → 签名 AAB → 封闭测试（≥12 名测试者，14 天）→ 生产发布。
- 📌 已知工作记录在仓库的 *issues* 中。

## 🛠️ 技术栈

- **TanStack Start** + **React** + **TypeScript**
- **Vite** 作为构建工具
- **Tailwind CSS** + **Radix UI** 组件（shadcn）
- **Supabase** / **Drizzle** 用于数据
- **Vitest** 用于测试
- 项目用 **Lovable** 创建和编辑，与本仓库同步

## 💻 本地开发

需要 Node.js 和 npm。

```sh
git clone https://github.com/iglm/finca-bean-ledger.git
cd finca-bean-ledger
npm i
cp .env.example .env   # completa los valores de tu propio proyecto Supabase
npm run dev
```

所需变量仅以名称列在
[`.env.example`](.env.example) 中。永不上传真实的 `.env`。

可用脚本（见 `package.json`）：

| 脚本 | 动作 |
|---|---|
| `npm run dev` | 开发服务器 |
| `npm run build` | 生产构建 |
| `npm run preview` | 构建预览 |
| `npm run lint` | 用 ESLint 检查代码 |
| `npm test` | 用 Vitest 测试 |

## 👤 作者

**Lucas Mateo Tabares Franco** — 农艺工程师（Universidad de Caldas），Federación Nacional de Cafeteros 推广员，哥伦比亚考卡山谷省塞维利亚。

---

© Lucas Mateo Tabares Franco。许可证：见本 README 末尾的「许可证」一节。

## 仓库规则

- 每个用户的农场数据是私人的，永不住在本仓库中。
- git 中没有任何秘密（Supabase 密钥、令牌、真实 `.env`）。
- 在批准一个版本前，先在部署链接上通过使用验证。

## 状态与维护（2026-12-10）

- 在部署链接上通过使用验证：农场/地块、农活、采收、销售、库存和每阿罗巴成本，使用测试数据。
- 没有版本仅因编译通过就被宣布就绪；要检查移动端、对比度、确切文本和持久化数据。
- 只有在资料完整且 Lucas Mateo Tabares Franco 明确发话时才在商店发布。

## 📸 截图与演示

- 使用中的应用：https://finca-bean-ledger.lovable.app
- 项目网站：https://iglm.github.io/finca-cafetera/

## 🔐 安全

见 [`SECURITY.md`](SECURITY.md)：私下报告漏洞、
git 中没有秘密、农场记录按所有者以 RLS 保护。

## ⚖️ 许可证

本项目以 [MIT](LICENSE) 许可证发布。
版权 © 2026 **Lucas Mateo Tabares Franco**。

<!-- ecosistema-lucas-mateo-2026-12-10 -->
## 姐妹田间工具

- [agro-field-tools](https://github.com/iglm/agro-field-tools) —
  **Lucas Mateo Tabares Franco** 的田间计算器：带来源的腐植酸
  剂量、桶式沼气池，以及带合成示例的
  咖啡果小蠹/锈病调查。
- [lucas-mateo-books-catalog](https://github.com/iglm/lucas-mateo-books-catalog)
  — 作者书籍的开放目录，带已验证 DOI。
- 作者网站：[lucasmateo.cloud](https://lucasmateo.cloud)

## 🔀 工作流程

这三张图展示 Finca Cafetera 如何组装、咖啡家庭
如何日常使用它，以及每个版本在被批准前
如何验证。

### 1. 架构

Web 应用按模块记录农场，并根据这些记录计算每阿罗巴
成本；每个所有者的数据都受
保护，永不住在本仓库中。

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

### 2. 工作流程与逐步使用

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

### 3. 验证与质量

编译通过还不够：每个版本都用测试数据测试，并在宣布就绪前
在部署链接上通过使用验证。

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

*结尾（2026-12-13 审查）：活跃并由本之家维护。使用方法：遵循本 README 的使用章节，并在关闭前验证结果。本 README 中没有密钥、令牌或私人数据；秘密存放在仓库之外的安全保管库中。作者：Lucas Mateo Tabares Franco。*

<!-- donaciones-lucas-mateo -->
## 支持这个项目

本项目在其许可证下免费且开源，并将一直如此。如果你觉得它有用，并想支持 Lucas Mateo Tabares Franco 的工作，可以自愿捐赠。捐赠不是使用它的必要条件，不会购买功能或支持，也不会改变许可证。

- **Binance Pay ID（Binance UID）:** `73300140`

<details>
<summary>加密货币捐赠</summary>

- **USDT（BEP20 / BNB Smart Chain 网络）:** `0x21a82b85832c9bd69f09481ade36322aff25d125`
- **BTC（Bitcoin 网络）:** `16QGQmpUQBnkSLtwcQQk8oYvLP9Er6EJQT`
- **TRX（Tron / TRC20 网络；最低存款 >0.99 TRX）:** `TT3zts896npdPcZgv8wTtJRQV7TJzSxaxv`

请仅使用每个资产所示的网络；通过其他网络发送可能导致资金损失。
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
