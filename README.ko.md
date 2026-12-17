<p align="center"><a href="README.md">Español</a> · <a href="README.en.md">English</a> · <a href="README.zh-CN.md">中文简体</a> · <a href="README.pt.md">Português</a> · <a href="README.fr.md">Français</a> · <a href="README.de.md">Deutsch</a> · <a href="README.ja.md">日本語</a> · <a href="README.ko.md">한국어</a> · <a href="README.ru.md">Русский</a> · <a href="README.hi.md">हिन्दी</a></p>

<p align="center"><img src="assets/readme-hero.svg" alt="Finca Cafetera — Lucas Mateo Tabares Franco" width="100%"></p>

<p align="center">[![License: MIT](https://img.shields.io/badge/license-MIT-16a34a?style=flat-square)](LICENSE) [![TypeScript](https://img.shields.io/badge/TypeScript-0f3d24?style=flat-square&logo=typescript&logoColor=white)](https://github.com/iglm/finca-bean-ledger) [![Last commit](https://img.shields.io/github/last-commit/iglm/finca-bean-ledger?style=flat-square&color=f59e0b)](https://github.com/iglm/finca-bean-ledger/commits) [![Author](https://img.shields.io/badge/author-Lucas%20Mateo%20Tabares%20Franco-7c4a12?style=flat-square)](https://lucasmateo.cloud)</p>

<p align="center"><strong>한국어</strong> · <a href="https://lucasmateo.cloud">lucasmateo.cloud</a> · <a href="https://github.com/iglm">Lucas Mateo Tabares Franco의 프로필</a></p>

# Finca Cafetera

커피 농장의 완전한 관리를 맡는 웹 애플리케이션: 구획, 작업, 수확, 가공, 돈, 재고, 아로바당 비용, 손익분기점.

## 한눈에 보는 아키텍처

```mermaid
flowchart LR
  A["🌱 Lotes"] --> B["🧑‍🌾 Labores"]
  B --> C["🧺 Recolección"]
  C --> D["⚙️ Beneficio y calidad"]
  D --> E["💰 Ingresos y egresos"]
  E --> F["📊 Costo por arroba"]
```

## 포함하는 것

| 모듈 | 답하는 질문 |
|---|---|
| 구획과 작업 | 무엇이 있고 무엇을 했는가? |
| 수확 | 얼마가 들어왔고 누구에게 정산하는가? |
| 가공 | 수율은 어땠는가? |
| 돈과 재고 | 생산 비용은 얼마이며 어느 가격부터 이익인가? |

## 🔗 링크

- 📲 **애플리케이션**: https://finca-bean-ledger.lovable.app
- 🌐 **프로젝트 사이트**: https://iglm.github.io/finca-cafetera/
- 🔒 [개인정보 정책](https://iglm.github.io/privacidad/) · [이용 약관](https://iglm.github.io/terminos/)

## 📋 하는 일

- **농장과 구획**: 농장의 생산 구조 기록.
- **활동과 작업**: 작물 작업의 계획과 기록.
- **수확**: 수확표와 수확물 정산.
- **품질과 가공**: 수율 계수와 가공 관리.
- **수입, 지출, 판매**: 농장 돈의 완전한 흐름.
- **재고**: 투입재와 커피의 재고.
- **아로바당 비용과 손익분기점**: 기록에서 자동 계산되어 생산 비용과 어느 가격부터 이익인지 알기 위함.

## 🚦 프로젝트 상태

- ✅ 웹 애플리케이션 공개 및 사용 중.
- ✅ 부분 검토의 수정 사이클 종료.
- 🔜 **Google Play로 가는 길**: Capacitor로 패키징 → 서명된 AAB → 비공개 테스트(≥12명 테스터, 14일) → 프로덕션 공개.
- 📌 알려진 작업은 저장소의 *issues*에 기록.

## 🛠️ 스택

- **TanStack Start** + **React** + **TypeScript**
- 빌드 도구로 **Vite**
- **Tailwind CSS** + **Radix UI** 컴포넌트(shadcn)
- 데이터에 **Supabase** / **Drizzle**
- 테스트에 **Vitest**
- 프로젝트는 **Lovable**로 만들고 편집하며 이 저장소와 동기화

## 💻 로컬 개발

Node.js와 npm이 필요합니다.

```sh
git clone https://github.com/iglm/finca-bean-ledger.git
cd finca-bean-ledger
npm i
cp .env.example .env   # completa los valores de tu propio proyecto Supabase
npm run dev
```

필요한 변수는 이름만으로
[`.env.example`](.env.example)에 나열되어 있습니다. 실제 `.env`를 결코 올리지 마세요.

사용 가능한 스크립트(`package.json` 참조):

| 스크립트 | 동작 |
|---|---|
| `npm run dev` | 개발 서버 |
| `npm run build` | 프로덕션 빌드 |
| `npm run preview` | 빌드 미리보기 |
| `npm run lint` | ESLint로 코드 검토 |
| `npm test` | Vitest로 테스트 |

## 👤 저자

**Lucas Mateo Tabares Franco** — 농업 엔지니어(Universidad de Caldas), Federación Nacional de Cafeteros 보급원, 콜롬비아 바예델카우카주 세비야.

---

© Lucas Mateo Tabares Franco. 라이선스: 이 README 끝의 «라이선스» 섹션 참조.

## 저장소 규칙

- 각 사용자의 농장 데이터는 개인적이며 결코 이 저장소에 살지 않습니다.
- git에 비밀 없음(Supabase 키, 토큰, 실제 `.env`).
- 버전을 좋다고 하기 전에 배포된 링크에서 사용으로 검증합니다.

## 상태와 유지 관리 (2026-12-10)

- 배포된 링크에서 사용으로 검증: 농장/구획, 작업, 수확, 판매, 재고, 아로바당 비용을 테스트 데이터로.
- 컴파일만으로 준비됐다고 선언되는 버전은 없습니다; 모바일, 대비, 정확한 텍스트, 지속된 데이터를 검토합니다.
- 스토어 공개는 완전한 등록 정보와 Lucas Mateo Tabares Franco의 명시적 말이 있을 때만.

## 📸 스크린샷과 데모

- 사용 중인 애플리케이션: https://finca-bean-ledger.lovable.app
- 프로젝트 사이트: https://iglm.github.io/finca-cafetera/

## 🔐 보안

[`SECURITY.md`](SECURITY.md) 참조: 취약점 비공개 보고,
git에 비밀 없음, 농장 기록은 소유자별 RLS로 보호.

## ⚖️ 라이선스

이 프로젝트는 [MIT](LICENSE) 라이선스로 공개됩니다.
저작권 © 2026 **Lucas Mateo Tabares Franco**.

<!-- ecosistema-lucas-mateo-2026-12-10 -->
## 자매 현장 도구

- [agro-field-tools](https://github.com/iglm/agro-field-tools) —
  **Lucas Mateo Tabares Franco**의 현장 계산기: 출처 있는 부식산
  용량, 드럼 바이오다이제스터, 합성 예시가 있는
  커피베리보러/녹병 조사.
- [lucas-mateo-books-catalog](https://github.com/iglm/lucas-mateo-books-catalog)
  — 검증된 DOI가 있는 저자 책의 열린 카탈로그.
- 저자의 웹: [lucasmateo.cloud](https://lucasmateo.cloud)

## 🔀 워크플로

이 세 다이어그램은 Finca Cafetera가 어떻게 조립되었는지, 커피
가족이 일상에서 어떻게 쓰는지, 각 버전이 좋다고 하기 전에
어떻게 검증되는지 보여줍니다.

### 1. 아키텍처

웹 애플리케이션은 모듈별로 농장을 기록하고 그 기록에서 아로바당
비용을 계산합니다; 각 소유자의 데이터는 보호된 채로
결코 이 저장소에 살지 않습니다.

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

### 2. 워크플로와 단계별 사용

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

### 3. 검증과 품질

컴파일로는 부족합니다: 각 버전은 테스트 데이터로 테스트되고
준비됐다고 선언되기 전에 배포된 링크에서 사용으로 검증됩니다.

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

*마무리(2026-12-13 검토): 활성 상태이며 집안에서 유지 관리합니다. 사용법: 이 README의 사용 섹션을 따르고 닫기 전에 결과를 검증하세요. 이 README에는 키, 토큰, 개인 데이터가 없습니다. 비밀은 저장소 밖 안전한 보관함에 있습니다. 저자: Lucas Mateo Tabares Franco.*

<!-- donaciones-lucas-mateo -->
## 이 프로젝트 후원하기

이 프로젝트는 라이선스에 따라 무료 오픈 소스이며 앞으로도 그럴 것입니다. 유용하다고 느끼고 Lucas Mateo Tabares Franco의 작업을 후원하고 싶다면 자발적으로 기부할 수 있습니다. 기부는 사용 요건이 아니며, 기능이나 지원을 구매하지 않고, 라이선스를 변경하지 않습니다.

- **Binance Pay ID (Binance UID):** `73300140`

<details>
<summary>암호화폐 기부</summary>

- **USDT (BEP20 / BNB Smart Chain 네트워크):** `0x21a82b85832c9bd69f09481ade36322aff25d125`
- **BTC (Bitcoin 네트워크):** `16QGQmpUQBnkSLtwcQQk8oYvLP9Er6EJQT`
- **TRX (Tron / TRC20 네트워크; 최소 입금 >0.99 TRX):** `TT3zts896npdPcZgv8wTtJRQV7TJzSxaxv`

각 자산에 표시된 네트워크만 사용하세요. 다른 네트워크로 보내면 자금을 잃을 수 있습니다.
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
