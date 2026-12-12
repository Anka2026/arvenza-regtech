/**
 * Copy-quality pass — fix sloppy / vague / translationese phrasing in TR/EN/NL.
 * Skips resourcesPage (owned by Resources rebuild).
 * Run: node scripts/copy-quality-pass.mjs
 */
import fs from "node:fs";
import path from "node:path";

const LOCALES = ["tr", "en", "nl"];
const SKIP_PREFIXES = ["resourcesPage"];

function getByPath(obj, keyPath) {
  return keyPath.split(".").reduce((a, k) => (a == null ? undefined : a[k]), obj);
}

function setByPath(obj, keyPath, value) {
  const parts = keyPath.split(".");
  let cur = obj;
  for (let i = 0; i < parts.length - 1; i++) {
    if (cur[parts[i]] == null || typeof cur[parts[i]] !== "object") {
      throw new Error(`Missing parent for ${keyPath} at ${parts.slice(0, i + 1).join(".")}`);
    }
    cur = cur[parts[i]];
  }
  cur[parts[parts.length - 1]] = value;
}

function shouldSkip(keyPath) {
  return SKIP_PREFIXES.some((p) => keyPath === p || keyPath.startsWith(`${p}.`));
}

/**
 * Each fix: { key, after, reason, before? }
 * If before is set, warn when current value differs (source drift).
 * If key missing or skipped, warn and continue.
 */
const FIXES = {
  tr: [
    {
      key: "metadata.home.description",
      before:
        "Arvenza RegTech; ihracatçıların ve AB'deki alıcılarının tedarikçi emisyon verisini toplamasına, gömülü emisyonları hesaplamasına ve denetime hazır CBAM (SKDM) kanıtı hazırlamasına destek olur.",
      after:
        "Arvenza RegTech; ihracatçıların ve AB'deki alıcılarının tedarikçi emisyon verisini toplamasını, gömülü emisyonları hesaplamasını ve denetime hazır CBAM (SKDM) kanıtı hazırlamasını kolaylaştırır.",
      reason: "TR: 'destek olur' çeviri kokusu; doğal fiil çekimi",
    },
    {
      key: "metadata.platform.title",
      before: "Arvenza RegTech Platform | Modüler AB Sürdürülebilirlik Uyum Yapısı",
      after: "Arvenza RegTech Platform | Modüler AB Sürdürülebilirlik Uyum Yapısı",
      reason: "already clean — no-op guard",
      noop: true,
    },
    {
      key: "metadata.platform.description",
      before:
        "CBAM ve yaklaşan AB sürdürülebilirlik gereklilikleri için tedarikçi kanıtı, ürün verisi, hesaplama girdileri ve dokümantasyon iş akışlarını birbirine bağlayan modüler Arvenza RegTech platform yapısını inceleyin.",
      after:
        "CBAM ve yaklaşan AB sürdürülebilirlik gereklilikleri için tedarikçi kanıtı, ürün verisi, hesaplama girdileri ve dokümantasyon iş akışlarını bir araya getiren modüler Arvenza RegTech platform yapısını inceleyin.",
      reason: "TR: 'birbirine bağlayan' mekanik; 'bir araya getiren'",
    },
    {
      key: "metadata.about.description",
      before:
        "Arvenza RegTech'in, Hollanda merkezli Anka Sustainability B.V. tarafından işletilen bir ürün markası olarak tedarikçi kanıtı, CBAM hesabı ve AB sürdürülebilirlik uyum iş akışlarını nasıl yapılandırdığını inceleyin.",
      after:
        "Hollanda merkezli Anka Sustainability B.V. tarafından işletilen Arvenza RegTech ürün markasının tedarikçi kanıtı, CBAM hesabı ve AB sürdürülebilirlik uyum iş akışlarını nasıl kurduğunu inceleyin.",
      reason: "TR: ağır yan cümle; doğal şirket/marka anlatımı",
    },
    {
      key: "metadata.company.description",
      before:
        "Arvenza RegTech'in, Hollanda merkezli Anka Sustainability B.V. tarafından işletilen bir ürün markası olarak tedarikçi kanıtı, CBAM hesabı ve AB sürdürülebilirlik uyum iş akışlarını nasıl yapılandırdığını inceleyin.",
      after:
        "Hollanda merkezli Anka Sustainability B.V. tarafından işletilen Arvenza RegTech ürün markasının tedarikçi kanıtı, CBAM hesabı ve AB sürdürülebilirlik uyum iş akışlarını nasıl kurduğunu inceleyin.",
      reason: "TR: about ile aynı çeviri kokusu",
    },
    {
      key: "home.hero.description",
      before:
        "Arvenza, ihracatçıların ve AB'deki alıcılarının tedarikçi emisyon verilerini toplamasına, gömülü emisyonları hesaplamasına ve denetime hazır CBAM (SKDM) kanıt dosyasını hazırlamasına tek yapılandırılmış iş akışında destek olur.",
      after:
        "Arvenza; ihracatçıların ve AB'deki alıcılarının tedarikçi emisyon verilerini toplamasını, gömülü emisyonları hesaplamasını ve denetime hazır CBAM (SKDM) kanıt dosyasını hazırlamasını tek yapılandırılmış iş akışında kolaylaştırır.",
      reason: "TR: 'destek olur' + -masına zinciri; doğal çekim",
    },
    {
      key: "home.calculation.screenshotAlt",
      before: "CBAM Calculation Engine yönetici zeka görünümü",
      after: "CBAM Calculation Engine yönetici görünümü",
      reason: "TR: 'yönetici zeka' makine çevirisi (executive intelligence)",
    },
    {
      key: "home.trustBlock.title",
      before: "Regülasyon uygulama pratiğinden geliştirildi",
      after: "Regülasyon uygulama deneyiminden geliştirildi",
      reason: "TR: 'pratiğinden' oturmamış; 'deneyiminden'",
    },
    {
      key: "home.trustBlock.description",
      before:
        "Arvenza RegTech; CBAM, LCA, EPD, tedarikçi kanıtı ve AB sürdürülebilirlik danışmanlığı iş akışlarında görülen pratik uygulama kalıpları etrafında geliştirilmiştir. Ürün, tekrarlayan regülasyon görevlerini yapılandırılmış ve izlenebilir dijital iş akışlarına dönüştürmeye odaklanır.",
      after:
        "Arvenza RegTech; CBAM, LCA, EPD, tedarikçi kanıtı ve AB sürdürülebilirlik danışmanlığında fiilen kullanılan iş akışlarından yola çıkılarak geliştirilmiştir. Ürün, tekrarlayan regülasyon görevlerini izlenebilir, yapılandırılmış dijital iş akışlarına dönüştürür.",
      reason: "TR: buzzword/çeviri salatası ('uygulama kalıpları etrafında', 'odaklanır')",
    },
    {
      key: "home.trustBlock.cards.cbamLogic.title",
      before: "CBAM uygulama mantığı",
      after: "CBAM uygulama yaklaşımı",
      reason: "TR: 'uygulama mantığı' çeviri kokusu",
    },
    {
      key: "home.trustBlock.cards.supplierEvidence.description",
      before:
        "Uyum modülleri genelinde paylaşılan tedarikçi iletişimi, veri talepleri, kanıt yükleme ve kalite işaretleme.",
      after:
        "Tedarikçi iletişimi, veri talepleri, kanıt yükleme ve kalite işaretleme — uyum modülleri arasında ortak.",
      reason: "TR: 'modülleri genelinde paylaşılan' oturmamış",
    },
    {
      key: "home.trustBlock.cards.productData.title",
      before: "Ürün verisi dokümantasyon pratiği",
      after: "Ürün verisi dokümantasyonu",
      reason: "TR: 'dokümantasyon pratiği' çeviri kokusu",
    },
    {
      key: "home.dashboardPreview.description",
      before:
        "Tedarikçi verisi alımından gömülü emisyon hesaplamaya ve denetime hazır kanıtlara—tek CBAM uyum iş akışında yapılandırılmış.",
      after:
        "Tedarikçi verisi alımından gömülü emisyon hesabına ve denetime hazır kanıta — hepsi tek bir CBAM uyum iş akışında.",
      reason: "TR: eksik/eliptik 'yapılandırılmış' kuyruğu",
    },
    {
      key: "home.howItWorks.description",
      before:
        "Arvenza CBAM müşteri yolculuğu, ilk değerlendirmeden sürekli izlemeye kadar uyum hazırlığını yapılandırır.",
      after:
        "Arvenza CBAM hazırlık süreci, ilk değerlendirmeden sürekli izlemeye kadar uyum adımlarını netleştirir.",
      reason: "TR: 'müşteri yolculuğu... yapılandırır' çeviri kokusu",
    },
    {
      key: "home.howItWorks.steps.calculate.description",
      before: "Metodoloji uyumlu hesaplama mantığı ve denetim izi ile gömülü emisyonları hesaplayın.",
      after: "Metodolojiye uygun hesaplama ve denetim iziyle gömülü emisyonları hesaplayın.",
      reason: "TR: 'Metodoloji uyumlu hesaplama mantığı' şişkin",
    },
    {
      key: "home.howItWorks.steps.evidence.description",
      before:
        "Düzenleyici dokümantasyonu, doğrulama kayıtlarını ve savunulabilir kanıt zincirlerini düzenleyin.",
      after: "Düzenleyici dokümantasyonu, doğrulama kayıtlarını ve izlenebilir kanıt zincirlerini düzenleyin.",
      reason: "TR: 'savunulabilir kanıt zincirleri' buzzword; izlenebilir daha net",
    },
    {
      key: "home.regulatoryCoverage.title",
      before: "CBAM Öncelikli, AB Sürdürülebilirlik Mevzuatı Genelinde",
      after: "Önce CBAM; ardından AB sürdürülebilirlik mevzuatı",
      reason: "TR: başlık çeviri kokusu / İngilizce 'CBAM-First, Across…' kalıbı",
    },
    {
      key: "home.regulatoryCoverage.description",
      before:
        "Arvenza RegTech CBAM uyumu ile başlar ve daha geniş AB sürdürülebilirlik düzenlemesi kapsamına genişler.",
      after:
        "Arvenza RegTech CBAM uyumuyla başlar; kapsamını daha geniş AB sürdürülebilirlik düzenlemelerine doğru genişletir.",
      reason: "TR: 'kapsamına genişler' oturmamış",
    },
    {
      key: "home.valueStrip.items.modules",
      before: "CBAM Öncelikli Platform",
      after: "CBAM Odaklı Platform",
      reason: "TR: 'Öncelikli Platform' İngilizce CBAM-First kalıbı",
    },
    {
      key: "home.supplierPortal.description",
      before:
        "CBAM Calculation Engine, tedarikçilere kontrollü iş akışları üzerinden veri ve kanıt gönderme erişimi sağlar — uyum ekibiniz için tam görünürlükle.",
      after:
        "CBAM Calculation Engine, tedarikçilere kontrollü iş akışları üzerinden veri ve kanıt gönderme erişimi verir; uyum ekibiniz tüm süreci görür.",
      reason: "TR: 'tam görünürlükle' sonek çevirisi",
    },
    {
      key: "cbamPlatform.calculation.screenshotAlt",
      before: "CBAM Calculation Engine yönetici zeka görünümü",
      after: "CBAM Calculation Engine yönetici görünümü",
      reason: "TR: 'yönetici zeka' makine çevirisi",
    },
    {
      key: "regulations.hero.title",
      before: "AB Sürdürülebilirlik Düzenleyici Kapsamı",
      after: "AB Sürdürülebilirlik Düzenlemeleri",
      reason: "TR: 'Düzenleyici Kapsamı' çeviri kokusu",
    },
    {
      key: "regulations.hero.description",
      before:
        "AB ticaret, üretim ve tedarik zinciri uyumunu şekillendiren düzenlemeler için yapılandırılmış platform desteği.",
      after:
        "AB ticaretini, üretimini ve tedarik zinciri uyumunu şekillendiren düzenlemeler için yapılandırılmış platform desteği.",
      reason: "TR: eksik iyelik/tamlama",
    },
    {
      key: "regulations.items.eudr.description",
      before:
        "EUDR, operatörlerin ve tüccarların emtiaların ormansızlaşmasız olduğunu garantilemek için due diligence yapmasını gerektirir. Arvenza RegTech coğrafi konum, risk değerlendirme ve izlenebilirlik kanıt yönetimi sağlar.",
      after:
        "EUDR, operatörlerin ve tüccarların ürünlerin ormansızlaşmaya yol açmadığını göstermek için özen yükümlülüğü yerine getirmesini gerektirir. Arvenza RegTech coğrafi konum, risk değerlendirme ve izlenebilirlik kanıtı yönetimini sağlar.",
      reason: "TR: 'ormansızlaşmasız' + İngilizce due diligence; site standardı 'özen yükümlülüğü'",
    },
    {
      key: "regulations.items.eudr.coverage.0",
      before: "Due diligence iş akışları",
      after: "Özen yükümlülüğü iş akışları",
      reason: "TR: due diligence → özen yükümlülüğü tutarlılığı",
    },
    {
      key: "regulations.cta.description",
      before:
        "Arvenza RegTech'in düzenleyici gereksinimleri uygulanabilir platform iş akışlarına nasıl dönüştürdüğünü keşfedin.",
      after:
        "Arvenza RegTech'in düzenleyici gereksinimleri platform iş akışlarına nasıl dönüştürdüğünü görün.",
      reason: "TR: 'uygulanabilir… keşfedin' buzzword/çeviri",
    },
    {
      key: "platformHub.architecture.body",
      before:
        "Platform; tedarikçi iletişimi, veri toplama, hesaplama girdileri, kanıt kalite kontrolleri, dokümantasyon izlenebilirliği ve raporlama hazırlığı gibi tekrarlayan regülasyon iş akışı kalıpları etrafında yapılandırılır.",
      after:
        "Platform; tedarikçi iletişimi, veri toplama, hesaplama girdileri, kanıt kalite kontrolleri, dokümantasyon izlenebilirliği ve raporlama hazırlığı gibi tekrarlayan regülasyon işlerini tek modelde toplar.",
      reason: "TR: 'iş akışı kalıpları etrafında yapılandırılır' çeviri kokusu",
    },
    {
      key: "solutionsPage.description",
      before:
        "Arvenza RegTech; tedarikçi verisini, ürün kanıtını, hesaplama girdilerini ve dokümantasyonu bağlı ürün modüllerinde yapılandırır — portföy boyunca tek bir operasyon modeli.",
      after:
        "Arvenza RegTech; tedarikçi verisini, ürün kanıtını, hesaplama girdilerini ve dokümantasyonu birbirine bağlı ürün modüllerinde düzenler — portföy genelinde tek operasyon modeli.",
      reason: "TR: 'yapılandırır — … modeli' yarım kalmış tamlama",
    },
    {
      key: "industriesPage.description",
      before:
        "Arvenza RegTech; ihracatçıların, üreticilerin ve tedarik zinciri ekiplerinin CBAM ve daha geniş AB sürdürülebilirlik gereklilikleri için tedarikçi kanıtı, ürün verisi ve hesaplama iş akışlarını yapılandırmasına destek olur.",
      after:
        "Arvenza RegTech; ihracatçıların, üreticilerin ve tedarik zinciri ekiplerinin CBAM ve daha geniş AB sürdürülebilirlik gereklilikleri için tedarikçi kanıtı, ürün verisi ve hesaplama iş akışlarını kurmasına yardımcı olur.",
      reason: "TR: 'yapılandırmasına destek olur' çeviri kokusu",
    },
    {
      key: "industriesPage.items.furniture.workflowSteps.step3",
      before: "Pasaport ve due diligence paketini hazırla",
      after: "Pasaport ve özen yükümlülüğü paketini hazırla",
      reason: "TR: due diligence → özen yükümlülüğü",
    },
    {
      key: "industriesPage.items.paperPulp.regulatoryPressure",
      before: "PPWR ambalaj verisi ile orman ürünleri due diligence baskısı",
      after: "PPWR ambalaj verisi ile orman ürünleri özen yükümlülüğü baskısı",
      reason: "TR: due diligence → özen yükümlülüğü",
    },
    {
      key: "industriesPage.items.paperPulp.workflowSteps.step3",
      before: "PPWR ve due diligence paketini hazırla",
      after: "PPWR ve özen yükümlülüğü paketini hazırla",
      reason: "TR: due diligence → özen yükümlülüğü",
    },
    {
      key: "companyPage.trust.item5",
      before: "Regülasyon uygulama pratiğinden geliştirildi",
      after: "Regülasyon uygulama deneyiminden geliştirildi",
      reason: "TR: 'pratiğinden' → 'deneyiminden'",
    },
    {
      key: "companyPage.whyArvenzaNow.strip.item1",
      before: "Regülasyon uygulama pratiğinden geliştirildi",
      after: "Regülasyon uygulama deneyiminden geliştirildi",
      reason: "TR: 'pratiğinden' → 'deneyiminden'",
    },
    {
      key: "companyPage.factPanel.cta",
      before: "CBAM Calculation Engine keşfedin",
      after: "CBAM Calculation Engine'i keşfedin",
      reason: "TR: eksik belirtme eki ('Engine'i')",
    },
    {
      key: "regulationsCbam.description",
      before:
        "Arvenza RegTech, CBAM hazırlığında ürün kapsamı, tedarikçi verisi, gömülü emisyon hesabı ve kanıt dosyalarını yapılandırılmış dijital iş akışında yönetmeye destek olur.",
      after:
        "Arvenza RegTech, CBAM hazırlığında ürün kapsamı, tedarikçi verisi, gömülü emisyon hesabı ve kanıt dosyalarını yapılandırılmış dijital iş akışında yönetmenize yardımcı olur.",
      reason: "TR: 'yönetmeye destek olur' çeviri kokusu",
    },
    {
      key: "platformModules.dpp.capabilities.items.item8.description",
      before:
        "API anahtarlarıyla entegrasyon, denetim kaydı, iki faktörlü doğrulama ve çok kiracılı yalıtım.",
      after:
        "API anahtarlarıyla entegrasyon, denetim kaydı, iki faktörlü doğrulama ve kuruluşlar arası veri yalıtımı.",
      reason: "TR: 'çok kiracılı' multi-tenant literal; doğal ifade",
    },
    {
      key: "softwareShared.foundations.items.item3.description",
      before:
        "Alıcı, tedarikçi, inceleyici ve yönetici rolleri ayrıdır; her kuruluşun verisi çok kiracılı yapıda yalıtılır",
      after:
        "Alıcı, tedarikçi, inceleyici ve yönetici rolleri ayrıdır; her kuruluşun verisi diğerlerinden yalıtılır",
      reason: "TR: 'çok kiracılı yapıda' literal",
    },
  ],

  en: [
    {
      key: "metadata.platform.title",
      before: "Arvenza RegTech Platform | Modular EU Sustainability Compliance Architecture",
      after: "Arvenza RegTech Platform | Modular EU Sustainability Compliance Structure",
      reason: "EN: avoid Architecture framing (portfolio/structure language)",
    },
    {
      key: "metadata.platform.description",
      before:
        "Explore the modular Arvenza RegTech platform architecture connecting supplier evidence, product data, calculation inputs and documentation workflows across CBAM and upcoming EU sustainability requirements.",
      after:
        "Explore the modular Arvenza RegTech platform structure connecting supplier evidence, product data, calculation inputs and documentation workflows across CBAM and upcoming EU sustainability requirements.",
      reason: "EN: architecture → structure",
    },
    {
      key: "home.calculation.screenshotAlt",
      before: "CBAM Calculation Engine executive intelligence view",
      after: "CBAM Calculation Engine executive overview",
      reason: "EN: 'executive intelligence' buzzword",
    },
    {
      key: "home.trustBlock.description",
      before:
        "Arvenza RegTech is developed around practical implementation patterns observed in CBAM, LCA, EPD, supplier evidence and EU sustainability advisory workflows. The product focuses on turning repeated regulatory tasks into structured, traceable digital workflows.",
      after:
        "Arvenza RegTech is built from CBAM, LCA, EPD, supplier-evidence and EU sustainability advisory work as it is done in practice. The product turns repeated regulatory tasks into structured, traceable digital workflows.",
      reason: "EN: 'implementation patterns observed… focuses on' corporate salad",
    },
    {
      key: "home.trustBlock.cards.productData.title",
      before: "Product-data documentation practice",
      after: "Product-data documentation",
      reason: "EN: drop vague 'practice'",
    },
    {
      key: "home.howItWorks.description",
      before:
        "The Arvenza CBAM customer journey structures compliance preparation from initial assessment through ongoing monitoring.",
      after:
        "The Arvenza CBAM preparation path takes compliance from initial assessment through ongoing monitoring.",
      reason: "EN: 'customer journey structures' jargon",
    },
    {
      key: "home.regulatoryCoverage.title",
      before: "CBAM-First, Across EU Sustainability Regulation",
      after: "CBAM first — then wider EU sustainability regulation",
      reason: "EN: slogan/buzzword title",
    },
    {
      key: "home.regulatoryCoverage.description",
      before:
        "Arvenza RegTech starts with CBAM compliance and expands toward broader EU sustainability regulation coverage.",
      after:
        "Arvenza RegTech starts with CBAM compliance and extends into broader EU sustainability regulation.",
      reason: "EN: 'expands toward… coverage' padded",
    },
    {
      key: "home.valueStrip.items.modules",
      before: "CBAM-First Platform",
      after: "CBAM-Led Platform",
      reason: "EN: soften CBAM-First slogan",
    },
    {
      key: "home.valueStrip.items.traceability",
      before: "End-to-End Traceability",
      after: "Full-chain Traceability",
      reason: "EN: buzzword 'End-to-End'",
    },
    {
      key: "home.valueStrip.items.security",
      before: "Enterprise-Grade Security",
      after: "Enterprise Security",
      reason: "EN: buzzword 'Enterprise-Grade'",
    },
    {
      key: "cbamPlatform.calculation.screenshotAlt",
      before: "CBAM Calculation Engine executive intelligence view",
      after: "CBAM Calculation Engine executive overview",
      reason: "EN: 'executive intelligence' buzzword",
    },
    {
      key: "cbamPlatform.faq.items.item4.answer",
      before:
        "Yes. Outputs can be prepared for importers, internal teams or verifier briefing as structured evidence packs — not ad hoc document folders.",
      after:
        "Yes. Evidence packs can be prepared for importers, internal teams or verifier briefing as structured deliverables — not ad hoc document folders.",
      reason: "EN: avoid bare 'Outputs' label",
    },
    {
      key: "regulations.cta.description",
      before:
        "Discover how Arvenza RegTech maps regulatory requirements to actionable platform workflows.",
      after:
        "See how Arvenza RegTech turns regulatory requirements into concrete platform workflows.",
      reason: "EN: 'actionable' buzzword",
    },
    {
      key: "demo.expectations.process.steps.step3",
      before: "Next steps and actionable recommendations",
      after: "Next steps and concrete recommendations",
      reason: "EN: 'actionable' buzzword",
    },
    {
      key: "platformHub.title",
      before: "Modular RegTech architecture for EU sustainability compliance",
      after: "Modular RegTech structure for EU sustainability compliance",
      reason: "EN: architecture → structure",
    },
    {
      key: "platformHub.architecture.diagramKicker",
      before: "Platform architecture",
      after: "Platform structure",
      reason: "EN: architecture → structure",
    },
    {
      key: "platformHub.architecture.diagramAriaLabel",
      before: "Platform architecture layers diagram",
      after: "Platform structure layers diagram",
      reason: "EN: architecture → structure",
    },
    {
      key: "platformHub.architecture.flowAriaLabel",
      before: "Architecture layer flow",
      after: "Platform layer flow",
      reason: "EN: Architecture → Platform",
    },
    {
      key: "platformHub.architecture.body",
      before:
        "The platform is structured around recurring regulatory workflow patterns: supplier outreach, data collection, calculation inputs, evidence quality checks, documentation traceability and reporting preparation.",
      after:
        "The platform brings together recurring regulatory work: supplier outreach, data collection, calculation inputs, evidence quality checks, documentation traceability and reporting preparation.",
      reason: "EN: 'workflow patterns' corporate phrasing",
    },
    {
      key: "companyPage.productContext.kicker",
      before: "Product architecture context",
      after: "Product portfolio context",
      reason: "EN: architecture framing → portfolio",
    },
    {
      key: "softwareShared.foundations.title",
      before: "Audit-ready architecture in every product",
      after: "Audit-ready structure in every product",
      reason: "EN: architecture → structure",
    },
    {
      key: "softwareShared.foundations.items.item3.description",
      before:
        "Buyer, supplier, reviewer and administrator roles are separated; each organisation's data is isolated in a multi-tenant architecture",
      after:
        "Buyer, supplier, reviewer and administrator roles are separated; each organisation's data is isolated in a multi-tenant structure",
      reason: "EN: architecture → structure",
    },
  ],

  nl: [
    {
      key: "metadata.platform.title",
      before: "Arvenza RegTech Platform | Modulaire EU-duurzaamheidscompliance-architectuur",
      after: "Arvenza RegTech Platform | Modulaire EU-duurzaamheidscompliance-structuur",
      reason: "NL: architectuur → structuur",
    },
    {
      key: "metadata.platform.description",
      before:
        "Ontdek de modulaire Arvenza RegTech-platformarchitectuur die leveranciersbewijs, productdata, berekeningsinput en documentatieworkflows verbindt voor CBAM en aankomende EU-duurzaamheidsvereisten.",
      after:
        "Ontdek de modulaire Arvenza RegTech-platformstructuur die leveranciersbewijs, productdata, berekeningsinput en documentatieworkflows verbindt voor CBAM en aankomende EU-duurzaamheidsvereisten.",
      reason: "NL: platformarchitectuur → platformstructuur",
    },
    {
      key: "home.calculation.screenshotAlt",
      before: "CBAM Calculation Engine executive intelligence view",
      after: "CBAM Calculation Engine managementoverzicht",
      reason: "NL: Engelse 'executive intelligence' lek",
    },
    {
      key: "home.trustBlock.description",
      before:
        "Arvenza RegTech is ontwikkeld rond praktische implementatiepatronen uit CBAM, LCA, EPD, leveranciersbewijs en EU-duurzaamheidsadviesworkflows. Het product richt zich op het omzetten van terugkerende regelgevende taken in gestructureerde en traceerbare digitale workflows.",
      after:
        "Arvenza RegTech is gebouwd op CBAM-, LCA-, EPD-, leveranciersbewijs- en EU-duurzaamheidsadvieswerk zoals dat in de praktijk gebeurt. Het product zet terugkerende regelgevingstaken om in gestructureerde, traceerbare digitale workflows.",
      reason: "NL: 'implementatiepatronen… richt zich op' jargon",
    },
    {
      key: "home.howItWorks.description",
      before:
        "De Arvenza CBAM-klantreis structureert compliance-voorbereiding van initiële beoordeling tot doorlopende monitoring.",
      after:
        "Het Arvenza CBAM-voorbereidingstraject leidt compliance van eerste beoordeling tot doorlopende monitoring.",
      reason: "NL: 'klantreis structureert' onnatuurlijk",
    },
    {
      key: "home.regulatoryCoverage.title",
      before: "CBAM-Eerst, Over de EU-Duurzaamheidsregelgeving",
      after: "Eerst CBAM — daarna bredere EU-duurzaamheidsregelgeving",
      reason: "NL: sloganvertaling van CBAM-First",
    },
    {
      key: "home.regulatoryCoverage.description",
      before:
        "Arvenza RegTech start met CBAM-compliance en breidt uit naar bredere EU-duurzaamheidsregelgeving.",
      after:
        "Arvenza RegTech start met CBAM-compliance en breidt het bereik uit naar bredere EU-duurzaamheidsregelgeving.",
      reason: "NL: iets preciezere zin",
    },
    {
      key: "home.valueStrip.items.modules",
      before: "CBAM-Eerst Platform",
      after: "CBAM-gericht platform",
      reason: "NL: CBAM-Eerst slogan",
    },
    {
      key: "home.valueStrip.items.traceability",
      before: "End-to-End Traceerbaarheid",
      after: "Volledige keten-traceerbaarheid",
      reason: "NL: Engelse End-to-End lek",
    },
    {
      key: "home.valueStrip.items.security",
      before: "Enterprise-Grade Security",
      after: "Enterprise-beveiliging",
      reason: "NL: Engelse Enterprise-Grade Security lek",
    },
    {
      key: "home.valueStrip.items.workflows",
      before: "Auditklare Workflows",
      after: "Auditklare workflows",
      reason: "NL: consistent kleine letter voor workflows",
    },
    {
      key: "cbamPlatform.calculation.screenshotAlt",
      before: "CBAM Calculation Engine executive intelligence view",
      after: "CBAM Calculation Engine managementoverzicht",
      reason: "NL: Engelse executive intelligence lek",
    },
    {
      key: "cbamPlatform.faq.items.item4.answer",
      before:
        "Ja. Outputs kunnen worden voorbereid voor importeurs, interne teams of briefing voor verificateurs als gestructureerde bewijspakketten — niet als ad hoc documentmappen.",
      after:
        "Ja. Bewijspakketten kunnen voor importeurs, interne teams of verifier-briefings worden voorbereid als gestructureerde deliverables — niet als ad-hoc documentmappen.",
      reason: "NL: bare 'Outputs' Engelse lek",
    },
    {
      key: "regulations.cta.description",
      before:
        "Ontdek hoe Arvenza RegTech regelgevingsvereisten omzet in actionable platform workflows.",
      after:
        "Bekijk hoe Arvenza RegTech regelgevingsvereisten omzet in concrete platformworkflows.",
      reason: "NL: Engelse 'actionable' lek",
    },
    {
      key: "platformHub.title",
      before: "Modulaire RegTech-architectuur voor EU-duurzaamheidscompliance",
      after: "Modulaire RegTech-structuur voor EU-duurzaamheidscompliance",
      reason: "NL: architectuur → structuur",
    },
    {
      key: "platformHub.architecture.diagramKicker",
      before: "Platformarchitectuur",
      after: "Platformstructuur",
      reason: "NL: architectuur → structuur",
    },
    {
      key: "platformHub.architecture.diagramAriaLabel",
      before: "Platformarchitectuur met lagen",
      after: "Platformstructuur met lagen",
      reason: "NL: architectuur → structuur",
    },
    {
      key: "platformHub.architecture.flowAriaLabel",
      before: "Architectuurlagenstroom",
      after: "Platformlagenstroom",
      reason: "NL: Architectuur → Platform",
    },
    {
      key: "companyPage.productContext.kicker",
      before: "Productarchitectuur context",
      after: "Productportfolio-context",
      reason: "NL: architectuur → portfolio",
    },
    {
      key: "softwareShared.foundations.title",
      before: "Auditbestendige architectuur in elk product",
      after: "Auditbestendige structuur in elk product",
      reason: "NL: architectuur → structuur",
    },
    {
      key: "softwareShared.foundations.items.item3.description",
      before:
        "Koper-, leveranciers-, reviewer- en beheerdersrollen zijn gescheiden; de data van elke organisatie is geïsoleerd in een multi-tenant architectuur",
      after:
        "Koper-, leveranciers-, reviewer- en beheerdersrollen zijn gescheiden; de data van elke organisatie is geïsoleerd in een multi-tenantstructuur",
      reason: "NL: architectuur → structuur",
    },
    {
      key: "home.regulatoryCoverage.items.csrd.description",
      before: "ESG-bewijsopslag, disclosure workflows en gestructureerde rapportage.",
      after: "ESG-bewijsopslag, openbaarmakingsworkflows en gestructureerde rapportage.",
      reason: "NL: Engelse 'disclosure workflows' lek",
    },
  ],
};

const review = [];
const counts = { tr: 0, en: 0, nl: 0 };

for (const locale of LOCALES) {
  const file = path.join("messages", `${locale}.json`);
  const data = JSON.parse(fs.readFileSync(file, "utf8"));
  const fixes = FIXES[locale] || [];

  for (const fix of fixes) {
    if (fix.noop) continue;
    if (shouldSkip(fix.key)) {
      console.warn(`[${locale}] skip resources key: ${fix.key}`);
      continue;
    }
    const current = getByPath(data, fix.key);
    if (current === undefined) {
      console.warn(`[${locale}] MISSING key: ${fix.key}`);
      continue;
    }
    if (typeof current !== "string") {
      console.warn(`[${locale}] not a string: ${fix.key} (${typeof current})`);
      continue;
    }
    if (fix.before != null && current !== fix.before) {
      if (current === fix.after) {
        console.warn(`[${locale}] already applied: ${fix.key}`);
        continue;
      }
      console.warn(
        `[${locale}] SOURCE DRIFT for ${fix.key}\n  expected: ${JSON.stringify(fix.before)}\n  actual:   ${JSON.stringify(current)}`,
      );
    }
    if (current === fix.after) {
      console.warn(`[${locale}] no change: ${fix.key}`);
      continue;
    }
    setByPath(data, fix.key, fix.after);
    counts[locale] += 1;
    review.push({
      key: fix.key,
      locale,
      before: current,
      after: fix.after,
      reason: fix.reason,
    });
  }

  fs.writeFileSync(file, `${JSON.stringify(data, null, 2)}\n`, "utf8");
  JSON.parse(fs.readFileSync(file, "utf8"));
  console.log(`✓ ${locale}: ${counts[locale]} fixes`);
}

fs.mkdirSync(".captures", { recursive: true });
const md = [
  "# Copy quality pass review",
  "",
  `Generated by \`scripts/copy-quality-pass.mjs\`. Skipped namespace: \`resourcesPage\`.`,
  "",
  `Totals — TR: ${counts.tr}, EN: ${counts.en}, NL: ${counts.nl}`,
  "",
  ...review.flatMap((r) => [
    `## ${r.locale} · \`${r.key}\``,
    "",
    `- **Before:** ${JSON.stringify(r.before)}`,
    `- **After:** ${JSON.stringify(r.after)}`,
    `- **Reason:** ${r.reason}`,
    "",
  ]),
];
fs.writeFileSync(".captures/copy-review.md", md.join("\n"), "utf8");
console.log(`Wrote .captures/copy-review.md (${review.length} entries)`);
console.log(JSON.stringify(counts));
