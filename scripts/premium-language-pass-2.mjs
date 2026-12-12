/**
 * Premium language pass 2 — product modules, shared labels, company/demo/metadata.
 * Run: node scripts/premium-language-pass-2.mjs
 */
import { readFileSync, writeFileSync } from "node:fs";

function walk(obj, fn, path = "") {
  if (!obj || typeof obj !== "object") return;
  for (const key of Object.keys(obj)) {
    const p = path ? `${path}.${key}` : key;
    if (typeof obj[key] === "string") fn(obj, key, p);
    else walk(obj[key], fn, p);
  }
}

const SHARED = {
  en: {
    capabilitiesEyebrow: "Capabilities",
    workflowEyebrow: "Workflow",
    useCasesEyebrow: "Who it is for",
    whyEyebrow: "Why this platform",
    audienceEyebrow: "Who it is for",
    outputsEyebrow: "Outputs",
    architectureEyebrow: "Architecture",
    exploreProduct: "Explore product",
    viewWorkflow: "View workflow",
    requestDemo: "Request a demo",
    backToPlatform: "Back to platform",
    explorePlatform: "Explore platform",
    previewTitle: "Product preview",
    previewDescription: "Product preview — current capability scope.",
  },
  tr: {
    capabilitiesEyebrow: "Yetenekler",
    workflowEyebrow: "İş akışı",
    useCasesEyebrow: "Kimler için",
    whyEyebrow: "Bu platform neden gerekli",
    audienceEyebrow: "Kimler için",
    outputsEyebrow: "Çıktılar",
    architectureEyebrow: "Mimari",
    exploreProduct: "Ürünü inceleyin",
    viewWorkflow: "İş akışını inceleyin",
    requestDemo: "Demo talep edin",
    backToPlatform: "Platforma dön",
    explorePlatform: "Platformu keşfedin",
    previewTitle: "Ürün önizlemesi",
    previewDescription: "Ürün önizlemesi — mevcut yetenek kapsamı.",
  },
  nl: {
    capabilitiesEyebrow: "Functionaliteiten",
    workflowEyebrow: "Workflow",
    useCasesEyebrow: "Voor wie",
    whyEyebrow: "Waarom dit platform",
    audienceEyebrow: "Voor wie",
    outputsEyebrow: "Outputs",
    architectureEyebrow: "Architectuur",
    exploreProduct: "Product bekijken",
    viewWorkflow: "Workflow bekijken",
    requestDemo: "Demo aanvragen",
    backToPlatform: "Terug naar platform",
    explorePlatform: "Platform verkennen",
    previewTitle: "Productvoorbeeld",
    previewDescription: "Productvoorbeeld — huidige functionele scope.",
  },
};

const WHY_TITLE = {
  en: "Why this platform",
  tr: "Bu platform neden gerekli",
  nl: "Waarom dit platform",
};

const CAPS_TITLE = {
  en: "Capabilities",
  tr: "Yetenekler",
  nl: "Functionaliteiten",
};

const MODULE_COPY = {
  en: {
    cbamComplianceConsole: {
      category: "Operational control",
      name: "Operational control for CBAM evidence and reporting readiness",
      description:
        "An operational control layer for CBAM teams to coordinate supplier follow-up, evidence completeness, task ownership and period readiness.",
      whyDescription:
        "Once calculation work begins, CBAM teams need a structured view of evidence quality, open follow-ups and reporting-cycle readiness — without falling back to ad-hoc tracking.",
    },
    supplierEvidence: {
      category: "Supplier evidence",
      name: "Shared supplier communication and evidence intake",
      description:
        "A supplier-evidence operating layer for data requests, document collection, quality checks and structured follow-up.",
      whyDescription:
        "Compliance teams need repeatable supplier communication, data requests, evidence upload and follow-up across CBAM, packaging and product-data programmes.",
    },
    esgReporting: {
      category: "Reporting workspace",
      name: "ESG evidence coordination and reporting readiness",
      description:
        "A reporting workspace for ESG evidence, source documentation, disclosure preparation and internal review.",
      whyDescription:
        "ESG disclosure cycles require structured evidence libraries, source documentation and internal review workflows — not fragmented folder management.",
    },
    ppwr: {
      whyDescription:
        "Arvenza PPWR builds the compliance evidence required by Regulation (EU) 2025/40 around the packaging configuration: one Technical File can cover many products that share the same packaging. For each component, recycled content, heavy metals, REACH/SVHC and PFAS testing are collected from the supplier with supporting proof. The platform classifies readiness as Ready, Partial or Incomplete, and prepares the Technical File, EU Declaration of Conformity, labelling and shipment declaration as bilingual Word and PDF outputs with revision control.",
    },
    eudr: {
      whyDescription:
        "Arvenza EUDR builds the traceability required by Regulation (EU) 2023/1115 on the plant’s real material flow: goods receipt, stock, production, lot and shipment are linked through mass balance. Production sites are recorded as point, polygon or multi-polygon geometries; JRC GFC2020 and Whisp screening indicators, the (EU) 2025/1093 country benchmarking and six risk criteria support the assessment team. Final decisions remain with your team; Annex II/III DDS drafts, GeoJSON and the evidence archive are prepared for TRACES transfer.",
    },
    dpp: {
      whyDescription:
        "Arvenza DPP operates in two domains. The battery domain manages carbon footprint (Article 7), recycled content (Article 8), QR access (Article 13) and the Annex XIII dataset under Regulation (EU) 2023/1542, separating EV and LMT batteries from industrial batteries above 2 kWh through scope control. The DPP domain provides ESPR (EU) 2024/1781 templates for textiles, metals, electronics, construction, cement, furniture, tyres, paints and packaging. Each field is assigned an access class; passports are published with four-eyes approval and every version is retained as a snapshot.",
    },
    cbamAtlas: {
      whyDescription:
        "Arvenza CBAM Atlas calculates embedded emissions from the importer’s shipment data using EU default and benchmark values. Each value is resolved by country, CN code, production route and year; the period band is selected automatically and Method A and Method B are applied separately. A single shipment is calculated instantly; multi-thousand-row CSV files are previewed, validated and stored in your organisation’s calculation history. When supplier-specific data becomes available, the same portfolio moves into detailed calculation in Arvenza CBAM Calculation Engine.",
    },
    agriClimate: {
      whyDescription:
        "Arvenza Agri-Climate Platform manages agri-food climate programmes from field to portfolio in one record. Farmer and supplier data are collected; traceability is established through parcel boundaries and land-management units (LMU). The land-sector inventory engine calculates emissions and removals separately; the financing-readiness engine surfaces programme gaps; credit allocation runs with double-counting controls.",
    },
    lumen: {
      whyDescription:
        "Arvenza Lumen consolidates university sustainability and quality work in one platform. Monthly campus and dormitory carbon footprints follow ISO 14064-1; water footprints follow ISO 14046; wastewater measurements are compared with regulatory limit values. Activities are collected as THE Impact Rankings evidence by SDG and target; strategic-plan indicators are tracked by period; and the Institutional Internal Evaluation Report (KİDR) is prepared from unit contributions with confidentiality preserved.",
    },
    waterEfficiency: {
      whyDescription:
        "Aquatrack manages water-efficiency compliance for industrial facilities in Türkiye from a single centre. Obligations are previewed by NACE code when a facility is added; monthly consumption, specific consumption (m³/tonne), source mix and anomalies are tracked through a main and sub-meter hierarchy. The 5-Step System is followed with evidence; readiness scores for Blue, Green and Turquoise certificate levels are calculated per facility. Consulting firms oversee the full client portfolio and upcoming deadlines in one agency portal.",
    },
  },
  tr: {
    cbamComplianceConsole: {
      category: "Operasyonel kontrol",
      name: "CBAM kanıt ve raporlama hazırlığı için operasyonel kontrol",
      description:
        "CBAM ekiplerinin tedarikçi takibini, kanıt tamlığını, görev sahipliğini ve raporlama dönemlerine göre hazırlık durumunu koordine etmesi için operasyonel kontrol katmanı.",
      whyDescription:
        "Hesaplama süreci başladığında CBAM ekiplerinin kanıt kalitesi, açık takipler ve raporlama döngüsü hazırlığı için yapılandırılmış bir görünüme ihtiyacı vardır — dağınık manuel takibe geri dönmeden.",
    },
    supplierEvidence: {
      category: "Tedarikçi kanıtı",
      name: "Paylaşımlı tedarikçi iletişimi ve kanıt alımı",
      description:
        "Veri talepleri, belge toplama, kanıt kalitesi kontrolleri ve yapılandırılmış takip için tedarikçi kanıtı katmanı.",
      whyDescription:
        "Uyum ekipleri; CBAM, ambalaj ve ürün verisi programları genelinde tekrarlanabilir tedarikçi iletişimi, veri talebi, kanıt yükleme ve takip iş akışlarına ihtiyaç duyar.",
    },
    esgReporting: {
      category: "Raporlama çalışma alanı",
      name: "ESG kanıt koordinasyonu ve raporlama hazırlığı",
      description:
        "ESG kanıtları, kaynak dokümantasyonu, beyan hazırlığı ve iç gözden geçirme için raporlama çalışma alanı.",
      whyDescription:
        "ESG beyan döngüleri; yapılandırılmış kanıt kütüphaneleri, kaynak dokümantasyonu ve iç inceleme iş akışları gerektirir — dağınık klasör yönetimine değil.",
    },
    ppwr: {
      whyDescription:
        "Arvenza PPWR, Tüzük (AB) 2025/40’ın gerektirdiği uyum kanıtını ambalaj konfigürasyonu etrafında kurar: bir Teknik Dosya, aynı ambalajı kullanan birçok ürünü kapsayabilir. Her bileşen için geri dönüştürülmüş içerik oranı, ağır metaller, REACH/SVHC ve PFAS testi tedarikçiden kanıtıyla alınır. Platform hazırlığı Hazır, Kısmi veya Eksik olarak sınıflandırır; Teknik Dosya, AB Uygunluk Beyanı, etiket ve sevkiyat beyanını Word ve PDF olarak, iki dilde ve revizyon numarasıyla hazırlar.",
    },
    eudr: {
      whyDescription:
        "Arvenza EUDR, Tüzük (AB) 2023/1115’in gerektirdiği izlenebilirliği fabrikanın gerçek malzeme akışı üzerine kurar: mal kabul, stok, üretim, lot ve sevkiyat kütle dengesiyle birbirine bağlanır. Üretim yerleri nokta, poligon veya çoklu poligon olarak kaydedilir; JRC GFC2020 ve Whisp tarama göstergeleri, (AB) 2025/1093 ülke kıyaslaması ve altı risk kriteri değerlendirme ekibinize karar desteği sağlar. Nihai karar her zaman ekibinizde kalır; Ek II/III DDS taslakları, GeoJSON ve kanıt arşivi TRACES’e aktarım için hazırlanır.",
    },
    dpp: {
      whyDescription:
        "Arvenza DPP iki alanda çalışır. Batarya alanı, Tüzük (AB) 2023/1542 kapsamında karbon ayak izi (Madde 7), geri dönüştürülmüş içerik (Madde 8), QR erişimi (Madde 13) ve Ek XIII veri setini yönetir; EV ve LMT bataryalarını 2 kWh üzeri endüstriyel bataryalardan kapsam kontrolüyle ayırır. DPP alanı ise ESPR (AB) 2024/1781 için tekstil, metal, elektronik, inşaat, çimento, mobilya, lastik, boya ve ambalaj şablonları sunar. Her alan bir erişim sınıfına atanır; pasaportlar dört göz onayıyla yayımlanır ve her sürüm anlık görüntüyle saklanır.",
    },
    cbamAtlas: {
      whyDescription:
        "Arvenza CBAM Atlas, ithalatçının elindeki sevkiyat verisinden gömülü emisyonu AB varsayılan değerleri ve kıyas değerleriyle hesaplar. Her değer ülke, CN kodu, üretim rotası ve yıl anahtarıyla çözümlenir; dönem bandı otomatik seçilir, Yöntem A ve Yöntem B ayrı ayrı uygulanır. Tek bir sevkiyat anında hesaplanır; binlerce satırlık CSV dosyası önce önizlenir, doğrulanır ve kuruluşunuzun hesaplama geçmişine kaydedilir. Tedarikçiden gerçek veri geldiğinde aynı portföy Arvenza CBAM Calculation Engine ile ayrıntılı hesaba taşınır.",
    },
    agriClimate: {
      whyDescription:
        "Arvenza Agri-Climate Platform, tarım-gıda şirketlerinin ve değer zincirlerinin iklim programlarını sahadan portföye kadar tek kayıtta yönetir. Çiftçi ve tedarikçi verisi toplanır; parsel sınırları ve arazi yönetim birimleri (LMU) üzerinden izlenebilirlik kurulur. Arazi sektörü envanter motoru emisyonları ve uzaklaştırmaları ayrı hesaplar; finansman hazırlığı motoru program eksiklerini gösterir; kredi tahsisi çifte sayım kontrolüyle yapılır.",
    },
    lumen: {
      whyDescription:
        "Arvenza Lumen, üniversitelerin sürdürülebilirlik ve kalite çalışmalarını tek platformda toplar. Kampüs ve yurtların aylık karbon ayak izi ISO 14064-1’e, su ayak izi ISO 14046’ya göre hesaplanır; atık su ölçümleri düzenleyici sınır değerleriyle karşılaştırılır. Faaliyetler SDG ve alt hedef bazında THE Impact Rankings kanıtı olarak toplanır; stratejik plan göstergeleri dönem dönem izlenir; Kurum İç Değerlendirme Raporu (KİDR) birim katkılarıyla, gizlilik korunarak hazırlanır.",
    },
    waterEfficiency: {
      whyDescription:
        "Aquatrack, Türkiye’deki sanayi tesislerinin su verimliliği uyumunu tek merkezden yönetir. Tesis eklenirken NACE koduna göre yükümlülükler önizlenir; ana ve alt sayaç hiyerarşisiyle aylık tüketim, spesifik tüketim (m³/ton), kaynak dağılımı ve anomaliler izlenir. 5 Adım Sistemi kanıtla takip edilir; Mavi, Yeşil ve Turkuaz belge seviyelerine hazırlık skoru tesis bazında hesaplanır. Danışmanlık firmaları ajans portalıyla tüm müşteri portföyünü ve yaklaşan son tarihleri tek ekranda görür.",
    },
  },
  nl: {
    cbamComplianceConsole: {
      category: "Operationele controle",
      name: "Operationele controle voor CBAM-bewijs en aangiftegereedheid",
      description:
        "Een operationele controlielaag waarmee CBAM-teams leveranciersopvolging, bewijsvollledigheid, taakeigendom en periodegereedheid coördineren.",
      whyDescription:
        "Zodra berekeningswerk begint, hebben CBAM-teams een gestructureerd zicht nodig op bewijskwaliteit, open opvolgingen en cyclusgereedheid — zonder terug te vallen op ad-hoc tracking.",
    },
    supplierEvidence: {
      category: "Leveranciersbewijs",
      name: "Gedeelde leverancierscommunicatie en bewijsintake",
      description:
        "Een leveranciersbewijs-operatielaag voor dataverzoeken, documentverzameling, kwaliteitscontroles en gestructureerde opvolging.",
      whyDescription:
        "Compliance-teams hebben herhaalbare leverancierscommunicatie, dataverzoeken, bewijsuploads en opvolging nodig over CBAM-, verpakkings- en productdataprogramma’s.",
    },
    esgReporting: {
      category: "Rapportagewerkruimte",
      name: "ESG-bewijscoördinatie en rapportagegereedheid",
      description:
        "Een rapportagewerkruimte voor ESG-bewijs, brondocumentatie, disclosurevoorbereiding en interne review.",
      whyDescription:
        "ESG-disclosurecycli vragen om gestructureerde bewijsbibliotheken, brondocumentatie en interne reviewworkflows — niet om versnipperd mappenbeheer.",
    },
    ppwr: {
      whyDescription:
        "Arvenza PPWR bouwt het compliancebewijs dat Verordening (EU) 2025/40 vereist rond de verpakkingsconfiguratie: één Technisch Dossier kan meerdere producten met dezelfde verpakking dekken. Per component worden recycled content, zware metalen, REACH/SVHC en PFAS-testen met bewijs bij de leverancier opgevraagd. Het platform classificeert gereedheid als Gereed, Gedeeltelijk of Onvolledig en bereidt het Technisch Dossier, de EU-conformiteitsverklaring, labeling en verzendverklaring voor als tweetalige Word- en PDF-outputs met revisiebeheer.",
    },
    eudr: {
      whyDescription:
        "Arvenza EUDR bouwt de traceerbaarheid die Verordening (EU) 2023/1115 vereist op de echte goederenstroom van de fabriek: ontvangst, voorraad, productie, lot en verzending zijn via massabalans gekoppeld. Productielocaties worden als punt, polygoon of multipolygoon vastgelegd; JRC GFC2020- en Whisp-screeningsindicatoren, de landbenchmark van (EU) 2025/1093 en zes risicocriteria ondersteunen het assessmentteam. De eindbeslissing blijft bij uw team; Annex II/III DDS-concepten, GeoJSON en het bewijsarchief worden voorbereid voor overdracht naar TRACES.",
    },
    dpp: {
      whyDescription:
        "Arvenza DPP werkt in twee domeinen. Het batterijdomein beheert koolstofvoetafdruk (artikel 7), recycled content (artikel 8), QR-toegang (artikel 13) en de Annex XIII-dataset onder Verordening (EU) 2023/1542, en scheidt EV- en LMT-batterijen van industriële batterijen boven 2 kWh via scopecontrole. Het DPP-domein biedt ESPR (EU) 2024/1781-templates voor textiel, metalen, elektronica, bouw, cement, meubels, banden, verf en verpakking. Elk veld krijgt een toegangsklasse; paspoorten worden met vierogenprincipe gepubliceerd en elke versie wordt als snapshot bewaard.",
    },
    cbamAtlas: {
      whyDescription:
        "Arvenza CBAM Atlas berekent embedded emissions uit de verzendgegevens van de importeur met EU-default- en benchmarkwaarden. Elke waarde wordt opgelost op land, GN-code, productieroute en jaar; de periodeband wordt automatisch gekozen en Methode A en Methode B worden afzonderlijk toegepast. Eén zending wordt direct berekend; CSV-bestanden met duizenden rijen worden eerst voorvertoond, gevalideerd en in de berekeningshistorie van uw organisatie opgeslagen. Zodra leveranciersspecifieke data beschikbaar is, verhuist hetzelfde portfolio naar gedetailleerde berekening in Arvenza CBAM Calculation Engine.",
    },
    agriClimate: {
      whyDescription:
        "Arvenza Agri-Climate Platform beheert klimaatprogramma’s van agri-foodbedrijven en waardeketens van perceel tot portfolio in één dossier. Boerderij- en leveranciersdata worden verzameld; traceerbaarheid loopt via perceelgrenzen en landbeheereenheden (LMU). De landsectorinventarisatie-engine berekent emissies en verwijderingen apart; de financieringsgereedheid-engine toont programmagaten; krediettoewijzing gebeurt met controles op dubbeltelling.",
    },
    lumen: {
      whyDescription:
        "Arvenza Lumen bundelt duurzaamheids- en kwaliteitswerk van universiteiten in één platform. Maandelijkse koolstofvoetafdruk van campus en studentenhuisvesting volgt ISO 14064-1; watervoetafdruk volgt ISO 14046; afvalwatermetingen worden getoetst aan wettelijke grenswaarden. Activiteiten worden als THE Impact Rankings-bewijs per SDG en target verzameld; strategische planindicatoren worden per periode gevolgd; het Institutionele Interne Evaluatierapport (KİDR) wordt met behoud van vertrouwelijkheid uit eenheidsbijdragen opgebouwd.",
    },
    waterEfficiency: {
      whyDescription:
        "Aquatrack beheert waterefficiëntie-compliance voor industriële faciliteiten in Türkiye vanuit één centrum. Bij het toevoegen van een faciliteit worden verplichtingen per NACE-code voorvertoond; maandelijks verbruik, specifiek verbruik (m³/ton), bronmix en anomalieën worden via een hoofd- en submeterhiërarchie gevolgd. Het 5-stappensysteem loopt met bewijs; gereedheidsscores voor Blauw, Groen en Turkoois certificeringsniveaus worden per faciliteit berekend. Adviesbureaus zien via het agency-portaal het volledige klantportfolio en naderende deadlines op één scherm.",
    },
  },
};

const PAGE_COPY = {
  en: {
    "demo.hero.title": "See CBAM Calculation Engine in the context of your workflow",
    "demo.hero.description":
      "Our team walks you through the full path — from supplier data intake to declaration-ready evidence — shaped around your organisation, operating model and regulatory priorities.",
    "demo.hero.ctaPrimary": "Request a demo",
    "demo.formSection.title": "Request a product walkthrough",
    "metadata.demo.description":
      "Request a walkthrough of Arvenza RegTech to explore CBAM Calculation Engine, EUDR, Digital Product Passport, PPWR and the wider platform portfolio.",
    "metadata.contact.description":
      "Request a walkthrough of Arvenza RegTech to explore CBAM Calculation Engine, EUDR, Digital Product Passport, PPWR and the wider platform portfolio.",
    "platformHub.architecture.title": "One operating model across regulatory workflows",
    "industriesPage.sectors.title": "Six sectors, one evidence operating model",
    "companyPage.sections.roadmapLogic.title": "A portfolio built on one operating model",
    "companyPage.whyArvenzaNow.strip.item2": "Supplier evidence as the shared operating model",
    "companyPage.productContext.layers.supplierEvidence.label": "Operating model",
    "cbamPlatform.hero.trustBulletsAriaLabel": "Capabilities",
    "cbamPlatform.supplier.description":
      "Replace inbox and ad-hoc tracking with role-based supplier access, data-request flows, evidence upload steps and completeness visibility.",
  },
  tr: {
    "demo.hero.title": "CBAM Calculation Engine’i kendi iş akışınız bağlamında görün",
    "demo.hero.description":
      "Ekibimiz, tedarikçi verisinden beyana hazır kanıta uzanan dijital yolu kurumunuza, çalışma modelinize ve regülasyon önceliklerinize göre şekillendirilmiş bir demo üzerinden sunar.",
    "demo.hero.ctaPrimary": "Demo talep edin",
    "demo.formSection.title": "Ürün tanıtımı talep edin",
    "metadata.demo.description":
      "CBAM Calculation Engine, EUDR, Dijital Ürün Pasaportu, PPWR ve daha geniş Arvenza platform portföyünü incelemek için demo görüşmesi talep edin.",
    "metadata.contact.description":
      "CBAM Calculation Engine, EUDR, Dijital Ürün Pasaportu, PPWR ve daha geniş Arvenza platform portföyünü incelemek için demo görüşmesi talep edin.",
    "platformHub.architecture.title": "Birden fazla regülasyon iş akışında tek operasyon modeli",
    "industriesPage.sectors.title": "Altı sektör, tek kanıt operasyon modeli",
    "companyPage.sections.roadmapLogic.title": "Tek operasyon modeli üzerine kurulu portföy",
    "companyPage.whyArvenzaNow.strip.item2": "Ortak operasyon modeli olarak tedarikçi kanıtı",
    "companyPage.productContext.layers.supplierEvidence.label": "Operasyon modeli",
    "cbamPlatform.hero.trustBulletsAriaLabel": "Yetenekler",
    "cbamPlatform.supplier.description":
      "Gelen kutusu ve dağınık manuel takibi; rol bazlı tedarikçi erişimi, veri talebi akışları, kanıt yükleme adımları ve tamlık görünürlüğüyle değiştirin.",
    "home.hero.signals.workflow.description": "Dağınık manuel takip olmadan tekrarlayan çeyreklik hazırlık",
  },
  nl: {
    "demo.hero.title": "Bekijk CBAM Calculation Engine in de context van uw workflow",
    "demo.hero.description":
      "Ons team neemt u mee langs het volledige traject — van leveranciersdata tot declaratieklare bewijslast — afgestemd op uw organisatie, werkwijze en regulatory prioriteiten.",
    "demo.hero.ctaPrimary": "Demo aanvragen",
    "demo.formSection.title": "Vraag een productwalkthrough aan",
    "metadata.demo.description":
      "Vraag een walkthrough van Arvenza RegTech aan om CBAM Calculation Engine, EUDR, Digitaal Productpaspoort, PPWR en het bredere platformportfolio te verkennen.",
    "metadata.contact.description":
      "Vraag een walkthrough van Arvenza RegTech aan om CBAM Calculation Engine, EUDR, Digitaal Productpaspoort, PPWR en het bredere platformportfolio te verkennen.",
    "platformHub.architecture.title": "Eén operatiemodel over regelgevingsworkflows",
    "industriesPage.sectors.title": "Zes sectoren, één bewijsoperatiemodel",
    "companyPage.sections.roadmapLogic.title": "Een portfolio gebouwd op één operatiemodel",
    "companyPage.whyArvenzaNow.strip.item2": "Leveranciersbewijs als gedeeld operatiemodel",
    "companyPage.productContext.layers.supplierEvidence.label": "Operatiemodel",
    "cbamPlatform.hero.trustBulletsAriaLabel": "Functionaliteiten",
    "cbamPlatform.supplier.description":
      "Vervang inbox en ad-hoc tracking door rolgebaseerde leverancierstoegang, dataverzoekstromen, bewijsuploadstappen en zicht op volledigheid.",
  },
};

const COMPANY_REPLACEMENTS = {
  tr: [
    [
      "Arvenza RegTech, AB sürdürülebilirlik regülasyonlarının gerektirdiği veri, kanıt ve hesaplama süreçlerini operasyonel yazılım iş akışlarına dönüştürmek için tasarlanmış bir RegTech ürün markasıdır.",
      "Arvenza RegTech, AB sürdürülebilirlik regülasyonlarının gerektirdiği veri, kanıt ve hesaplama süreçlerini operasyonel platform iş akışlarına dönüştürmek için tasarlanmış bir RegTech ürün markasıdır.",
    ],
    [
      "Bu yapı; yazılım geliştirmeyi CBAM, LCA, EPD, ürün kanıtı ve regülasyon danışmanlığı deneyimiyle birleştirir.",
      "Bu yapı; platform geliştirmeyi CBAM, LCA, EPD, ürün kanıtı ve regülasyon danışmanlığı deneyimiyle birleştirir.",
    ],
    [
      "Bu uygulayıcı yaklaşım, platformun genel yazılım varsayımlarından değil, gerçek uygulama ihtiyaçlarından beslenmesini sağlar.",
      "Bu uygulayıcı yaklaşım, platformun genel teknoloji varsayımlarından değil, gerçek uygulama ihtiyaçlarından beslenmesini sağlar.",
    ],
    [
      "operasyonel yazılım iş akışlarına",
      "operasyonel platform iş akışlarına",
    ],
  ],
  en: [
    [
      "wider Arvenza software portfolio",
      "wider Arvenza platform portfolio",
    ],
    [
      "without falling back to spreadsheet tracking",
      "without falling back to ad-hoc tracking",
    ],
    [
      "Replace inbox and spreadsheet tracking",
      "Replace inbox and ad-hoc tracking",
    ],
  ],
  nl: [
    [
      "zonder terug te vallen op spreadsheettracking",
      "zonder terug te vallen op ad-hoc tracking",
    ],
  ],
};

function setPath(obj, path, value) {
  const keys = path.split(".");
  let cur = obj;
  for (let i = 0; i < keys.length - 1; i++) {
    if (!(keys[i] in cur) || typeof cur[keys[i]] !== "object") cur[keys[i]] = {};
    cur = cur[keys[i]];
  }
  cur[keys[keys.length - 1]] = value;
}

for (const locale of ["en", "tr", "nl"]) {
  const path = `messages/${locale}.json`;
  const data = JSON.parse(readFileSync(path, "utf8"));
  const shared = SHARED[locale];
  const mods = data.platformModules;

  Object.assign(mods.shared, {
    capabilitiesEyebrow: shared.capabilitiesEyebrow,
    workflowEyebrow: shared.workflowEyebrow,
    useCasesEyebrow: shared.useCasesEyebrow,
    whyEyebrow: shared.whyEyebrow,
    audienceEyebrow: shared.audienceEyebrow,
    outputsEyebrow: shared.outputsEyebrow,
    architectureEyebrow: shared.architectureEyebrow,
    exploreProduct: shared.exploreProduct,
    viewWorkflow: shared.viewWorkflow,
    requestDemo: shared.requestDemo,
    backToPlatform: shared.backToPlatform,
    explorePlatform: shared.explorePlatform,
  });
  if (mods.shared.previewPlaceholder) {
    mods.shared.previewPlaceholder.title = shared.previewTitle;
    mods.shared.previewPlaceholder.description = shared.previewDescription;
  }

  const moduleCopy = MODULE_COPY[locale];
  for (const [key, patch] of Object.entries(moduleCopy)) {
    const mod = mods[key];
    if (!mod) continue;
    if (patch.category) mod.category = patch.category;
    if (patch.name) mod.name = patch.name;
    if (patch.description) mod.description = patch.description;
    if (patch.whyDescription && mod.why) mod.why.description = patch.whyDescription;
    if (mod.why && ["ppwr", "agriClimate", "eudr", "dpp", "waterEfficiency", "cbamAtlas", "lumen"].includes(key)) {
      mod.why.title = WHY_TITLE[locale];
    }
    if (mod.capabilities?.title) mod.capabilities.title = CAPS_TITLE[locale];
    if (mod.positioning?.description && patch.whyDescription && key === "cbamComplianceConsole") {
      mod.positioning.description = patch.whyDescription;
    }
  }

  // Unify any remaining capability titles / generic why titles
  walk(mods, (obj, key) => {
    if (key === "title" && obj[key] === "Core capabilities") obj[key] = CAPS_TITLE.en;
    if (key === "title" && obj[key] === "Temel yetenekler") obj[key] = CAPS_TITLE.tr;
    if (key === "title" && (obj[key] === "Kernfunctionaliteiten" || obj[key] === "Kernmogelijkheden")) {
      obj[key] = CAPS_TITLE.nl;
    }
    if (key === "title" && obj[key] === "What it solves") obj[key] = WHY_TITLE.en;
    if (key === "title" && obj[key] === "Çözdüğü sorunlar") obj[key] = WHY_TITLE.tr;
    if (key === "title" && obj[key] === "Wat het oplost") obj[key] = WHY_TITLE.nl;
  });

  for (const [k, v] of Object.entries(PAGE_COPY[locale])) {
    setPath(data, k, v);
  }

  let raw = JSON.stringify(data);
  for (const [from, to] of COMPANY_REPLACEMENTS[locale] ?? []) {
    raw = raw.split(JSON.stringify(from).slice(1, -1)).join(JSON.stringify(to).slice(1, -1));
  }

  // Soften residual spreadsheet phrasing in this locale
  const soft =
    locale === "en"
      ? [
          ["spreadsheet tracking", "ad-hoc tracking"],
          ["spreadsheet consolidation", "manual consolidation"],
          ["without spreadsheet", "without ad-hoc"],
        ]
      : locale === "tr"
        ? [
            ["elektronik tablo takibine", "dağınık manuel takibe"],
            ["elektronik tablo birleştirmesi", "manuel birleştirme"],
            ["elektronik tablo tedarikçi takibini", "dağınık tedarikçi takibini"],
            ["Elektronik tablo dağılması olmadan", "Dağınık manuel takip olmadan"],
          ]
        : [
            ["spreadsheettracking", "ad-hoc tracking"],
            ["spreadsheet-tracking", "ad-hoc tracking"],
          ];
  for (const [from, to] of soft) raw = raw.split(from).join(to);

  const final = JSON.parse(raw);
  writeFileSync(path, `${JSON.stringify(final, null, 2)}\n`, "utf8");
  console.log(`✓ ${locale}: pass 2 applied`);
}
