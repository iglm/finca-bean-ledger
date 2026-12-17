<p align="center"><a href="README.md">Español</a> · <a href="README.en.md">English</a> · <a href="README.zh-CN.md">中文简体</a> · <a href="README.pt.md">Português</a> · <a href="README.fr.md">Français</a> · <a href="README.de.md">Deutsch</a> · <a href="README.ja.md">日本語</a> · <a href="README.ko.md">한국어</a> · <a href="README.ru.md">Русский</a> · <a href="README.hi.md">हिन्दी</a></p>

<p align="center"><img src="assets/readme-hero.svg" alt="Finca Cafetera — Lucas Mateo Tabares Franco" width="100%"></p>

<p align="center">[![License: MIT](https://img.shields.io/badge/license-MIT-16a34a?style=flat-square)](LICENSE) [![TypeScript](https://img.shields.io/badge/TypeScript-0f3d24?style=flat-square&logo=typescript&logoColor=white)](https://github.com/iglm/finca-bean-ledger) [![Last commit](https://img.shields.io/github/last-commit/iglm/finca-bean-ledger?style=flat-square&color=f59e0b)](https://github.com/iglm/finca-bean-ledger/commits) [![Author](https://img.shields.io/badge/author-Lucas%20Mateo%20Tabares%20Franco-7c4a12?style=flat-square)](https://lucasmateo.cloud)</p>

<p align="center"><strong>Português</strong> · <a href="https://lucasmateo.cloud">lucasmateo.cloud</a> · <a href="https://github.com/iglm">Perfil de Lucas Mateo Tabares Franco</a></p>

# Finca Cafetera

Aplicação web para levar a administração completa de uma fazenda de café: lotes, trabalhos, colheita, beneficiamento, dinheiro, inventário, custo por arroba e ponto de equilíbrio.

## Arquitetura numa olhada

```mermaid
flowchart LR
  A["🌱 Lotes"] --> B["🧑‍🌾 Labores"]
  B --> C["🧺 Recolección"]
  C --> D["⚙️ Beneficio y calidad"]
  D --> E["💰 Ingresos y egresos"]
  E --> F["📊 Costo por arroba"]
```

## O que inclui

| Módulo | Pergunta que responde |
|---|---|
| Lotes e trabalhos | O que há e o que se fez? |
| Colheita | Quanto entrou e a quem se liquida? |
| Beneficiamento | Qual foi o rendimento? |
| Dinheiro e inventário | Quanto custa produzir e a partir de que preço se ganha? |

## 🔗 Links

- 📲 **Aplicação**: https://finca-bean-ledger.lovable.app
- 🌐 **Site do projeto**: https://iglm.github.io/finca-cafetera/
- 🔒 [Política de privacidade](https://iglm.github.io/privacidad/) · [Termos de uso](https://iglm.github.io/terminos/)

## 📋 O que faz

- **Fazendas e lotes**: registro da estrutura produtiva da fazenda.
- **Atividades e trabalhos**: programação e registro dos trabalhos da cultura.
- **Colheita**: planilha de colheita e liquidação da safra.
- **Qualidade e beneficiamento**: fator de rendimento e controle do beneficiamento.
- **Receitas, despesas e vendas**: o fluxo completo do dinheiro da fazenda.
- **Inventário**: estoques de insumos e de café.
- **Custo por arroba e ponto de equilíbrio**: calculados automaticamente a partir dos registros, para saber quanto custa produzir e a partir de que preço se ganha.

## 🚦 Estado do projeto

- ✅ Aplicação web publicada e em uso.
- ✅ Ciclo de correções das revisões parciais fechado.
- 🔜 **Rota ao Google Play**: empacotamento com Capacitor → AAB assinado → teste fechado (≥12 testadores durante 14 dias) → publicação em produção.
- 📌 Trabalho conhecido e registrado nos *issues* do repositório.

## 🛠️ Stack

- **TanStack Start** + **React** + **TypeScript**
- **Vite** como ferramenta de construção
- **Tailwind CSS** + componentes **Radix UI** (shadcn)
- **Supabase** / **Drizzle** para dados
- **Vitest** para testes
- Projeto criado e editado com **Lovable**, sincronizado com este repositório

## 💻 Desenvolvimento local

Requer Node.js e npm.

```sh
git clone https://github.com/iglm/finca-bean-ledger.git
cd finca-bean-ledger
npm i
cp .env.example .env   # completa los valores de tu propio proyecto Supabase
npm run dev
```

As variáveis necessárias estão listadas, só com nomes, em
[`.env.example`](.env.example). Nunca subas um `.env` real.

Scripts disponíveis (ver `package.json`):

| Script | Ação |
|---|---|
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Construção de produção |
| `npm run preview` | Pré-visualização da construção |
| `npm run lint` | Revisão de código com ESLint |
| `npm test` | Testes com Vitest |

## 👤 Autor

**Lucas Mateo Tabares Franco** — Engenheiro Agrônomo (Universidad de Caldas), extensionista da Federación Nacional de Cafeteros, Sevilla, Valle del Cauca, Colômbia.

---

© Lucas Mateo Tabares Franco. Licença: ver a seção «Licença» no final deste README.

## Regras do repositório

- Os dados de fazendas de cada usuário são privados e nunca vivem neste repositório.
- Nenhum segredo em git (chaves do Supabase, tokens, `.env` reais).
- Verificar por uso no link implantado antes de dar por boa uma versão.

## Estado e manutenção (2026-12-10)

- Verificação por uso em link implantado: fazenda/lote, trabalho, colheita, venda, inventário e custo por arroba com dados de teste.
- Nenhuma versão se declara pronta só por compilar; revisam-se móvel, contraste, textos exatos e dados persistidos.
- Publicação em lojas só com ficha completa e palavra expressa de Lucas Mateo Tabares Franco.

## 📸 Capturas e demonstração

- Aplicação em uso: https://finca-bean-ledger.lovable.app
- Site do projeto: https://iglm.github.io/finca-cafetera/

## 🔐 Segurança

Ver [`SECURITY.md`](SECURITY.md): reporte privado de vulnerabilidades,
nenhum segredo em git e registros de fazenda protegidos por RLS por
proprietário.

## ⚖️ Licença

Este projeto publica-se sob a licença [MIT](LICENSE).
Copyright © 2026 **Lucas Mateo Tabares Franco**.

<!-- ecosistema-lucas-mateo-2026-12-10 -->
## Ferramentas irmãs de campo

- [agro-field-tools](https://github.com/iglm/agro-field-tools) —
  calculadoras de campo de **Lucas Mateo Tabares Franco**: dose de
  ácidos húmicos com fonte, biodigestor em tambor e sondagem broca/ferrugem
  com exemplos sintéticos.
- [lucas-mateo-books-catalog](https://github.com/iglm/lucas-mateo-books-catalog)
  — catálogo aberto dos livros do autor com DOI verificado.
- Web do autor: [lucasmateo.cloud](https://lucasmateo.cloud)

## 🔀 Fluxos de trabalho

Estes três diagramas mostram como está armada a Finca Cafetera, como a
usa uma família cafeeira no dia a dia e como se verifica cada versão
antes de dá-la por boa.

### 1. Arquitetura

A aplicação web registra a fazenda por módulos e calcula o custo por
arroba a partir desses registros; os dados de cada proprietário ficam
protegidos e nunca vivem neste repositório.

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

### 2. Fluxo de trabalho e uso passo a passo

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

### 3. Verificação e qualidade

Compilar não basta: cada versão testa-se com dados de teste e
verifica-se por uso no link implantado antes de declará-la pronta.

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

*Fechamento (revisão 2026-12-13): ativo e em manutenção pela casa. Uso: seguir as seções de uso deste README e verificar o resultado antes de dá-lo por fechado. Sem chaves, tokens nem dados privados neste README; os segredos vivem fora do repositório, no cofre seguro. Autor: Lucas Mateo Tabares Franco.*

<!-- donaciones-lucas-mateo -->
## Apoie este projeto

Este projeto é gratuito e de código aberto sob a sua licença, e continuará sendo. Se ele for útil para você e quiser apoiar o trabalho de Lucas Mateo Tabares Franco, pode fazer uma doação voluntária. Doar não é requisito para usá-lo, não compra recursos nem suporte, e não muda a licença.

- **Binance Pay ID (UID da Binance):** `73300140`

<details>
<summary>Doação com criptomoedas</summary>

- **USDT (rede BEP20 / BNB Smart Chain):** `0x21a82b85832c9bd69f09481ade36322aff25d125`
- **BTC (rede Bitcoin):** `16QGQmpUQBnkSLtwcQQk8oYvLP9Er6EJQT`
- **TRX (rede Tron / TRC20; depósito mínimo >0,99 TRX):** `TT3zts896npdPcZgv8wTtJRQV7TJzSxaxv`

Use apenas a rede indicada para cada ativo; enviar por outra rede pode causar a perda dos fundos.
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
