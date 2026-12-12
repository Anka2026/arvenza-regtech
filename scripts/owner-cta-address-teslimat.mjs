import fs from "node:fs";

const OFFICES = {
  tr: {
    label: "Dijital Çözüm Merkezi",
    address: "Üniversite Mah. / Sarıgül Sk. No: 35/1\nAvcılar / İstanbul / Türkiye",
  },
  en: {
    label: "Digital Solution Center",
    address: "Üniversite Mah. / Sarıgül Sk. No: 35/1\nAvcılar / İstanbul / Türkiye",
  },
  nl: {
    label: "Digitaal Oplossingscentrum",
    address: "Üniversite Mah. / Sarıgül Sk. No: 35/1\nAvcılar / İstanbul / Türkiye",
  },
};

const CTA_SHORT = {
  tr: {
    "solutionsHub.cta.description":
      "30 dakikada kapsamınızı, verinizi ve ilgili ürünleri birlikte ele alalım.",
    "companyPage.cta.body":
      "CBAM Calculation Engine'i inceleyin veya kurumunuza uygun iş akışını demo ile görün.",
    "home.cta.title": "CBAM uyumunu tek kontrollü iş akışında görün",
  },
  en: {
    "solutionsHub.cta.description":
      "In 30 minutes, cover your scope, data and the right products together.",
    "companyPage.cta.body":
      "Explore the CBAM Calculation Engine or see the right workflow for your organisation in a demo.",
  },
  nl: {
    "solutionsHub.cta.description":
      "In 30 minuten bespreken we samen uw scope, data en de juiste producten.",
    "companyPage.cta.body":
      "Bekijk de CBAM Calculation Engine of zie in een demo de juiste workflow voor uw organisatie.",
  },
};

/** TR only: ban "teslimat" — replace with natural alternatives (never "çıktı"). */
const TR_TESLIMAT = [
  ["İthalatçıya hazır teslimat formatı", "İthalatçıya hazır kanıt formatı"],
  ['"Teslimat hazırlık"', '"Kanıt hazırlık"'],
  [
    "Evet. Teslimatlar ithalatçı, iç ekip veya doğrulayıcı bilgilendirme için yapılandırılmış kanıt paketleri olarak hazırlanabilir — dağınık belge klasörleri yerine.",
    "Evet. Kanıt paketleri ithalatçı, iç ekip veya doğrulayıcı bilgilendirme için yapılandırılmış biçimde hazırlanabilir — dağınık belge klasörleri yerine.",
  ],
  ['"eyebrow": "Teslimatlar"', '"eyebrow": "Kanıt paketleri"'],
  ['"outputsEyebrow": "Teslimatlar"', '"outputsEyebrow": "Kanıt paketleri"'],
  [
    "Ekiplerin tekrarlayan CBAM raporlama döngülerinde kullandığı yapılandırılmış teslimatlar.",
    "Ekiplerin tekrarlayan CBAM raporlama döngülerinde kullandığı yapılandırılmış kanıt paketleri.",
  ],
  [
    "İthalatçılar, iç onay ve doğrulayıcı brifingi için biçimlendirilmiş teslimatlar.",
    "İthalatçılar, iç onay ve doğrulayıcı brifingi için biçimlendirilmiş kanıt paketleri.",
  ],
  [
    "Hesaplama girdileri, metodoloji notları, varsayılan değer karşılaştırması ve veriyi teslimatlara bağlayan izlenebilirlik.",
    "Hesaplama girdileri, metodoloji notları, varsayılan değer karşılaştırması ve veriyi kanıt paketlerine bağlayan izlenebilirlik.",
  ],
  [
    "Dokümantasyon izlenebilirliği, kanıt dosyaları, raporlama dönemi hazırlığı ve incelemeye hazır iş akışı teslimatları.",
    "Dokümantasyon izlenebilirliği, kanıt dosyaları, raporlama dönemi hazırlığı ve incelemeye hazır iş akışı paketleri.",
  ],
  ['"output": "Teslimat"', '"output": "Kanıt paketi"'],
  ["Excel, Word ve PDF teslimatlar", "Excel, Word ve PDF kanıt paketleri"],
  ['"architectureOutputLabel": "Hazırlanan teslimat"', '"architectureOutputLabel": "Hazırlanan kanıt paketi"'],
  ['"audienceOutputsEyebrow": "Kullanıcılar ve teslimatlar"', '"audienceOutputsEyebrow": "Kullanıcılar ve kanıt paketleri"'],
  ['"deliverable": "Teslimat"', '"deliverable": "Kanıt paketi"'],
  [
    "Aquatrack, Arvenza'nın kanıt modelini suya taşır: yapılandırılmış veri girişi, kanıt dokümantasyonu, iş akışı sahipliği ve belgeye hazır teslimatlar aynı mantıkla çalışır.",
    "Aquatrack, Arvenza'nın kanıt modelini suya taşır: yapılandırılmış veri girişi, kanıt dokümantasyonu, iş akışı sahipliği ve belgeye hazır paketler aynı mantıkla çalışır.",
  ],
  [
    "Mevzuat maddesi, platform davranışı, teslimat",
    "Mevzuat maddesi, platform davranışı, kanıt paketi",
  ],
  [
    "Düzenleme, madde, platform davranışı, teslimat ve ürün eşlemesi",
    "Düzenleme, madde, platform davranışı, kanıt paketi ve ürün eşlemesi",
  ],
];

function setPath(obj, dotted, value) {
  const parts = dotted.split(".");
  let node = obj;
  for (const part of parts.slice(0, -1)) node = node[part] ??= {};
  node[parts.at(-1)] = value;
}

for (const locale of ["tr", "en", "nl"]) {
  const file = `messages/${locale}.json`;
  const raw = fs.readFileSync(file, "utf8");
  let text = raw;
  const data = JSON.parse(text);

  data.footer.offices.digitalCenter = OFFICES[locale];

  for (const [path, value] of Object.entries(CTA_SHORT[locale] || {})) {
    setPath(data, path, value);
  }

  text = JSON.stringify(data, null, 2);
  if (locale === "tr") {
    for (const [from, to] of TR_TESLIMAT) {
      if (!text.includes(from)) console.warn("TR miss:", from.slice(0, 60));
      text = text.replaceAll(from, to);
    }
  }

  // home CTA was 2-line via \n — restore intentional 2-line if we flattened? owner wanted 2-line CTA title earlier.
  // Keep explicit newline for home.cta.title in TR only if present as single line now from CTA_SHORT — user liked 2 lines for that one.
  if (locale === "tr") {
    text = text.replace(
      '"title": "CBAM uyumunu tek kontrollü iş akışında görün"',
      '"title": "CBAM uyumunu tek kontrollü\\niş akışında görün"'
    );
  }

  JSON.parse(text);
  if (/teslimat/i.test(text) && locale === "tr") {
    const hits = [...text.matchAll(/.{0,40}[Tt]eslimat.{0,40}/g)].slice(0, 8);
    console.error("Still has teslimat:", hits.map((m) => m[0]));
    process.exitCode = 1;
  }
  fs.writeFileSync(file, text + (raw.endsWith("\n") ? "\n" : ""));
  console.log(locale, "ok");
}
