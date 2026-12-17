<p align="center"><a href="README.md">Español</a> · <a href="README.en.md">English</a> · <a href="README.zh-CN.md">中文简体</a> · <a href="README.pt.md">Português</a> · <a href="README.fr.md">Français</a> · <a href="README.de.md">Deutsch</a> · <a href="README.ja.md">日本語</a> · <a href="README.ko.md">한국어</a> · <a href="README.ru.md">Русский</a> · <a href="README.hi.md">हिन्दी</a></p>

<p align="center"><img src="assets/readme-hero.svg" alt="Finca Cafetera — Lucas Mateo Tabares Franco" width="100%"></p>

<p align="center">[![License: MIT](https://img.shields.io/badge/license-MIT-16a34a?style=flat-square)](LICENSE) [![TypeScript](https://img.shields.io/badge/TypeScript-0f3d24?style=flat-square&logo=typescript&logoColor=white)](https://github.com/iglm/finca-bean-ledger) [![Last commit](https://img.shields.io/github/last-commit/iglm/finca-bean-ledger?style=flat-square&color=f59e0b)](https://github.com/iglm/finca-bean-ledger/commits) [![Author](https://img.shields.io/badge/author-Lucas%20Mateo%20Tabares%20Franco-7c4a12?style=flat-square)](https://lucasmateo.cloud)</p>

<p align="center"><strong>हिन्दी</strong> · <a href="https://lucasmateo.cloud">lucasmateo.cloud</a> · <a href="https://github.com/iglm">Lucas Mateo Tabares Franco की प्रोफ़ाइल</a></p>

# Finca Cafetera

कॉफ़ी खेत का पूर्ण प्रशासन रखने के लिए वेब एप्लिकेशन: भूखंड, काम, तुड़ाई, प्रसंस्करण, पैसा, इन्वेंटरी, प्रति अरोबा लागत और ब्रेक-ईवन बिंदु।

## एक नज़र में वास्तुकला

```mermaid
flowchart LR
  A["🌱 Lotes"] --> B["🧑‍🌾 Labores"]
  B --> C["🧺 Recolección"]
  C --> D["⚙️ Beneficio y calidad"]
  D --> E["💰 Ingresos y egresos"]
  E --> F["📊 Costo por arroba"]
```

## इसमें क्या शामिल है

| मॉड्यूल | वह प्रश्न जिसका यह उत्तर देता है |
|---|---|
| भूखंड और काम | क्या है और क्या किया गया? |
| तुड़ाई | कितना आया और किसे हिसाब दिया जाता है? |
| प्रसंस्करण | उपज कितनी थी? |
| पैसा और इन्वेंटरी | उत्पादन में कितना खर्च आता है और किस कीमत से लाभ होता है? |

## 🔗 लिंक

- 📲 **एप्लिकेशन**: https://finca-bean-ledger.lovable.app
- 🌐 **परियोजना साइट**: https://iglm.github.io/finca-cafetera/
- 🔒 [गोपनीयता नीति](https://iglm.github.io/privacidad/) · [उपयोग की शर्तें](https://iglm.github.io/terminos/)

## 📋 यह क्या करता है

- **खेत और भूखंड**: खेत की उत्पादन संरचना का अभिलेख।
- **गतिविधियाँ और काम**: फसल के कामों की योजना और अभिलेख।
- **तुड़ाई**: तुड़ाई पत्रक और फसल का हिसाब।
- **गुणवत्ता और प्रसंस्करण**: उपज गुणक और प्रसंस्करण नियंत्रण।
- **आय, व्यय और बिक्री**: खेत के पैसे का पूर्ण प्रवाह।
- **इन्वेंटरी**: आदानों और कॉफ़ी का भंडार।
- **प्रति अरोबा लागत और ब्रेक-ईवन बिंदु**: अभिलेखों से स्वचालित गणना, यह जानने के लिए कि उत्पादन में कितना खर्च आता है और किस कीमत से लाभ होता है।

## 🚦 परियोजना स्थिति

- ✅ वेब एप्लिकेशन प्रकाशित और उपयोग में है।
- ✅ आंशिक समीक्षाओं का सुधार चक्र बंद हुआ।
- 🔜 **Google Play का मार्ग**: Capacitor से पैकेजिंग → हस्ताक्षरित AAB → बंद परीक्षण (≥12 परीक्षक, 14 दिनों तक) → प्रोडक्शन प्रकाशन।
- 📌 ज्ञात कार्य रिपॉज़िटरी के *issues* में दर्ज है।

## 🛠️ स्टैक

- **TanStack Start** + **React** + **TypeScript**
- निर्माण उपकरण के रूप में **Vite**
- **Tailwind CSS** + **Radix UI** घटक (shadcn)
- डेटा के लिए **Supabase** / **Drizzle**
- परीक्षणों के लिए **Vitest**
- परियोजना **Lovable** से बनाई और संपादित, इस रिपॉज़िटरी से सिंक

## 💻 स्थानीय विकास

Node.js और npm चाहिए।

```sh
git clone https://github.com/iglm/finca-bean-ledger.git
cd finca-bean-ledger
npm i
cp .env.example .env   # completa los valores de tu propio proyecto Supabase
npm run dev
```

आवश्यक चर केवल नामों से
[`.env.example`](.env.example) में सूचीबद्ध हैं। असली `.env` कभी अपलोड न करें।

उपलब्ध स्क्रिप्ट (`package.json` देखें):

| स्क्रिप्ट | क्रिया |
|---|---|
| `npm run dev` | विकास सर्वर |
| `npm run build` | प्रोडक्शन निर्माण |
| `npm run preview` | निर्माण पूर्वावलोकन |
| `npm run lint` | ESLint से कोड समीक्षा |
| `npm test` | Vitest से परीक्षण |

## 👤 लेखक

**Lucas Mateo Tabares Franco** — कृषि अभियंता (Universidad de Caldas), Federación Nacional de Cafeteros के विस्तारक, सेविला, वैले डेल काउका, कोलंबिया।

---

© Lucas Mateo Tabares Franco। लाइसेंस: इस README के अंत में «लाइसेंस» अनुभाग देखें।

## रिपॉज़िटरी नियम

- हर उपयोगकर्ता के खेत डेटा निजी हैं और कभी इस रिपॉज़िटरी में नहीं रहते।
- git में कोई रहस्य नहीं (Supabase कुंजियाँ, टोकन, असली `.env`)।
- संस्करण को अच्छा मानने से पहले तैनात लिंक पर उपयोग द्वारा सत्यापित करें।

## स्थिति और रखरखाव (2026-12-10)

- तैनात लिंक पर उपयोग द्वारा सत्यापन: खेत/भूखंड, काम, तुड़ाई, बिक्री, इन्वेंटरी और प्रति अरोबा लागत परीक्षण डेटा के साथ।
- कोई संस्करण केवल संकलन से तैयार घोषित नहीं होता; मोबाइल, कंट्रास्ट, सटीक पाठ और स्थायी डेटा की समीक्षा होती है।
- स्टोर प्रकाशन केवल पूर्ण विवरण और Lucas Mateo Tabares Franco के स्पष्ट शब्द से।

## 📸 स्क्रीनशॉट और प्रदर्शन

- उपयोग में एप्लिकेशन: https://finca-bean-ledger.lovable.app
- परियोजना साइट: https://iglm.github.io/finca-cafetera/

## 🔐 सुरक्षा

[`SECURITY.md`](SECURITY.md) देखें: कमज़ोरियों की निजी रिपोर्ट,
git में कोई रहस्य नहीं और मालिक अनुसार RLS से सुरक्षित खेत अभिलेख।

## ⚖️ लाइसेंस

यह परियोजना [MIT](LICENSE) लाइसेंस के तहत प्रकाशित है।
कॉपीराइट © 2026 **Lucas Mateo Tabares Franco**।

<!-- ecosistema-lucas-mateo-2026-12-10 -->
## बहन क्षेत्र उपकरण

- [agro-field-tools](https://github.com/iglm/agro-field-tools) —
  **Lucas Mateo Tabares Franco** के क्षेत्र कैलकुलेटर: स्रोत सहित ह्यूमिक एसिड
  खुराक, ड्रम बायोडाइजेस्टर और सिंथेटिक उदाहरणों सहित बोरर/रस्ट सर्वेक्षण।
- [lucas-mateo-books-catalog](https://github.com/iglm/lucas-mateo-books-catalog)
  — सत्यापित DOI सहित लेखक की पुस्तकों की खुली सूची।
- लेखक का वेब: [lucasmateo.cloud](https://lucasmateo.cloud)

## 🔀 कार्यप्रवाह

ये तीन आरेख दिखाते हैं Finca Cafetera कैसे जुड़ी है, कॉफ़ी
परिवार रोज़मर्रा में इसका उपयोग कैसे करता है और हर संस्करण अच्छा मानने से पहले
कैसे सत्यापित होता है।

### 1. वास्तुकला

वेब एप्लिकेशन मॉड्यूल अनुसार खेत दर्ज करता है और उन अभिलेखों से प्रति
अरोबा लागत की गणना करता है; हर मालिक का डेटा सुरक्षित रहता है
और कभी इस रिपॉज़िटरी में नहीं रहता।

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

### 2. कार्यप्रवाह और चरण-दर-चरण उपयोग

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

### 3. सत्यापन और गुणवत्ता

संकलन पर्याप्त नहीं: हर संस्करण परीक्षण डेटा से परखा जाता है और
तैयार घोषित करने से पहले तैनात लिंक पर उपयोग द्वारा सत्यापित होता है।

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

*समापन (समीक्षा 2026-12-13): सक्रिय है और घर द्वारा बनाए रखा जाता है। उपयोग: इस README के उपयोग अनुभागों का पालन करें और बंद करने से पहले परिणाम सत्यापित करें। इस README में कोई कुंजी, टोकन या निजी डेटा नहीं है; रहस्य रिपॉज़िटरी के बाहर, सुरक्षित तिजोरी में रहते हैं। लेखक: Lucas Mateo Tabares Franco।*

<!-- donaciones-lucas-mateo -->
## इस परियोजना का समर्थन करें

यह परियोजना अपने लाइसेंस के तहत मुफ़्त और ओपन सोर्स है, और ऐसी ही रहेगी। यदि यह आपको उपयोगी लगे और आप Lucas Mateo Tabares Franco के काम का समर्थन करना चाहें, तो आप स्वैच्छिक दान कर सकते हैं। दान करना इसके उपयोग की शर्त नहीं है, इससे सुविधाएँ या सहायता नहीं मिलती, और लाइसेंस नहीं बदलता।

- **Binance Pay ID (Binance UID):** `73300140`

<details>
<summary>क्रिप्टोकरेंसी दान</summary>

- **USDT (BEP20 / BNB Smart Chain नेटवर्क):** `0x21a82b85832c9bd69f09481ade36322aff25d125`
- **BTC (Bitcoin नेटवर्क):** `16QGQmpUQBnkSLtwcQQk8oYvLP9Er6EJQT`
- **TRX (Tron / TRC20 नेटवर्क; न्यूनतम जमा >0.99 TRX):** `TT3zts896npdPcZgv8wTtJRQV7TJzSxaxv`

प्रत्येक संपत्ति के लिए दिखाए गए नेटवर्क का ही उपयोग करें; किसी अन्य नेटवर्क से भेजने पर धन खो सकता है।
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
