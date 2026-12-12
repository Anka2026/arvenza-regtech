/**
 * Premium editor pass — Anka-bar native TR/EN/NL copy.
 * Fixes bugs + P1 hero/nav/CTA + NL critical + EN deliverable/end-to-end.
 * Run: node scripts/premium-editor-pass.mjs
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const LOCALES = ["tr", "en", "nl"];

function getByPath(obj, keyPath) {
  return keyPath.split(".").reduce((a, k) => (a == null ? undefined : a[k]), obj);
}

function setByPath(obj, keyPath, value) {
  const parts = keyPath.split(".");
  let cur = obj;
  for (let i = 0; i < parts.length - 1; i++) {
    if (cur[parts[i]] == null || typeof cur[parts[i]] !== "object") {
      throw new Error(`Missing parent for ${keyPath}`);
    }
    cur = cur[parts[i]];
  }
  cur[parts[parts.length - 1]] = value;
}

/** { key, after, reason, before? } — before warns on drift */
const FIXES = {
  tr: [
    // --- Address (already applied; idempotent) ---
    {
      key: "footer.offices.digitalCenter.address",
      after: "Üniversite Mah. / Sarıgül Sk.\nNo: 35/1\nAvcılar / İstanbul / Türkiye",
      reason: "No: numarayla aynı satırda",
    },
    // --- Tonight bugs ---
    {
      key: "companyPage.leadership.body.paragraph2",
      after:
        "Arvenza, uyumu tek seferlik bir raporlama işi olarak ele almak yerine, bu raporlamanın arkasındaki tekrarlayan operasyonel işleri merkezine alır: tedarikçi iletişimi, kanıt kalitesi, hesaplama girdileri, metodoloji izlenebilirliği ve beyana hazır kanıt paketleri.",
      reason: "çift 'dosyası dosyaları' + kanıt paketi",
    },
    {
      key: "platformModules.agriClimate.architecture.evidenceManaged",
      after: "Coğrafi konum dokümantasyonu, iklim girdileri ve gözetim zinciri (chain of custody) kayıtları",
      reason: "zincir of custody → gözetim zinciri",
    },
    {
      key: "cbamPlatform.monitoring.ui.metrics.item1.label",
      after: "Kanıt hazırlığı",
      reason: "eksik ek + ayırt edici etiket",
    },
    {
      key: "cbamPlatform.monitoring.ui.metrics.item2.label",
      after: "Beyan paketi hazırlığı",
      reason: "EN Output readiness; çift etiket bug",
    },
    {
      key: "home.evidence.ui.readinessLabel",
      after: "Kanıt hazırlık durumu",
      reason: "keep status label clear",
      noop: true,
    },
    {
      key: "dpp.status.superseded",
      after: "Yenisiyle değiştirildi",
      reason: "Yerini aldı = replaced (yanlış yön)",
    },
    {
      key: "platformModules.dpp.capabilities.items.item3.description",
      after:
        "Taslak, İncelemede, Onaylandı, Yayında, Yenisiyle değiştirildi ve Geri çekildi durumları onay kuralıyla ilerler.",
      reason: "Yerini aldı → Yenisiyle değiştirildi",
    },
    // --- P1 hero / CTA / bans ---
    {
      key: "home.hero.title",
      after: "CBAM (SKDM) beyanınızdaki her rakam |savunulabilir| olsun.",
      reason: "SKDM ilk görünür geçiş; calque 'arkasındaki' kalksın",
    },
    {
      key: "home.hero.description",
      after:
        "Arvenza, ihracatçılar ve AB'deki alıcıları için tedarikçi emisyon verisini toplamayı, gömülü emisyonları hesaplamayı ve denetime hazır CBAM (SKDM) kanıt paketini hazırlamayı tek bir iş akışında toplar.",
      reason: "nominalize zinciri + kanıt paketi",
    },
    {
      key: "home.hero.platformVision",
      after:
        "Arvenza RegTech; CBAM, PPWR, EUDR, Digital Product Passport ve tedarikçi kanıtı iş akışlarını tek bir AB sürdürülebilirlik uyum platformunda bir araya getirmek için tasarlandı.",
      reason: "pasif 'vizyon üzerine inşa' calque",
    },
    {
      key: "home.hero.signals.workflow.description",
      after: "Her raporlama döneminde aynı düzen; dağınık manuel takibe gerek kalmaz",
      reason: "isim yığını",
    },
    {
      key: "home.hero.signals.regulatory.title",
      after: "Mevzuat karmaşası tek yapıda",
      reason: "yetenek dili",
    },
    {
      key: "home.cta.title",
      after: "CBAM (SKDM) uyumunu\nkontrollü tek bir iş akışında yönetin",
      reason: "tek kontrollü calque + SKDM",
    },
    {
      key: "home.platformOverview.description",
      after:
        "Tedarikçi veri toplama, gömülü emisyon hesabı, metodoloji iz kaydı ve beyana hazır CBAM kanıt paketi kontrollü tek bir iş akışında.",
      reason: "tek kontrollü + kanıt paketi",
    },
    {
      key: "home.platformRoadmap.coreProductDescription",
      after:
        "Tedarikçi veri toplama, gömülü emisyon hesabı, metodoloji iz kaydı ve beyana hazır CBAM kanıt paketi kontrollü tek bir iş akışında.",
      reason: "tek kontrollü + kanıt paketi",
    },
    {
      key: "platformHub.readyModule.description",
      after:
        "Tedarikçi veri toplama, gömülü emisyon hesabı, metodoloji iz kaydı ve beyana hazır CBAM kanıt paketi kontrollü tek bir iş akışında.",
      reason: "tek kontrollü + kanıt paketi",
    },
    {
      key: "solutionsPage.solutions.cbamWorkflows.approach",
      after:
        "CBAM Calculation Engine; tedarikçi veri toplama, gömülü emisyon hesabı, metodoloji notları ve beyana hazır kanıt paketini kontrollü tek bir iş akışında birleştirir.",
      reason: "tek kontrollü + kanıt paketi",
    },
    {
      key: "waterEfficiency.why.title",
      after: "Su verimliliği uyumu kontrollü tek bir çalışma alanında",
      reason: "tek kontrollü",
    },
    {
      key: "home.valueStrip.items.traceability",
      after: "Kaynaktan beyana izlenebilirlik",
      reason: "uçtan uca yasak",
    },
    {
      key: "softwareShared.foundations.items.item2.title",
      after: "Kesintisiz denetim izi",
      reason: "uçtan uca yasak",
    },
    {
      key: "demo.expectations.items.item2.description",
      after:
        "Tedarikçi verisinden kanıt paketine uzanan iş akışı, canlı ürün üzerinde baştan sona gösterilir.",
      reason: "uçtan uca + bağlamında calque",
    },
    {
      key: "resourcesPage.contact.demoCta",
      after: "Demo Planla",
      reason: "CTA kuralı",
    },
    {
      key: "legalPage.demoLink",
      after: "demo planlayın",
      reason: "CTA kuralı",
    },
    {
      key: "demo.formSection.title",
      after: "Demonuzu planlayın",
      reason: "CTA kuralı",
    },
    {
      key: "demo.audience.title",
      after: "Demo kimler için uygun",
      reason: "talep ediyor iddiası",
    },
    {
      key: "demo.hero.title",
      after: "CBAM Calculation Engine'i kendi iş akışınız üzerinde görün",
      reason: "bağlamında calque",
    },
    {
      key: "demo.hero.description",
      after:
        "Ekibimiz, tedarikçi verisinden beyana hazır kanıt paketine uzanan süreci kurumunuza ve mevzuat önceliklerinize göre kurgulanmış bir demoyla gösterir.",
      reason: "doğal demo anlatımı",
    },
    {
      key: "demo.hero.bullets.item2",
      after: "Odakta CBAM Calculation Engine",
      reason: "isim yığını",
    },
    {
      key: "demo.preview.steps.step3",
      after: "Beyana hazır kanıt paketi",
      reason: "kurgu = fiction",
    },
    {
      key: "demo.contactPanel.operatorNote",
      after:
        "Demo talepleri, Arvenza RegTech'i işleten Anka Sustainability B.V. tarafından karşılanır.",
      reason: "arkasındaki işletici calque",
    },
    {
      key: "demo.expectations.items.item1.title",
      after: "Kurumunuza göre modül kapsamı",
      reason: "modül çerçevesi",
    },
    {
      key: "demo.form.emailPlaceholder",
      after: "ad.soyad@sirketiniz.com",
      reason: "ASCII domain",
    },
    {
      key: "footer.contactNote",
      after: "Arvenza ile ilgili tüm yazışmalar Anka Sustainability B.V. üzerinden yürütülür.",
      reason: "iletişimleri calque",
    },
    {
      key: "footer.legalNote",
      after:
        "Arvenza RegTech, Anka Sustainability B.V.'nin (KvK 99787784, Utrecht) bir ürünüdür.",
      reason: "genitive",
    },
    {
      key: "nav.platformMenu.platformsLabel",
      after: "Mevzuata özel platformlar",
      reason: "Uzman = specialist calque",
    },
    {
      key: "home.platformRoadmap.platformsLabel",
      after: "Mevzuata özel platformlar",
      reason: "Uzman calque",
    },
    {
      key: "metadata.regulations.description",
      after:
        "CBAM (SKDM), PPWR, EUDR, Digital Product Passport, tedarikçi kanıtı yönetimi ve CSRD/ESRS: Arvenza'nın desteklediği AB düzenlemeleri.",
      reason: "çift kapsam fragment",
    },
    {
      key: "metadata.platform.title",
      after: "Arvenza RegTech Platform | AB Sürdürülebilirlik Uyumu için Modüler Platform",
      reason: "isim yığını",
    },
    {
      key: "metadata.platform.description",
      after:
        "CBAM ve yaklaşan AB sürdürülebilirlik gereklilikleri için tedarikçi kanıtı, ürün verisi, hesaplama girdileri ve dokümantasyon iş akışlarını tek platformda birleştiren Arvenza RegTech yapısını inceleyin.",
      reason: "doğal platform SEO",
    },
    {
      key: "metadata.contact.description",
      after:
        "CBAM Calculation Engine, EUDR, Digital Product Passport, PPWR ve Arvenza'nın diğer platformlarını görmek için demo planlayın.",
      reason: "CTA + marka İngilizcesi",
    },
    {
      key: "metadata.demo.description",
      after:
        "CBAM Calculation Engine, EUDR, Digital Product Passport, PPWR ve Arvenza'nın diğer platformlarını görmek için demo planlayın.",
      reason: "CTA + marka İngilizcesi",
    },
    {
      key: "metadata.about.description",
      after:
        "Anka Sustainability B.V. tarafından işletilen Arvenza RegTech; tedarikçi kanıtını, CBAM (SKDM) hesabını ve AB sürdürülebilirlik uyumunu yapılandırılmış iş akışlarına dönüştürür.",
      reason: "Learn how calque",
    },
    {
      key: "metadata.company.description",
      after:
        "Anka Sustainability B.V. tarafından işletilen Arvenza RegTech; tedarikçi kanıtını, CBAM (SKDM) hesabını ve AB sürdürülebilirlik uyumunu yapılandırılmış iş akışlarına dönüştürür.",
      reason: "Learn how calque",
    },
    {
      key: "home.journey.steps.assess.subtitle",
      after: "Kapsam ve mali etki",
      reason: "maruziyet tıbbi calque",
    },
    {
      key: "home.journey.steps.calculate.outcome",
      after:
        "Toplanan verilerle ürün bazlı gömülü emisyon, doğrudan/dolaylı ayrımı ve elektrik kaynaklı dolaylı emisyonlar hesaplanır.",
      reason: "elektrik ayak izi → dolaylı emisyon",
    },
    {
      key: "home.journey.steps.report.outcome",
      after: "İthalatçı, doğrulayıcı veya iç ekip için beyana uygun CBAM sonucu oluşturulur.",
      reason: "hazır…hazırlanır tekrarı",
    },
    {
      key: "cbamPlatform.workflow.steps.assess.subtitle",
      after: "Kapsam ve mali etki",
      reason: "maruziyet",
    },
    {
      key: "cbamPlatform.workflow.steps.calculate.customer",
      after:
        "Doğrulanmış girdilerle ürün bazında gömülü emisyonu, doğrudan/dolaylı dağılımı ve elektrik kaynaklı dolaylı emisyonları hesaplayın.",
      reason: "elektrik ayak izi + çalıştırın",
    },
    {
      key: "cbamPlatform.challenge.items.item2.description",
      after:
        "Doğrudan/dolaylı ayrımı, elektrik kaynaklı dolaylı emisyonlar, varsayımlar ve varsayılan değer karşılaştırmaları denetlenebilir bir metodoloji izine ihtiyaç duyar.",
      reason: "elektrik ayak izi",
    },
    {
      key: "cbamPlatform.calculation.description",
      after:
        "Gömülü emisyonları adım adım izlenebilir biçimde modelleyin; doğrudan/dolaylı tahsis, elektrik kaynaklı dolaylı emisyonlar, varsayımlar ve varsayılan değer karşılaştırmaları aynı metodoloji iz kaydında tutulur.",
      reason: "elektrik ayak izi + izlenebilir mantık",
    },
    {
      key: "home.supplierPortal.description",
      after:
        "CBAM Calculation Engine, tedarikçilerin veri ve kanıtı kontrollü bir akışla göndermesini sağlar; uyum ekibiniz süreci baştan sona izler.",
      reason: "erişim verir calque",
    },
    {
      key: "home.supplierPortal.bullets.item4",
      after: "Tüm tedarikçi yanıtlarında tamlık takibi",
      reason: "genelinde calque",
    },
    {
      key: "home.supplierPortal.bullets.item5",
      after: "Eksik veriyi beyan son tarihinden önce görün",
      reason: "isim yığını",
    },
    {
      key: "home.evidence.eyebrow",
      after: "CBAM kanıt paketi",
      reason: "CBAM Kanıt eksik ek",
    },
    {
      key: "home.evidence.description",
      after:
        "Tedarikçi beyanlarını, destekleyici belgeleri ve kalite göstergelerini beyana ve incelemeye hazır tek bir kanıt paketinde toplayın.",
      reason: "ağır cümle + kanıt paketi",
    },
    {
      key: "nav.platformMenu.featuredDescription",
      after:
        "Tedarikçi veri toplama, gömülü emisyon hesabı ve beyana hazır CBAM kanıtı tek iş akışında.",
      reason: "keep; already clean",
      noop: true,
    },
    {
      key: "trustCenter.entity.description",
      after:
        "Arvenza RegTech, Anka Sustainability B.V.'nin (KvK 99787784, Utrecht) bir ürünüdür.",
      reason: "genitive",
    },
    {
      key: "platformHub.architecture.supportingBody",
      after:
        "Ortak katmanlar: tedarikçi veri girişi, ürün verisi, kanıt kalitesi ve dokümantasyon izlenebilirliği.",
      reason: "tedarikçi alımı = hiring",
    },
    {
      key: "home.hero.floatCards.supplier.hint",
      after: "Yapılandırılmış veri girişi",
      reason: "alım = intake ambiguity",
    },
    {
      key: "home.dashboardPreview.description",
      after:
        "Tedarikçi veri girişinden gömülü emisyon hesabına ve denetime hazır kanıta — her adım tek bir CBAM uyum iş akışında.",
      reason: "alımından + hepsi tek calque",
    },
    {
      key: "home.regulatoryCoverage.eyebrow",
      after: "Mevzuat kapsamı",
      reason: "Düzenleyici Kapsam",
    },
    {
      key: "home.regulatoryCoverage.description",
      after:
        "Arvenza RegTech CBAM (SKDM) uyumuyla başlar ve diğer AB sürdürülebilirlik düzenlemelerine uzanır.",
      reason: "kapsamını genişletir calque",
    },
    {
      key: "home.trustBlock.title",
      after: "Sahadaki mevzuat uygulama deneyimiyle geliştirildi",
      reason: "Regülasyon uygulama calque",
    },
    {
      key: "cbamPlatform.atlasCompanion.kicker",
      after: "CBAM Calculation Engine'in yanında",
      reason: "Engine ile birlikte truncated",
    },
    {
      key: "cbamPlatform.monitoring.eyebrow",
      after: "Yönetim görünümü",
      reason: "Yönetici izleme",
    },
    {
      key: "cbamPlatform.faq.items.item2.answer",
      after:
        "Evet. Kontrollü tedarikçi erişimi, yapılandırılmış veri talepleri ve kanıt yükleme veri giriş akışının parçasıdır; böylece manuel takip yükü azalır.",
      reason: "entegredir EN word order",
    },
    {
      key: "cbamPlatform.faq.items.item4.answer",
      after:
        "Evet. Kanıt paketleri, dağınık klasörler yerine ithalatçı, iç ekip veya doğrulayıcı için yapılandırılmış biçimde hazırlanabilir.",
      reason: "EN dash calque",
    },
    {
      key: "regulations.hero.description",
      after:
        "AB ticaretini, üretimini ve tedarik zinciri uyumunu şekillendiren düzenlemeler için yapılandırılmış platform desteği sunuyoruz.",
      reason: "fragment → complete sentence",
    },
    {
      key: "regulations.items.dpp.description",
      after:
        "Sürdürülebilir Ürünler için Ekotasarım Yönetmeliği, yapılandırılmış ürün yaşam döngüsü verisi gerektiren Dijital Ürün Pasaportları getirir. Arvenza RegTech pasaport oluşturma, veri yönetimi ve mevzuata uyumu destekler.",
      reason: "sağlar overclaim",
    },
    {
      key: "regulations.items.csrd.description",
      after:
        "CSRD uyumlu sürdürülebilirlik raporlamasına destek — yapılandırılmış ESG kanıt toplama ve ESRS uyumlu veri yönetimi.",
      reason: "destekleyici platform kapsamı",
    },
    {
      key: "regulations.cta.title",
      after: "Bu düzenlemelere uyumu tek bir düzende yönetmek ister misiniz?",
      reason: "yapılandırılmış uyuma mı",
    },
    {
      key: "platformHub.architecture.title",
      after: "Tüm mevzuat iş akışları için tek çalışma modeli",
      reason: "regülasyon iş akışında calque",
    },
    {
      key: "lumen.outputs.items.item1",
      after: "Aylık ISO 14064-1 karbon ayak izi ve ISO 14046 su ayak izi kayıtları",
      reason: "bare karbon",
    },
    {
      key: "solutionsPage.solutions.lumen.output",
      after: "Aylık ISO 14064-1 karbon ayak izi ve ISO 14046 su ayak izi kayıtları",
      reason: "bare karbon",
    },
    {
      key: "lumen.compliance.items.item1.behaviour",
      after:
        "Kampüs ve yurtlar için aylık karbon ayak izi hesabı; elektrik, yakıt, soğutucu ve ulaşım kategorileriyle.",
      reason: "bare karbon",
    },
    {
      key: "waterEfficiency.architecture.description",
      after:
        "Aquatrack, ortak Arvenza kanıt modelini su verimliliğine taşır: sayaç hiyerarşisi, tüketim kayıtları, 5 Adım Sistemi ve belge hazırlık skoru.",
      reason: "bare su / suya taşır",
    },
    {
      key: "trustCenter.isolation.title",
      after: "Kuruluş bazında veri yalıtımı",
      reason: "Kiracı yalıtımı calque",
    },
    {
      key: "trustCenter.entity.title",
      after: "Arvenza'yı işleten şirket",
      reason: "arkasındaki şirket calque",
    },
    {
      key: "trustCenter.disclosure.title",
      after: "Güvenlik açığı bildirimi",
      reason: "Sorumlu açıklama",
    },
    {
      key: "softwareShared.foundations.items.item6.title",
      after: "İki dilli",
      reason: "Çok Dilli ama yalnız TR/EN",
    },
    {
      key: "resourcesPage.contact.title",
      after: "Bu güncellemeleri kendi ürünlerinize göre almak ister misiniz?",
      reason: "ürünleriniz için mi istiyorsunuz",
    },
    {
      key: "resourcesPage.library.embeddedEmissionsGuide.title",
      after: "Gömülü emisyon hesabı: öncül, elektrik ve Ek IV yöntemleri",
      reason: "prekürsör → öncül if present",
      noop: true,
    },
  ],
  en: [
    {
      key: "footer.offices.digitalCenter.address",
      after: "Üniversite Mah. / Sarıgül Sk.\nNo: 35/1\nAvcılar / İstanbul / Türkiye",
      reason: "address line break",
    },
    {
      key: "home.hero.platformVision",
      after:
        "Arvenza RegTech brings CBAM, PPWR, EUDR, Digital Product Passport and supplier evidence workflows together in one EU sustainability compliance platform.",
      reason: "vision calque",
    },
    {
      key: "home.cta.title",
      after: "Run CBAM compliance\nin one controlled workflow",
      reason: "See… calque → action",
    },
    {
      key: "demo.expectations.items.item2.description",
      after:
        "The full workflow from supplier data to evidence packs is shown in live product context.",
      reason: "end-to-end ban",
    },
    {
      key: "softwareShared.foundations.items.item2.title",
      after: "Continuous audit trail",
      reason: "end-to-end ban",
    },
    {
      key: "resourcesPage.contact.demoCta",
      after: "Book a Demo",
      reason: "CTA rule",
    },
    {
      key: "legalPage.demoLink",
      after: "book a demo",
      reason: "CTA rule",
    },
    {
      key: "demo.formSection.title",
      after: "Book your demo",
      reason: "CTA rule",
    },
    {
      key: "demo.audience.title",
      after: "Who the demo is for",
      reason: "claim tone",
    },
    {
      key: "cbamPlatform.outputs.eyebrow",
      after: "Evidence packs",
      reason: "Deliverables ≈ teslimat",
    },
    {
      key: "solutionsPage.fields.output",
      after: "Evidence pack",
      reason: "Deliverable ban mirror",
    },
    {
      key: "platformModules.shared.outputsEyebrow",
      after: "Evidence packs",
      reason: "Deliverables",
    },
    {
      key: "platformModules.shared.architectureOutputLabel",
      after: "Evidence pack prepared",
      reason: "Deliverable prepared",
    },
    {
      key: "platformModules.shared.compliance.deliverable",
      after: "Evidence pack",
      reason: "Deliverable",
    },
    {
      key: "waterEfficiency.architecture.outputLabel",
      after: "Evidence pack",
      reason: "Deliverable if key exists",
      noop: true,
    },
    {
      key: "home.journey.steps.assess.subtitle",
      after: "Scope & financial exposure",
      reason: "Exposure medical tone",
    },
    {
      key: "home.journey.steps.calculate.outcome",
      after:
        "Calculate product-level embedded emissions, direct/indirect split and indirect emissions from electricity from collected data.",
      reason: "electricity footprint",
    },
    {
      key: "cbamPlatform.workflow.steps.calculate.customer",
      after:
        "Calculate product-level embedded emissions, direct/indirect allocation and indirect emissions from electricity from verified inputs.",
      reason: "electricity footprint + run",
    },
    {
      key: "cbamPlatform.monitoring.ui.metrics.item2.label",
      after: "Declaration-pack readiness",
      reason: "Output readiness → pack",
    },
    {
      key: "companyPage.whyArvenzaNow.strip.item1",
      after: "CBAM Calculation Engine, available now",
      reason: "Ready CBAM… awkward",
      noop: true,
    },
    {
      key: "regulations.items.csrd.description",
      after:
        "Platform support for CSRD-aligned sustainability reporting — structured ESG evidence collection and ESRS-aligned data management.",
      reason: "Supportive platform coverage",
    },
    {
      key: "metadata.regulationsCbam.description",
      after:
        "What CBAM preparation requires: supplier data, traceable embedded-emissions calculation and declaration-ready evidence.",
      reason: "ungrammatical How…requires",
    },
    {
      key: "legal.terms.contact",
      after:
        "Questions about these terms: info@ankasustainability.com",
      reason: "this policy → these terms",
      noop: true,
    },
    {
      key: "waterEfficiency.architecture.description",
      after:
        "Aquatrack applies the shared Arvenza evidence model to water efficiency: meter hierarchy, consumption records, the 5-Step System and certificate readiness scoring.",
      reason: "to water bare",
    },
  ],
  nl: [
    {
      key: "footer.offices.digitalCenter.address",
      after: "Üniversite Mah. / Sarıgül Sk.\nNo: 35/1\nAvcılar / İstanbul / Türkiye",
      reason: "address line break",
    },
    {
      key: "home.hero.platformVision",
      after:
        "Arvenza RegTech brengt CBAM, PPWR, EUDR, Digital Product Passport en leveranciersbewijs-workflows samen in één EU-platform voor duurzaamheidscompliance.",
      reason: "broken Dutch + English mix",
    },
    {
      key: "home.hero.floatCards.evidence.label",
      after: "Aangiftepakket",
      reason: "Declaratie = expense claim",
    },
    {
      key: "home.dashboardPreview.title",
      after: "Aangifteklaar CBAM-workflow",
      reason: "Declaratieklare",
    },
    {
      key: "home.dashboardPreview.trailItems.item4",
      after: "Aangifte-resultaat voorbereid",
      reason: "Declaratie-output",
    },
    {
      key: "home.dashboardPreview.activityItems.item4",
      after: "Aangifteklaar rapport gegenereerd",
      reason: "Declaratieklare",
    },
    {
      key: "home.journey.steps.report.capability",
      after: "Aangifte-export, importeurklaar formaat, briefingpakket voor verificateurs",
      reason: "Declaratie-export + EN mix",
    },
    {
      key: "home.supplierPortal.bullets.item2",
      after: "Dataverzoek-workflows per product en periode",
      reason: "Data request EN",
    },
    {
      key: "home.supplierPortal.bullets.item3",
      after: "Bewijsupload met documentvalidatie",
      reason: "Bewijs upload",
    },
    {
      key: "home.supplierPortal.bullets.item4",
      after: "Volledigheidstracking over alle leveranciersreacties",
      reason: "across EN",
    },
    {
      key: "home.supplierPortal.bullets.item5",
      after: "Zicht op ontbrekende data vóór aangiftedeadlines",
      reason: "Missing-data EN",
    },
    {
      key: "home.evidence.bullets.item3",
      after: "Datakwaliteitsvlaggen en oplossingsworkflow",
      reason: "Data quality flags EN",
    },
    {
      key: "home.evidence.bullets.item5",
      after: "Briefingpakket voor importeur / verificateur",
      reason: "briefing pack EN",
    },
    {
      key: "home.evidence.bullets.item6",
      after: "Assemblage van aangifteklare bewijsdossiers",
      reason: "Declaratieklare",
    },
    {
      key: "nav.platformMenu.featuredDescription",
      after:
        "Leveranciersdata, berekening van ingebedde emissies en aangifteklare CBAM-bewijsdossiers in één workflow.",
      reason: "bewijslast → bewijsdossier",
    },
    {
      key: "cbamPlatform.hero.title",
      after: "Van leveranciersdata tot aangifteklare CBAM-bewijsdossiers",
      reason: "bewijslast",
    },
    {
      key: "cbamPlatform.evidence.eyebrow",
      after: "Aangifteklare bewijsdossiers",
      reason: "Declaratie + bewijslast",
    },
    {
      key: "cbamPlatform.outputs.eyebrow",
      after: "Bewijspakketten",
      reason: "Deliverables",
    },
    {
      key: "cbamPlatform.monitoring.ui.metrics.item2.label",
      after: "Gereedheid aangiftepakket",
      reason: "Outputgereedheid",
    },
    {
      key: "cbamPlatform.workflow.steps.report.platform",
      after: "Aangifte-export, importeurklaar formaat, briefingpakket voor verificateurs",
      reason: "Declaratie + EN",
    },
    {
      key: "cbamPlatform.monitoring.capability",
      after:
        "Compliance-dashboard, gatenoverzicht, deadlinewaarschuwingen, leveranciersstatus-overzicht",
      reason: "gap tracker EN",
      noop: true,
    },
    {
      key: "home.journey.steps.monitor.capability",
      after:
        "Compliance-dashboard, gatenoverzicht, deadlinewaarschuwingen, leveranciersstatus-overzicht",
      reason: "gap tracker EN",
    },
    {
      key: "regulations.items.ppwr.title",
      after: "PPWR — Verordening verpakkingen en verpakkingsafval",
      reason: "German Verpackings typo",
    },
    {
      key: "demo.hero.description",
      after:
        "Ons team neemt u mee langs het volledige traject — van leveranciersdata tot aangifteklare bewijsdossiers — afgestemd op uw organisatie, werkwijze en regelgevingsprioriteiten.",
      reason: "bewijslast",
    },
    {
      key: "demo.preview.steps.step3",
      after: "Aangifteklare bewijsstructuur",
      reason: "Declaratieklare",
    },
    {
      key: "demo.preview.metrics.item3.label",
      after: "Aangifte",
      reason: "Declaratie",
    },
    {
      key: "demo.cta.description",
      after:
        "Kader uw workflow samen op Arvenza — van leveranciersdata tot aangifteklare bewijsdossiers.",
      reason: "bewijslast",
    },
    {
      key: "demo.expectations.items.item2.description",
      after:
        "De volledige workflow van leveranciersdata tot bewijspakketten wordt in live productcontext getoond.",
      reason: "end-to-end",
    },
    {
      key: "footer.brandDescription",
      after:
        "Structureer het traject van leveranciersdata tot aangifteklare CBAM-bewijsdossiers met CBAM Calculation Engine — in één gedisciplineerde digitale workflow.",
      reason: "bewijslast",
    },
    {
      key: "solutionsPage.fields.output",
      after: "Bewijspakket",
      reason: "Deliverable",
    },
    {
      key: "solutionsPage.solutions.cbamWorkflows.approach",
      after:
        "CBAM Calculation Engine structureert leveranciersdataverzameling, berekening van ingebedde emissies, methodologienotities en aangifteklare bewijsdossiers in één gecontroleerde workflow.",
      reason: "bewijslast",
    },
    {
      key: "solutionsPage.solutions.cbamWorkflows.features.item3",
      after: "Aangifteklaar resultaat",
      reason: "Declaratie-klaar output",
    },
    {
      key: "resourcesPage.contact.demoCta",
      after: "Demo plannen",
      reason: "CTA rule",
    },
    {
      key: "legalPage.demoLink",
      after: "een demo plannen",
      reason: "CTA rule",
    },
    {
      key: "demo.formSection.title",
      after: "Plan uw demo",
      reason: "CTA rule",
    },
    {
      key: "demo.audience.title",
      after: "Voor wie is de demo",
      reason: "claim tone",
    },
    {
      key: "metadata.regulations.description",
      after:
        "Regelgevingsdekking voor CBAM, PPWR, EUDR, Digitaal Productpaspoort, leveranciersbewijsbeheer en CSRD/ESRS-ondersteuning.",
      reason: "Regulatory coverage EN",
    },
    {
      key: "metadata.cbamPlatform.title",
      after: "CBAM Calculation Engine | Van leveranciersdata tot aangifteklaar bewijsdossier",
      reason: "bewijslast",
    },
    {
      key: "softwareShared.foundations.items.item2.title",
      after: "Doorlopend auditspoor",
      reason: "Volledige auditspoor grammar + end-to-end",
    },
    {
      key: "home.journey.steps.assess.subtitle",
      after: "Scope en financiële blootstelling",
      reason: "blootstelling medical",
    },
    {
      key: "home.journey.steps.calculate.outcome",
      after:
        "Bereken ingebedde emissies per product, directe/indirecte splitsing en indirecte emissies uit elektriciteit uit verzamelde data.",
      reason: "elektriciteitsfootprint",
    },
    {
      key: "industriesPage.steelAluminium.steps.step3",
      after: "Aangifteklare bewijsdossiers voorbereiden",
      reason: "Declaratie + bewijslast",
      noop: true,
    },
    {
      key: "regulationsCbam.evidence.title",
      after: "Bewijspakketten en aangiftevoorbereiding",
      reason: "declaratievoorbereiding",
    },
    {
      key: "home.expansion.items.supplier.title",
      after: "Leveranciersbewijs",
      reason: "Supplier Evidence EN label",
      noop: true,
    },
    {
      key: "waterEfficiency.architecture.description",
      after:
        "Aquatrack past het gedeelde Arvenza-bewijsmodel toe op waterefficiëntie: meterhiërarchie, verbruiksregistraties, het 5-stappensysteem en een gereedheidsscore voor certificering.",
      reason: "naar water bare",
    },
    {
      key: "lumen.outputs.items.item1",
      after:
        "Maandelijkse ISO 14064-1-koolstofvoetafdruk- en ISO 14046-watervoetafdrukregistraties",
      reason: "bare koolstof",
      noop: true,
    },
  ],
};

/** Array-index fixes that setByPath can't do cleanly */
const ARRAY_FIXES = {
  tr: [
    {
      key: "regulations.items.ppwr.coverage",
      index: 2,
      after: "EPR (genişletilmiş üretici sorumluluğu) takibi",
      reason: "GES ≠ EPR",
    },
  ],
};

function applyArrayFixes(data, locale, report) {
  for (const fix of ARRAY_FIXES[locale] || []) {
    const arr = getByPath(data, fix.key);
    if (!Array.isArray(arr)) {
      report.push({ locale, key: fix.key, status: "missing-array" });
      continue;
    }
    const before = arr[fix.index];
    arr[fix.index] = fix.after;
    report.push({ locale, key: `${fix.key}[${fix.index}]`, status: "ok", before, after: fix.after, reason: fix.reason });
  }
}

/** Safe bulk NL string replacements inside JSON text (then re-parse) */
const NL_BULK = [
  ["CBAM-bewijslast", "CBAM-bewijsdossiers"],
  ["aangifteklare bewijslast", "aangifteklare bewijsdossiers"],
  ["aangifteklare CBAM-bewijslast", "aangifteklare CBAM-bewijsdossiers"],
  ["Declaratieklare", "Aangifteklare"],
  ["declaratieklare", "aangifteklare"],
  ["Declaratie-output", "Aangifte-resultaat"],
  ["Declaratie-export", "Aangifte-export"],
  ["Declaratie-klaar", "Aangifteklaar"],
  ["declaratievoorbereiding", "aangiftevoorbereiding"],
  ["Outputgereedheid", "Gereedheid aangiftepakket"],
  ["\"eyebrow\": \"Deliverables\"", '"eyebrow": "Bewijspakketten"'],
  ["\"output\": \"Deliverable\"", '"output": "Bewijspakket"'],
  ["Data request workflows", "Dataverzoek-workflows"],
  ["Volledigheidstracking across leveranciersresponses", "Volledigheidstracking over alle leveranciersreacties"],
  ["Missing-data zichtbaarheid", "Zicht op ontbrekende data"],
  ["Data quality flags en resolution workflow", "Datakwaliteitsvlaggen en oplossingsworkflow"],
  ["briefing voor verificateurs pack", "briefingpakket voor verificateurs"],
  ["gap tracker, deadline alerts", "gatenoverzicht, deadlinewaarschuwingen"],
  ["end-to-end workflow", "volledige workflow"],
  ["Supplier Evidence", "Leveranciersbewijs"],
  ["supplier evidence workflows", "leveranciersbewijs-workflows"],
];

const EN_BULK = [
  ['"eyebrow": "Deliverables"', '"eyebrow": "Evidence packs"'],
  ['"outputsEyebrow": "Deliverables"', '"outputsEyebrow": "Evidence packs"'],
  ['"output": "Deliverable"', '"output": "Evidence pack"'],
  ['"deliverable": "Deliverable"', '"deliverable": "Evidence pack"'],
  ['"architectureOutputLabel": "Deliverable prepared"', '"architectureOutputLabel": "Evidence pack prepared"'],
  ["end-to-end workflow", "full workflow"],
  ["End-to-end audit trail", "Continuous audit trail"],
  ["electricity footprint", "indirect emissions from electricity"],
];

const TR_BULK = [
  ["uçtan uca iş akışı", "iş akışı"],
  ["Uçtan Uca İzlenebilirlik", "Kaynaktan beyana izlenebilirlik"],
  ["Uçtan Uca Denetim İzi", "Kesintisiz denetim izi"],
  ["elektrik ayak izi", "elektrik kaynaklı dolaylı emisyonlar"],
  ["elektrik ayak izini", "elektrik kaynaklı dolaylı emisyonları"],
  ["tek kontrollü iş akışında", "kontrollü tek bir iş akışında"],
  ["tek kontrollü\niş akışında", "kontrollü tek bir iş akışında"],
  ["tek kontrollü çalışma alanında", "kontrollü tek bir çalışma alanında"],
  ["kanıt dosyası dosyaları", "kanıt paketleri"],
  ["zincir of custody", "gözetim zinciri (chain of custody)"],
  ["GES takibi", "EPR (genişletilmiş üretici sorumluluğu) takibi"],
  ["Tanıtım planlayın", "Demo Planla"],
  ["demo talep edin", "demo planlayın"],
  ["Yerini aldı", "Yenisiyle değiştirildi"],
];

function applyBulk(jsonText, pairs) {
  let out = jsonText;
  let hits = 0;
  for (const [from, to] of pairs) {
    if (!from || from === to) continue;
    const count = out.split(from).length - 1;
    if (count > 0) {
      out = out.split(from).join(to);
      hits += count;
    }
  }
  return { out, hits };
}

function applyPathFixes(data, locale, report) {
  for (const fix of FIXES[locale] || []) {
    if (fix.noop) {
      report.push({ locale, key: fix.key, status: "noop", reason: fix.reason });
      continue;
    }
    const current = getByPath(data, fix.key);
    if (current === undefined) {
      report.push({ locale, key: fix.key, status: "missing", reason: fix.reason });
      continue;
    }
    if (fix.before != null && current !== fix.before) {
      report.push({
        locale,
        key: fix.key,
        status: "drift",
        reason: fix.reason,
        expectedBefore: fix.before,
        actual: current,
      });
    }
    if (current === fix.after) {
      report.push({ locale, key: fix.key, status: "already", reason: fix.reason });
      continue;
    }
    setByPath(data, fix.key, fix.after);
    report.push({
      locale,
      key: fix.key,
      status: "ok",
      before: typeof current === "string" ? current : JSON.stringify(current),
      after: typeof fix.after === "string" ? fix.after : JSON.stringify(fix.after),
      reason: fix.reason,
    });
  }
}

const report = [];
const bulkHits = { tr: 0, en: 0, nl: 0 };

for (const locale of LOCALES) {
  const filePath = path.join(ROOT, "messages", `${locale}.json`);
  let text = fs.readFileSync(filePath, "utf8");

  if (locale === "tr") {
    const r = applyBulk(text, TR_BULK);
    text = r.out;
    bulkHits.tr = r.hits;
  } else if (locale === "en") {
    const r = applyBulk(text, EN_BULK);
    text = r.out;
    bulkHits.en = r.hits;
  } else if (locale === "nl") {
    const r = applyBulk(text, NL_BULK);
    text = r.out;
    bulkHits.nl = r.hits;
  }

  const data = JSON.parse(text);
  applyPathFixes(data, locale, report);
  applyArrayFixes(data, locale, report);

  fs.writeFileSync(filePath, `${JSON.stringify(data, null, 2)}\n`, "utf8");
  JSON.parse(fs.readFileSync(filePath, "utf8")); // validate
}

const ok = report.filter((r) => r.status === "ok");
const missing = report.filter((r) => r.status === "missing" || r.status === "missing-array");
const drift = report.filter((r) => r.status === "drift");

console.log(`Bulk hits — TR:${bulkHits.tr} EN:${bulkHits.en} NL:${bulkHits.nl}`);
console.log(`Path fixes ok:${ok.length} missing:${missing.length} drift:${drift.length}`);
if (missing.length) {
  console.log("Missing keys:");
  for (const m of missing) console.log(`  [${m.locale}] ${m.key}`);
}
if (drift.length) {
  console.log("Drift warnings:");
  for (const d of drift) console.log(`  [${d.locale}] ${d.key}`);
}

// Print before→after table for applied path fixes
console.log("\n--- BEFORE → AFTER ---");
for (const r of ok) {
  const b = (r.before || "").replace(/\n/g, "\\n").slice(0, 90);
  const a = (r.after || "").replace(/\n/g, "\\n").slice(0, 90);
  console.log(`${r.locale} | ${r.key}\n  ${b}\n→ ${a}\n  (${r.reason})\n`);
}
