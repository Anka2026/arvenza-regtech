/**
 * Premium language pass — visible marketing surfaces (en / tr / nl).
 * Run: node scripts/premium-language-pass.mjs
 */
import { readFileSync, writeFileSync } from "node:fs";

function set(obj, path, value) {
  const keys = path.split(".");
  let cur = obj;
  for (let i = 0; i < keys.length - 1; i++) {
    if (!(keys[i] in cur)) cur[keys[i]] = {};
    cur = cur[keys[i]];
  }
  cur[keys[keys.length - 1]] = value;
}

const PASS = {
  en: {
    "softwareShared.regulations.label": "Regulatory framework",
    "softwareShared.platforms.eyebrow": "Platforms",
    "softwareShared.platforms.title": "A dedicated platform for every regulation",
    "softwareShared.platforms.description":
      "Each Arvenza product is engineered around the operating reality of one regulation or standard — who supplies which data, which evidence is required, which article underpins each rule, and whose approval closes the record.",
    "softwareShared.platforms.label": "Specialist platforms",
    "softwareShared.workspaces.eyebrow": "Complementary modules",
    "softwareShared.workspaces.title": "Workspaces that extend your compliance programme",
    "softwareShared.workspaces.description":
      "Modules that apply the same data discipline as the core platforms — for import portfolio visibility, supplier evidence and ESG reporting.",
    "softwareShared.workspaces.label": "Complementary workspaces",
    "softwareShared.foundations.eyebrow": "Shared foundations",
    "softwareShared.foundations.title": "Audit-ready architecture in every product",
    "softwareShared.foundations.description":
      "Every Arvenza product rests on the same engineering principles: data is never silently corrected, every decision is recorded, and every document is retained with its version history.",

    "solutionsPage.title": "From regulatory obligation to operational workflow",
    "solutionsPage.description":
      "Arvenza RegTech structures supplier data, product evidence, calculation inputs and documentation into connected product modules — one operating model across the portfolio.",
    "solutionsPage.heroChips.item1": "Eight specialist platforms",
    "solutionsPage.heroChips.item2": "Article-level workflow logic",
    "solutionsPage.heroChips.item3": "Excel, Word and PDF deliverables",
    "solutionsPage.stats.ariaLabel": "Portfolio overview",
    "solutionsPage.stats.platforms": "Specialist platforms",
    "solutionsPage.stats.regulations": "Regulatory instruments",
    "solutionsPage.stats.workspaces": "Complementary workspaces",
    "solutionsPage.cta.title": "Discuss your compliance programme with our team",
    "solutionsPage.cta.primary": "Request a demo",
    "solutionsPage.cta.secondary": "Explore CBAM Calculation Engine",
    "solutionsPage.heroVisualAlt":
      "Arvenza product dashboards for CBAM, EUDR and the Digital Product Passport",

    "platformHub.title": "Modular RegTech architecture for EU sustainability compliance",
    "platformHub.description":
      "Arvenza connects CBAM embedded emissions, PPWR packaging compliance, EUDR due diligence, digital product passports, agricultural climate programmes, campus sustainability and water efficiency — with rules traceable to the legal text, supplier evidence and a continuous audit trail.",
    "platformHub.sections.ready.label": "Featured",
    "platformHub.sections.ready.title": "Featured platforms",
    "platformHub.sections.ready.description":
      "CBAM Calculation Engine anchors the portfolio. The EUDR due diligence and Digital Product Passport platforms operate on the same evidence model and audit trail.",

    "companyPage.title": "A RegTech brand for EU sustainability compliance",
    "companyPage.description":
      "Arvenza RegTech is operated by Anka Sustainability B.V. in the Netherlands. We convert supplier evidence, product data and regulatory calculation requirements into structured digital workflows. The portfolio is anchored by CBAM Calculation Engine and extends to EUDR, Digital Product Passport, PPWR and specialist platforms on the same evidence model.",
    "companyPage.heroChips.item1": "Product brand",
    "companyPage.heroChips.item2": "CBAM Calculation Engine",
    "companyPage.heroChips.item3": "Netherlands-based operator",

    "industriesPage.title": "Sector workflows for EU sustainability regulation",
    "industriesPage.description":
      "Arvenza RegTech helps exporters, manufacturers and supply-chain teams structure supplier evidence, product data and calculation workflows for CBAM and broader EU sustainability requirements.",
    "industriesPage.heroChips.item1": "Sector-specific workflows",
    "industriesPage.heroChips.item2": "Regulatory pressure mapping",
    "industriesPage.heroChips.item3": "Capability-aligned sector design",

    "home.hero.description":
      "Arvenza helps exporters collect supplier emission data, calculate embedded emissions and prepare audit-ready CBAM evidence — within a single structured workflow.",
    "home.cta.title": "See how Arvenza structures CBAM compliance into one controlled workflow",
    "home.platformRoadmap.eyebrow": "Arvenza platforms",
    "home.platformRoadmap.title": "Specialist platforms engineered for regulations and standards",
    "home.platformRoadmap.modulesLabel": "Arvenza portfolio",
  },

  tr: {
    "softwareShared.regulations.label": "Düzenleyici çerçeve",
    "softwareShared.platforms.eyebrow": "Platformlar",
    "softwareShared.platforms.title": "Her düzenleme için uzman bir platform",
    "softwareShared.platforms.description":
      "Her Arvenza ürünü, bir düzenlemenin ya da standardın operasyonel gerçekliğine göre tasarlandı: hangi verinin kimden ve hangi kanıtla alınacağı, her kuralın hangi maddeye dayandığı ve hangi kaydın kimin onayıyla kapanacağı açıkça tanımlanır.",
    "softwareShared.platforms.label": "Uzman platformlar",
    "softwareShared.workspaces.eyebrow": "Tamamlayıcı modüller",
    "softwareShared.workspaces.title": "Uyum programınızı genişleten çalışma alanları",
    "softwareShared.workspaces.description":
      "Ana platformlarla aynı veri disiplinini paylaşan modüller — ithalat portföyü görünürlüğü, tedarikçi kanıtı ve ESG raporlaması için.",
    "softwareShared.workspaces.label": "Tamamlayıcı çalışma alanları",
    "softwareShared.foundations.eyebrow": "Ortak altyapı",
    "softwareShared.foundations.title": "Her üründe denetime dayanıklı mimari",
    "softwareShared.foundations.description":
      "Tüm Arvenza ürünleri aynı mühendislik ilkelerine dayanır: veri sessizce düzeltilmez, her karar kayda geçer, her belge sürüm geçmişiyle saklanır.",

    "solutionsPage.title": "Mevzuat yükümlülüğünden operasyonel iş akışına",
    "solutionsPage.description":
      "Arvenza RegTech; tedarikçi verisini, ürün kanıtını, hesaplama girdilerini ve dokümantasyonu bağlı ürün modüllerinde yapılandırır — portföy boyunca tek bir operasyon modeli.",
    "solutionsPage.heroChips.item1": "Sekiz uzman platform",
    "solutionsPage.heroChips.item2": "Madde düzeyinde iş akışı mantığı",
    "solutionsPage.heroChips.item3": "Excel, Word ve PDF çıktılar",
    "solutionsPage.stats.ariaLabel": "Portföy özeti",
    "solutionsPage.stats.platforms": "Uzman platform",
    "solutionsPage.stats.regulations": "Mevzuat enstrümanı",
    "solutionsPage.stats.workspaces": "Tamamlayıcı çalışma alanı",
    "solutionsPage.cta.title": "Uyum programınızı ekibimizle görüşün",
    "solutionsPage.cta.primary": "Demo talep edin",
    "solutionsPage.cta.secondary": "CBAM Calculation Engine’i inceleyin",
    "solutionsPage.heroVisualAlt":
      "CBAM, EUDR ve Dijital Ürün Pasaportu için Arvenza ürün panelleri",

    "platformHub.title": "AB sürdürülebilirlik uyumu için modüler RegTech mimarisi",
    "platformHub.description":
      "Arvenza; CBAM gömülü emisyonlarını, PPWR ambalaj uyumunu, EUDR özen yükümlülüğünü, dijital ürün pasaportlarını, tarımsal iklim programlarını, kampüs sürdürülebilirliğini ve su verimliliğini — mevzuat metnine dayanan kurallar, tedarikçi kanıtı ve kesintisiz denetim iziyle — tek mimaride birleştirir.",
    "platformHub.sections.ready.label": "Öne çıkan",
    "platformHub.sections.ready.title": "Öne çıkan platformlar",
    "platformHub.sections.ready.description":
      "Portföyün merkezinde CBAM Calculation Engine yer alır. EUDR özen yükümlülüğü ve Dijital Ürün Pasaportu platformları aynı kanıt modeli ve denetim izi üzerinde çalışır.",

    "companyPage.title": "AB sürdürülebilirlik uyumu için RegTech ürün markası",
    "companyPage.description":
      "Arvenza RegTech, Hollanda merkezli Anka Sustainability B.V. tarafından işletilir. Tedarikçi kanıtını, ürün verisini ve regülasyon hesaplama gerekliliklerini yapılandırılmış dijital iş akışlarına dönüştürürüz. Portföyün merkezinde CBAM Calculation Engine yer alır; EUDR, Dijital Ürün Pasaportu, PPWR ve uzman platformlar aynı kanıt modeli üzerine kuruludur.",
    "companyPage.heroChips.item1": "Ürün markası",
    "companyPage.heroChips.item2": "CBAM Calculation Engine",
    "companyPage.heroChips.item3": "Hollanda merkezli işletici",

    "industriesPage.title": "AB sürdürülebilirlik mevzuatıyla karşı karşıya olan sektörler için iş akışları",
    "industriesPage.description":
      "Arvenza RegTech; ihracatçıların, üreticilerin ve tedarik zinciri ekiplerinin CBAM ve daha geniş AB sürdürülebilirlik gereklilikleri için tedarikçi kanıtı, ürün verisi ve hesaplama iş akışlarını yapılandırmasına destek olur.",
    "industriesPage.heroChips.item1": "Sektöre özel iş akışları",
    "industriesPage.heroChips.item2": "Regülasyon baskısı haritalaması",
    "industriesPage.heroChips.item3": "Yeteneklere uyarlanmış sektör tasarımı",

    "home.hero.description":
      "Arvenza, ihracatçıların tedarikçi emisyon verilerini toplamasına, gömülü emisyonları hesaplamasına ve denetime hazır CBAM kanıt dosyası hazırlamasına tek yapılandırılmış iş akışı içinde destek olur.",
    "home.cta.title": "Arvenza’nın CBAM uyumunu tek kontrollü iş akışında nasıl yapılandırdığını görün",
    "home.platformRoadmap.eyebrow": "Arvenza platformları",
    "home.platformRoadmap.title": "Mevzuat ve standartlar için tasarlanmış uzman platformlar",
    "home.platformRoadmap.modulesLabel": "Arvenza portföyü",

    "demo.preview.chipsAriaLabel": "Demo öne çıkanları",
    "industriesPage.cases.steel.regulatoryPressure":
      "CBAM kapsamındaki metal ihracatında raporlama baskısı",
    "industriesPage.cases.trade.regulatoryPressure":
      "Ticaret akışları ve CBAM kapsamındaki mallarda beyan hazırlığı",
  },

  nl: {
    "softwareShared.regulations.label": "Regelgevingskader",
    "softwareShared.platforms.eyebrow": "Platforms",
    "softwareShared.platforms.title": "Een dedicated platform voor elke verordening",
    "softwareShared.platforms.description":
      "Elk Arvenza-product is ontworpen rond de operationele realiteit van één verordening of norm: welke data van wie en met welk bewijs wordt verzameld, op welk artikel elke regel rust, en wiens goedkeuring een dossier definitief maakt.",
    "softwareShared.platforms.label": "Specialistische platforms",
    "softwareShared.workspaces.eyebrow": "Aanvullende modules",
    "softwareShared.workspaces.title": "Werkruimtes die uw complianceprogramma verbreden",
    "softwareShared.workspaces.description":
      "Modules met dezelfde datadiscipline als de kernplatforms — voor inzicht in importportefeuilles, leveranciersbewijs en ESG-rapportage.",
    "softwareShared.workspaces.label": "Aanvullende werkruimtes",
    "softwareShared.foundations.eyebrow": "Gedeelde basis",
    "softwareShared.foundations.title": "Auditbestendige architectuur in elk product",
    "softwareShared.foundations.description":
      "Alle Arvenza-producten rusten op dezelfde technische principes: data wordt nooit stilzwijgend gecorrigeerd, elke beslissing wordt vastgelegd en elk document wordt met zijn versiegeschiedenis bewaard.",

    "solutionsPage.title": "Van regelgevingsverplichting naar operationele workflow",
    "solutionsPage.description":
      "Arvenza RegTech structureert leveranciersdata, productbewijs, berekeningsinput en documentatie in verbonden productmodules — één operatiemodel over het hele portfolio.",
    "solutionsPage.heroChips.item1": "Acht specialistische platforms",
    "solutionsPage.heroChips.item2": "Workflowlogica op artikelniveau",
    "solutionsPage.heroChips.item3": "Excel-, Word- en PDF-deliverables",
    "solutionsPage.stats.ariaLabel": "Portfolio-overzicht",
    "solutionsPage.stats.platforms": "Specialistische platforms",
    "solutionsPage.stats.regulations": "Regelgevingsinstrumenten",
    "solutionsPage.stats.workspaces": "Aanvullende werkruimtes",
    "solutionsPage.cta.title": "Bespreek uw complianceprogramma met ons team",
    "solutionsPage.cta.primary": "Demo aanvragen",
    "solutionsPage.cta.secondary": "CBAM Calculation Engine bekijken",
    "solutionsPage.heroVisualAlt":
      "Arvenza-productdashboards voor CBAM, EUDR en het Digitaal Productpaspoort",

    "platformHub.title": "Modulaire RegTech-architectuur voor EU-duurzaamheidscompliance",
    "platformHub.description":
      "Arvenza verbindt CBAM-ingebedde emissies, PPWR-verpakkingscompliance, EUDR-zorgvuldigheid, digitale productpaspoorten, agrarische klimaatprogramma's, campusduurzaamheid en waterefficiëntie — met regels die herleidbaar zijn tot de wettekst, leveranciersbewijs en een ononderbroken audittrail.",
    "platformHub.sections.ready.label": "Uitgelicht",
    "platformHub.sections.ready.title": "Uitgelichte platforms",
    "platformHub.sections.ready.description":
      "CBAM Calculation Engine verankert het portfolio. De platforms voor EUDR-zorgvuldigheid en het Digitaal Productpaspoort draaien op hetzelfde bewijsmodel en dezelfde audittrail.",

    "companyPage.title": "Een RegTech-merk voor EU-duurzaamheidscompliance",
    "companyPage.description":
      "Arvenza RegTech wordt beheerd door Anka Sustainability B.V. in Nederland. Wij zetten leveranciersbewijs, productdata en regelgevingsgerichte berekeningsvereisten om in gestructureerde digitale workflows. Het portfolio is verankerd in CBAM Calculation Engine en omvat EUDR, het Digitaal Productpaspoort, PPWR en specialistische platforms op hetzelfde bewijsmodel.",
    "companyPage.heroChips.item1": "Productmerk",
    "companyPage.heroChips.item2": "CBAM Calculation Engine",
    "companyPage.heroChips.item3": "Nederlandse operator",

    "industriesPage.title": "Sectorworkflows voor EU-duurzaamheidsregelgeving",
    "industriesPage.description":
      "Arvenza RegTech helpt exporteurs, producenten en supply-chainteams bij het structureren van leveranciersbewijs, productdata en berekeningsworkflows voor CBAM en bredere EU-duurzaamheidsvereisten.",
    "industriesPage.heroChips.item1": "Sectorspecifieke workflows",
    "industriesPage.heroChips.item2": "Regeldrukmapping",
    "industriesPage.heroChips.item3": "Capability-afgestemde sectoropzet",

    "home.hero.description":
      "Arvenza helpt exporteurs leveranciersemissiedata te verzamelen, embedded emissions te berekenen en auditklare CBAM-bewijsstukken voor te bereiden — in één gestructureerde workflow.",
    "home.cta.title": "Zie hoe Arvenza CBAM-compliance structureert in één gecontroleerde workflow",
    "home.platformRoadmap.eyebrow": "Arvenza-platforms",
    "home.platformRoadmap.title": "Specialistische platforms, ontworpen voor regelgeving en normen",
    "home.platformRoadmap.modulesLabel": "Arvenza-portfolio",

    "industriesPage.cases.steel.regulatoryPressure":
      "CBAM-rapportagedruk op metaalexportun binnen toepassingsgebied",
    "industriesPage.cases.trade.regulatoryPressure":
      "CBAM-aangiftegereedheid over handelsstromen en goederen binnen toepassingsgebied",
  },
};

// Exact string replacements for residual awkward phrasing in body copy
const REPLACE = {
  en: [
    [
      "The Supplier Evidence Workflow unifies supplier communication, evidence quality marking and follow-up logic across Arvenza use cases",
      "The Supplier Evidence Workflow unifies supplier communication, evidence quality marking and follow-up logic across Arvenza platforms",
    ],
  ],
  tr: [
    [
      "Tedarikçi Kanıt İş Akışı; tedarikçi iletişimi, kanıt kalite işaretleme ve takip mantığını Arvenza kullanım senaryolarında birleştirir",
      "Tedarikçi Kanıt İş Akışı; tedarikçi iletişimi, kanıt kalitesi işaretleme ve takip mantığını Arvenza platformlarında birleştirir",
    ],
    [
      "Regülasyon baskısından operasyonel iş akışına kullanım senaryosu akışı",
      "Regülasyon baskısından operasyonel iş akışına senaryo diyagramı",
    ],
    [
      "CBAM, kapsanan mallar için gömülü emisyonların tedarikçi verisi, hesaplama metodolojisi ve denetlenebilir kanıtlarla raporlanmasını gerektirir.",
      "CBAM, kapsam dahilindeki mallar için gömülü emisyonların tedarikçi verisi, hesaplama metodolojisi ve denetlenebilir kanıtlarla raporlanmasını gerektirir.",
    ],
  ],
  nl: [
    [
      "Arvenza RegTech organiseert praktische compliance use cases rond leveranciersdata, productbewijs, berekeningsinput en documentatieworkflows — aparte productmodules, gedeelde operatielogica",
      "Arvenza RegTech structureert leveranciersdata, productbewijs, berekeningsinput en documentatie in verbonden productmodules — één operatiemodel over het hele portfolio.",
    ],
    [
      "De Leveranciersbewijsworkflow verenigt leverancierscommunicatie, bewijskwaliteitsmarkering en opvolglogica in Arvenza-use cases",
      "De Leveranciersbewijsworkflow verenigt leverancierscommunicatie, bewijskwaliteitsmarkering en opvolglogica over Arvenza-platforms",
    ],
    [
      "CBAM-rapportagedruk op gedekte metaalexport",
      "CBAM-rapportagedruk op metaalexportun binnen toepassingsgebied",
    ],
    [
      "CBAM-aangiftegereedheid over handelsstromen en gedekte goederen",
      "CBAM-aangiftegereedheid over handelsstromen en goederen binnen toepassingsgebied",
    ],
    [
      "CBAM vereist rapportage van ingebedde emissies voor gedekte goederen, ondersteund door leveranciersgegevens, berekeningsmethodologie en auditeerbare bewijsvoering.",
      "CBAM vereist rapportage van ingebedde emissies voor goederen binnen toepassingsgebied, ondersteund door leveranciersgegevens, berekeningsmethodologie en auditeerbare bewijsvoering.",
    ],
    [
      "Fabrikanten die CBAM-gedekte goederen naar de EU exporteren",
      "Fabrikanten die CBAM-goederen binnen toepassingsgebied naar de EU exporteren",
    ],
  ],
};

for (const locale of ["en", "tr", "nl"]) {
  const path = `messages/${locale}.json`;
  const data = JSON.parse(readFileSync(path, "utf8"));
  for (const [k, v] of Object.entries(PASS[locale])) set(data, k, v);

  let raw = JSON.stringify(data, null, 2) + "\n";
  for (const [from, to] of REPLACE[locale] ?? []) {
    if (!raw.includes(JSON.stringify(from).slice(1, -1)) && !raw.includes(from)) {
      // try plain
    }
    raw = raw.split(from).join(to);
  }
  // Re-parse to keep valid JSON after string replace inside JSON
  const final = JSON.parse(raw);
  writeFileSync(path, JSON.stringify(final, null, 2) + "\n", "utf8");
  console.log(`✓ ${locale}: premium pass applied (${Object.keys(PASS[locale]).length} keys)`);
}
