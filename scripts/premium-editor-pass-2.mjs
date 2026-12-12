/**
 * Premium editor pass 2 — remaining P2/P3/P4 + NL EN-mix.
 * Run: node scripts/premium-editor-pass-2.mjs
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

const FIXES = {
  tr: [
    // Home remaining
    {
      key: "home.calculation.description",
      after:
        "Gömülü emisyonları adım adım izlenebilir biçimde hesaplayın — doğrudan ve dolaylı emisyonlar, elektrik kaynaklı dolaylı emisyonlar ve varsayılan değer karşılaştırmaları aynı metodoloji izinde tutulur.",
    },
    {
      key: "home.calculation.bullets.item2",
      after: "Açık tahsis mantığıyla doğrudan ve dolaylı emisyonlar",
    },
    {
      key: "home.howItWorks.steps.evidence.title",
      after: "Kanıtla",
    },
    {
      key: "home.howItWorks.title",
      after: "Değerlendir → Topla → Hesapla → Kanıtla → Raporla → İzle",
    },
    {
      key: "home.howItWorks.steps.calculate.description",
      after:
        "Gömülü emisyonları metodolojiye uygun ve denetim izi kayıtlı biçimde hesaplayın.",
    },
    {
      key: "home.howItWorks.steps.evidence.description",
      after:
        "Mevzuat belgelerini, doğrulama kayıtlarını ve izlenebilir kanıt zincirlerini tek yerde toplayın.",
    },
    {
      key: "home.regulatoryCoverage.items.eudr.description",
      after: "Özen yükümlülüğü, coğrafi konum ve izlenebilirlik kanıtı yönetimi.",
    },
    {
      key: "home.journey.steps.assess.capability",
      after: "CBAM kapsam eşlemesi, CN/GTİP kod kontrolü, tedarikçi risk özeti",
    },

    // CBAM platform
    {
      key: "cbamPlatform.challenge.items.item3.description",
      after:
        "Tedarikçi beyanları, destekleyici belgeler ve metodoloji notları tek bir inceleme dosyasında toplanmadığında ekipler dosyayı her dönem baştan derlemek zorunda kalır.",
    },
    {
      key: "cbamPlatform.supplier.description",
      after:
        "E-posta trafiği ve dağınık manuel takip yerine rol bazlı tedarikçi erişimi, veri talebi akışları, kanıt yükleme adımları ve tamlık görünürlüğüyle çalışın.",
    },
    {
      key: "cbamPlatform.workflow.steps.assess.platform",
      after: "Kapsam eşlemesi, CN/GTİP kapsam kontrolleri, tedarikçi risk özeti",
    },
    {
      key: "cbamPlatform.workflow.steps.monitor.customer",
      after:
        "Eksik tedarikçileri, zayıf veri kalitesini, yaklaşan dönemleri ve bekleyen aksiyonları beyan riskine dönüşmeden izleyin.",
    },
    {
      key: "cbamPlatform.atlasCompanion.items.item3",
      after: "Ülke, CN kodu, rota ve yıla göre varsayılan değer araması",
    },
    {
      key: "cbamPlatform.monitoring.description",
      after:
        "Veri boşluklarını, yaklaşan dönemleri, tedarikçi durumunu ve aksiyon listelerini beyan dönemine ulaşmadan takip edin.",
    },
    {
      key: "cbamPlatform.monitoring.bullets.item5",
      after: "Uyum ekibi için bekleyen aksiyonlar",
    },
    {
      key: "cbamPlatform.monitoring.ui.alert",
      after: "2 tedarikçi veri girişi bekliyor — beyan son tarihinden önce tamamlanmalı",
    },
    {
      key: "cbamPlatform.outputs.items.item3.description",
      after:
        "İthalatçılar, iç onay ve doğrulayıcı bilgilendirmesi için biçimlendirilmiş kanıt paketleri.",
    },
    {
      key: "cbamPlatform.cta.title",
      after: "CBAM hazırlığını tek bir üründe nasıl yöneteceğinizi görün",
    },
    {
      key: "cbamPlatform.outputs.title",
      after: "Tek bir üründen beyana hazır kanıt paketleri",
    },
    {
      key: "cbamPlatform.supplier.bullets.item4",
      after: "Eksik veriyi beyan son tarihinden önce görün",
    },
    {
      key: "cbamPlatform.supplier.bullets.item5",
      after: "Tüm tedarikçi yanıtlarında tamlık takibi",
    },

    // Regulations / EUDR wording
    {
      key: "regulations.items.eudr.description",
      after:
        "EUDR, işletmecilerin ve tacirlerin ürünlerin ormansızlaşmaya yol açmadığını göstermek için özen yükümlülüğü yerine getirmesini gerektirir. Arvenza RegTech coğrafi konum, risk değerlendirme ve izlenebilirlik kanıtı yönetimini sağlar.",
    },
    {
      key: "regulationsCbam.supplierData.body",
      after:
        "Gömülü emisyon hesabı, tedarikçiye özgü doğru veriye dayanır. Zamanında ve izlenebilir tedarikçi verisi yoksa hesap varsayılan değerlere kayar; maliyet ve denetim riski artar.",
    },

    // Solutions / shared labels
    {
      key: "solutionsPage.fields.capability",
      after: "Ürün",
    },
    {
      key: "solutionsPage.fields.output",
      after: "Kanıt paketi",
    },
    {
      key: "solutionsPage.solutions.cbamWorkflows.poweredBy",
      after: "CBAM Calculation Engine ile çalışır",
    },
    {
      key: "solutionsPage.solutions.cbamWorkflows.output",
      after: "Her raporlama dönemi için denetime hazır CBAM kanıt paketi",
    },
    {
      key: "solutionsPage.solutions.ppwr.workflowSteps.step3",
      after: "Doğrulama kurallarını uygulayın",
    },
    {
      key: "solutionsPage.solutions.ppwr.approach",
      after:
        "Uyumun birimi tek tek ürün değil, ambalaj konfigürasyonudur; bir Teknik Dosya aynı ambalajı kullanan birçok ürünü kapsar. Bileşen bazında geri dönüştürülmüş içerik, madde kısıtlamaları ve geri dönüştürülebilirlik kanıtı toplanır; belge seti revizyon kontrollü hazırlanır.",
    },
    {
      key: "solutionsPage.solutions.eudr.approach",
      after:
        "Mal kabulünden stoka, üretimden lot ve sevkiyata kadar tesis içi gözetim zinciri kütle dengesiyle izlenir. Üretim yerleri nokta, poligon veya çoklu poligon olarak kaydedilir; tarama göstergeleri ve ülke risk sınıflandırması risk gerekçesini destekler. Özen yükümlülüğü beyanı (DDS) taslakları lot ve sevkiyat kayıtlarından üretilir.",
    },
    {
      key: "solutionsPage.solutions.eudr.output",
      after: "Parsel düzeyinde doğrulanmış coğrafi konum kayıtları",
    },
    {
      key: "solutionsPage.solutions.agriClimate.workflowSteps.step4",
      after: "Kredileri tahsis edin",
    },
    {
      key: "solutionsPage.solutions.cbamAtlas.output",
      after: "Yöntem ve yıl bandı kaydıyla satır bazında gömülü emisyon",
    },
    {
      key: "solutionsPage.stats.regulations",
      after: "Düzenleme",
    },

    // Industries
    {
      key: "industriesPage.heroChips.item2",
      after: "Sektöre göre mevzuat yükü",
    },
    {
      key: "industriesPage.heroChips.item3",
      after: "Her sektöre uygun ürün eşleşmesi",
    },
    {
      key: "industriesPage.fields.relevantCapability",
      after: "İlgili ürün",
    },
    {
      key: "industriesPage.fields.sectorSignal",
      after: "Sektöre özgü ihtiyaç",
    },
    {
      key: "industriesPage.sectors.title",
      after: "Dokuz sektör,\ntek kanıt modeli",
    },
    {
      key: "industriesPage.cta.title",
      after: "Arvenza'nın sektörünüzde nasıl çalıştığını görün",
    },
    {
      key: "industriesPage.items.steelAluminium.workflowSteps.step1",
      after: "CN kodlarını ve tesisleri eşleştirin",
    },
    {
      key: "industriesPage.items.automotive.operationalChallenge",
      after:
        "CBAM hazırlığını daha geniş ürün ve tedarikçi dokümantasyon iş akışlarıyla uyumlu hale getirmek",
    },
    {
      key: "industriesPage.items.electronicsBatteries.workflowSteps.step1",
      after: "Bileşen ve ürün kapsamını belirleyin",
    },
    {
      key: "industriesPage.items.electronicsBatteries.operationalChallenge",
      after: "Pasaport gereklilikleri yaygınlaşmadan ürün düzeyi veri yapılarını oluşturmak",
    },
    {
      key: "industriesPage.items.agricultureFood.workflowSteps.step1",
      after: "Üretici ve emtia kapsamını belirleyin",
    },
    {
      key: "industriesPage.items.agricultureFood.workflowSteps.step3",
      after: "Özen yükümlülüğü belgelerini hazırlayın",
    },
    {
      key: "industriesPage.items.importersExporters.workflowSteps.step1",
      after: "CN kodlarını ve ticaret akışlarını belirleyin",
    },
    {
      key: "industriesPage.items.furniture.workflowSteps.step1",
      after: "Ürün ve malzeme kapsamını belirleyin",
    },
    {
      key: "industriesPage.items.paperPulp.operationalChallenge",
      after:
        "Selüloz ve kağıt akışlarında PPWR ambalaj kanıtını EUDR izlenebilirliğiyle uyumlu hale getirmek",
    },
    {
      key: "industriesPage.items.chemicals.operationalChallenge",
      after:
        "Çok tesisli kimya portföyünde gömülü emisyon hesabı ile beyan hazırlığını eş zamanlı yürütmek",
    },
    {
      key: "industriesPage.items.chemicals.workflowSteps.step1",
      after: "CN kodlarını ve tesisleri belirleyin",
    },
    {
      key: "industriesPage.items.packagingFmcg.operationalChallenge",
      after:
        "Gereklilikler devreye girerken ambalaj tedarikçi kanıtını yapılandırmak",
    },
    {
      key: "industriesPage.items.agricultureFood.secondaryCta",
      after: "Agri-Climate Platform'u inceleyin",
    },

    // Company
    {
      key: "companyPage.trust.item1",
      after: "Hollanda'da kayıtlı işletici",
    },
    {
      key: "companyPage.trust.title",
      after: "Güven unsurları",
    },
    {
      key: "companyPage.productContext.kicker",
      after: "Ürün ve işletici",
    },
    {
      key: "companyPage.sections.whyCbamFirst.body",
      after:
        "CBAM; tedarikçi düzeyi veri, gömülü emisyon hesabı, metodoloji iz kaydı ve beyana hazır kanıt paketi için acil bir ihtiyaç oluşturur. Bu nedenle CBAM Calculation Engine, Arvenza portföyünün ilk ve en olgun ürünüdür.",
    },
    {
      key: "companyPage.operatorTeam.title",
      after: "Sahadaki mevzuat uygulama deneyimiyle geliştirildi",
    },
    {
      key: "companyPage.quote.body",
      after:
        "Arvenza'yı yalnızca raporlamayı kolaylaştırmak için değil; mevzuat iş akışlarını daha net, düzenli ve savunulabilir kılmak için geliştiriyoruz.",
    },
    {
      key: "companyPage.whyArvenzaNow.strip.item1",
      after: "Kullanıma hazır CBAM Calculation Engine",
    },
    {
      key: "companyPage.whyArvenzaNow.strip.item3",
      after: "Merkezde CBAM, genişleyen mevzuat portföyü",
    },

    // Resources
    {
      key: "resourcesPage.tool.description",
      after:
        "Bir CN, HS veya GTİP kodunun (AB) 2023/956 sayılı Tüzük Ek I'de listelenen CBAM ürün kapsamında yer alıp almadığını saniyeler içinde kontrol edin; sonuçta sektör bilgisi ve gereken kanıtlara dair yönlendirmeler de yer alır.",
    },
    {
      key: "resourcesPage.tool.points.item3",
      after: "Ön tarama — gümrük sınıflandırmanızla teyit edin",
    },
    {
      key: "resourcesPage.library.items.cbamRegulationBriefing.inside.item1",
      after: "Yükümlülükler, son tarihler ve sertifika işleyişi",
    },
    {
      key: "resourcesPage.library.items.embeddedEmissionsGuide.description",
      after:
        "Doğrudan ve dolaylı gömülü emisyonlar, öncüller ve varsayılan değerlerin bir CBAM hesabında nasıl bir araya geldiği.",
    },
    {
      key: "resourcesPage.library.items.embeddedEmissionsGuide.inside.item1",
      after: "Doğrudan, dolaylı ve öncül emisyonları",
    },
    {
      key: "resourcesPage.updates.items.cbam.nextStep",
      after:
        "2026 kümülatif ithalat kütlesini izleyin, tedarikçilerden doğrulanmış tesis verisi toplayın ve sertifika alımlarını Eylül 2027 son tarihinden önce planlayın. Nihai ürün listesi yayımlandığında aşağı akış ürünlerindeki etkilenme düzeyinizi gözden geçirin.",
    },
    {
      key: "resourcesPage.updates.items.cbam.meaning",
      after:
        "AB dışı tedarikçiler doğrulanmış gerçek emisyon verisi sağlarsa ithalatçı, 2026'da %10 ek oranla artırılmış varsayılan değerleri kullanmak zorunda kalmaz.",
    },
    {
      key: "cnScopeChecker.regulationLabel",
      after: "(AB) 2023/956 sayılı Tüzük Ek I",
    },

    // Legal / trust leftovers
    {
      key: "legal.accessibility.sections.s1.body",
      after:
        "Anka Sustainability B.V., Arvenza RegTech web sitesini mümkün olan her yerde erişilebilir kılmayı hedefler.",
    },
    {
      key: "legal.accessibility.sections.s3.body",
      after:
        "Anlamsal HTML, mümkün olan her yerde yeterli renk kontrastı, klavye gezinilebilirliği, açıklayıcı etiketler ve yakınlaştırma ile metin akışını destekleyen duyarlı düzen.",
    },
    {
      key: "legal.terms.sections.s1.body",
      after:
        "Arvenza RegTech platform hizmetlerini kullanarak, hizmet sağlayıcı Anka Sustainability B.V. ile aranızda bu şartların geçerli olduğunu kabul etmiş olursunuz.",
    },
    {
      key: "trustCenter.hero.facts.item2",
      after: "Veriler AB ve Türkiye veri koruma mevzuatına uygun işlenir.",
    },
    {
      key: "platformHub.expansion.description",
      after:
        "Her Arvenza ürünü, bir düzenlemenin ya da standardın gerçek iş akışına göre tasarlandı. Hangi verinin kimden ve hangi kanıtla alınacağı, hangi kuralın hangi maddeye dayandığı ve hangi kaydın kimin onayıyla kesinleşeceği her üründe açıkça tanımlanır.",
    },

    // Platform modules shared + PPWR/EUDR/DPP/Atlas
    {
      key: "platformModules.shared.capabilitiesEyebrow",
      after: "Özellikler",
    },
    {
      key: "platformModules.shared.architectureBehaviourLabel",
      after: "Platformdaki karşılığı",
    },
    {
      key: "platformModules.shared.outputsEyebrow",
      after: "Kanıt paketleri",
    },
    {
      key: "platformModules.shared.teamGetsTitle",
      after: "Ekibinizin elde ettiği",
    },
    {
      key: "platformModules.ppwr.capabilities.description",
      after:
        "Uyumun birimi tek tek ürün değil, ambalaj konfigürasyonudur; bileşen beyanları kanıtıyla toplanır, belge seti revizyon kontrollü hazırlanır.",
    },
    {
      key: "platformModules.ppwr.workflow.steps.step3.title",
      after: "Doğrulama kurallarını uygulayın",
    },
    {
      key: "platformModules.ppwr.audience.items.item3.title",
      after: "Kalite, ürün uyumu ve mevzuat uyum ekipleri",
    },
    {
      key: "platformModules.dpp.audience.items.item3.title",
      after: "Ürün uyumu ve mevzuat uyum ekipleri",
    },
    {
      key: "platformModules.dpp.why.title",
      after: "Kontrollü yayın akışıyla mevzuata uygun ürün pasaportları",
    },
    {
      key: "metadata.platformModules.eudr.description",
      after:
        "Üretim yeri coğrafi konumundan lot ve sevkiyata kadar EUDR özen yükümlülüğünü kütle dengesi, tarama göstergeleri ve hash zincirli denetim iziyle yönetir.",
    },
    {
      key: "platformModules.eudr.description",
      after:
        "Arvenza EUDR, üretim yeri coğrafi konumundan lot ve sevkiyata kadar özen yükümlülüğünü kütle dengesi, tarama göstergeleri ve hash zincirli denetim iziyle yönetir.",
    },
    {
      key: "platformModules.eudr.capabilities.description",
      after:
        "Mal kabulünden sevkiyata tesis içi gözetim zinciri kütle dengesiyle izlenir; üretim yeri coğrafi konumu ve tarama göstergeleri risk değerlendirmenizi destekler.",
    },
    {
      key: "platformModules.eudr.workflow.steps.step3.description",
      after:
        "Tarama göstergelerini, ülke risk sınıflandırmasını ve altı risk kriterini değerlendirip gerekçenizi kaydedin.",
    },
    {
      key: "platformModules.eudr.outputs.items.item1.title",
      after: "Parsel düzeyinde doğrulanmış coğrafi konum kayıtları",
    },
    {
      key: "platformModules.eudr.architecture.evidenceManaged",
      after: "Özen yükümlülüğü beyanları, parsel kanıtı ve risk taraması dokümantasyonu",
    },
    {
      key: "platformModules.eudr.compliance.rows.item1.deliverable",
      after: "Parsel düzeyinde doğrulanmış coğrafi konum kayıtları",
    },
    {
      key: "platformModules.agriClimate.architecture.description",
      after:
        "Agri-Climate Platform, EUDR Due Diligence ile aynı kanıt modelini ve parsel/coğrafi konum disiplinini kullanır; tedarikçi ve parsel verisi iki modülde de aynı mantıkla yönetilir.",
    },
    {
      key: "platformModules.eudr.architecture.description",
      after:
        "EUDR Due Diligence, Agri-Climate Platform ile aynı kanıt modelini ve parsel/coğrafi konum disiplinini paylaşır; tedarikçi beyanları ve belgeler aynı yapıda toplanır.",
    },
    {
      key: "platformModules.cbamAtlas.solves.items.item1",
      after:
        "Varsayılan değerler ve karşılaştırma değerleri (benchmark) ülkeye, CN koduna, rotaya ve yıl bandına göre değişir; bunları gümrük satırlarında elle eşleştirmek hataya açıktır.",
    },
    {
      key: "platformModules.cbamAtlas.capabilities.items.item7.description",
      after: "Ülke, CN kodu, rota ve yıla göre varsayılan değer araması.",
    },
    {
      key: "platformModules.waterEfficiency.why.description",
      after:
        "Aquatrack, Türkiye'deki sanayi tesislerinin su verimliliği uyumunu tek merkezden yönetir. Tesis eklenirken NACE koduna göre yükümlülükler önizlenir; ana ve alt sayaç hiyerarşisiyle aylık tüketim, spesifik tüketim (m³/ton), kaynak dağılımı ve anomaliler izlenir. 5 Adım Sistemi kanıtla takip edilir; Mavi, Yeşil ve Turkuaz belge seviyelerine hazırlık skoru tesis bazında hesaplanır. Danışmanlık firmaları danışman portalıyla tüm müşteri portföyünü ve yaklaşan son tarihleri tek ekranda görür.",
    },
    {
      key: "solutionsPage.solutions.waterEfficiency.approach",
      after:
        "Aquatrack, Türkiye'deki sanayi tesisleri için su verimliliği uyum merkezidir. NACE koduna göre yükümlülükler önizlenir; ana ve alt sayaç hiyerarşisiyle aylık tüketim, spesifik tüketim (m³/ton) ve anomaliler izlenir. 5 Adım Sistemi kanıtla takip edilir, Mavi, Yeşil ve Turkuaz belge seviyelerine hazırlık skoru tesis bazında hesaplanır. Danışmanlık firmaları için danışman portalı tüm müşteri portföyünü tek ekranda gösterir.",
    },
    {
      key: "metadata.platformModules.agriClimate.description",
      after:
        "Tarım-gıda şirketleri ve değer zincirleri için tedarikçi verisi, parsel ve LMU izlenebilirliği, arazi sektörü envanteri, finansman hazırlığı ve çifte sayım kontrollü kredi tahsisi.",
    },
    {
      key: "metadata.platformModules.agriClimate.title",
      after: "Arvenza Agri-Climate Platform | Arazi Sektörü · Tarım ve İklim",
    },
    {
      key: "platformModules.ppwr.compliance.rows.item2.behaviour",
      after: "Kimyasal içerik beyanları ve kısıtlı madde kontrolleri toplanır.",
    },
    {
      key: "platformModules.shared.compliance.deliverable",
      after: "Kanıt paketi",
    },
    {
      key: "softwareShared.foundations.items.item6.description",
      after: "Türkçe ve İngilizce arayüz seçenekleri.",
    },
  ],

  en: [
    {
      key: "home.hero.signals.workflow.description",
      after: "A repeatable reporting cycle — without last-minute scrambling",
    },
    {
      key: "home.journey.steps.assess.capability",
      after: "CBAM scope mapping, CN/HS code checker, supplier risk overview",
    },
    {
      key: "cbamPlatform.workflow.steps.assess.platform",
      after: "Scope mapping, CN/HS coverage checks, supplier risk overview",
    },
    {
      key: "cbamPlatform.workflow.steps.monitor.platform",
      after:
        "Management dashboard, gap overview, deadline alerts, supplier status overview",
    },
    {
      key: "regulations.items.supplier.description",
      after:
        "Supplier data collection and evidence management across regulations — traceable, validated documentation ready for audit.",
    },
    {
      key: "nav.industriesMenu.items.automotive",
      after: "Automotive supply chains",
    },
    {
      key: "industriesPage.items.automotive.title",
      after: "Automotive supply chains",
    },
    {
      key: "industriesPage.heroChips.item2",
      after: "Regulatory load by sector",
    },
    {
      key: "industriesPage.heroChips.item3",
      after: "Product match per sector",
    },
    {
      key: "industriesPage.fields.relevantCapability",
      after: "Relevant product",
    },
    {
      key: "industriesPage.fields.sectorSignal",
      after: "Sector need",
    },
    {
      key: "industriesPage.sectors.title",
      after: "Nine sectors,\none evidence model",
    },
    {
      key: "industriesPage.cta.title",
      after: "See how Arvenza works in your sector",
    },
    {
      key: "softwareShared.platforms.title",
      after: "A dedicated platform for every regulation",
    },
    {
      key: "companyPage.whyArvenzaNow.strip.item1",
      after: "CBAM Calculation Engine, available now",
    },
    {
      key: "solutionsPage.fields.output",
      after: "Evidence pack",
    },
    {
      key: "solutionsHub.mapping.column.deliverable",
      after: "Evidence pack",
    },
    {
      key: "platformModules.shared.architectureOutputLabel",
      after: "Evidence pack prepared",
    },
    {
      key: "platformModules.shared.outputsEyebrow",
      after: "Evidence packs",
    },
    {
      key: "platformModules.shared.compliance.deliverable",
      after: "Evidence pack",
    },
    {
      key: "home.calculation.description",
      after:
        "Calculate embedded emissions in a step-by-step, traceable way — direct and indirect emissions, indirect emissions from electricity and default-value comparisons kept on the same methodology trail.",
    },
    {
      key: "cbamPlatform.calculation.description",
      after:
        "Model embedded emissions in a step-by-step, traceable way; direct/indirect allocation, indirect emissions from electricity, assumptions and default-value comparisons stay on the same methodology audit trail.",
    },
    {
      key: "industriesPage.items.packagingFmcg.operationalChallenge",
      after:
        "Structure packaging supplier evidence as requirements take effect",
    },
    {
      key: "legal.terms.sections.contact.body",
      after: "Questions about these terms: info@ankasustainability.com",
    },
    {
      key: "softwareShared.foundations.items.item6.title",
      after: "Bilingual interface",
    },
    {
      key: "softwareShared.foundations.items.item6.description",
      after: "Turkish and English interface options.",
    },
  ],

  nl: [
    {
      key: "nav.industriesMenu.items.automotive",
      after: "Automotive toeleveringsketens",
    },
    {
      key: "home.journey.steps.assess.capability",
      after: "CBAM-scopebepaling, CN/HS-codecontrole, leveranciersrisico-overzicht",
    },
    {
      key: "home.calculation.title",
      after: "Beheer CBAM-berekeningen met een methodologisch auditspoor",
    },
    {
      key: "home.evidence.bullets.item2",
      after: "Ondersteunende documenten met versie- en brontracking",
    },
    {
      key: "home.evidence.screenshotAlt",
      after: "CBAM Calculation Engine bewijs- en gereedheidsdashboard",
    },
    {
      key: "cbamPlatform.workflow.steps.assess.platform",
      after: "Scopebepaling, CN/HS-dekkingscontroles, leveranciersrisico-overzicht",
    },
    {
      key: "cbamPlatform.workflow.steps.monitor.platform",
      after:
        "Managementdashboard, gatenoverzicht, deadlinewaarschuwingen, leveranciersstatus-overzicht",
    },
    {
      key: "cbamPlatform.evidence.bullets.item2",
      after: "Ondersteunende documenten met versie- en brontracking",
    },
    {
      key: "cbamPlatform.faq.items.item1.answer",
      after:
        "Nee. Arvenza garandeert geen compliance-uitkomsten. Het platform helpt leveranciersdata, berekeningen en bewijs te structureren voor CBAM-voorbereiding — aangiftebeslissingen blijven bij uw team.",
    },
    {
      key: "regulations.items.supplier.description",
      after:
        "Leveranciersdataverzameling en bewijsbeheer over regelgeving heen — traceerbare, gevalideerde documentatie die klaar is voor audit.",
    },
    {
      key: "solutionsPage.solutions.cbamWorkflows.poweredBy",
      after: "Werkt met CBAM Calculation Engine",
    },
    {
      key: "solutionsPage.solutions.lumen.output",
      after:
        "Maandelijkse dossiers voor ISO 14064-1-koolstofvoetafdruk en ISO 14046-watervoetafdruk",
    },
    {
      key: "industriesPage.fields.relevantCapability",
      after: "Relevant product",
    },
    {
      key: "industriesPage.fields.sectorSignal",
      after: "Sectorspecifieke behoefte",
    },
    {
      key: "industriesPage.heroChips.item2",
      after: "Regelgevingsdruk per sector",
    },
    {
      key: "industriesPage.heroChips.item3",
      after: "Productmatch per sector",
    },
    {
      key: "industriesPage.sectors.title",
      after: "Negen sectoren,\néén bewijsmodel",
    },
    {
      key: "industriesPage.cta.title",
      after: "Zie hoe Arvenza in uw sector werkt",
    },
    {
      key: "industriesPage.items.automotive.title",
      after: "Automotive toeleveringsketens",
    },
    {
      key: "resourcesPage.updates.items.dpp.nextStep",
      after:
        "Ken unieke productidentificatoren toe, structureer gegevens over materiaalsamenstelling en koolstofvoetafdruk en test de registratie in de testomgeving van de Commissie.",
    },
    {
      key: "platformModules.shared.architectureOutputLabel",
      after: "Bewijspakket voorbereid",
    },
    {
      key: "platformModules.shared.outputsEyebrow",
      after: "Bewijspakketten",
    },
    {
      key: "platformModules.shared.compliance.deliverable",
      after: "Bewijspakket",
    },
    {
      key: "platformModules.lumen.outputs.items.item1.title",
      after:
        "Maandelijkse dossiers voor ISO 14064-1-koolstofvoetafdruk en ISO 14046-watervoetafdruk",
    },
    {
      key: "platformModules.lumen.compliance.rows.item1.behaviour",
      after:
        "Maandelijkse berekening van de koolstofvoetafdruk voor campussen en huisvesting, met elektriciteit, brandstof, koudemiddelen en vervoer.",
    },
    {
      key: "softwareShared.platforms.title",
      after: "Een eigen platform voor elke verordening",
    },
    {
      key: "softwareShared.foundations.items.item6.title",
      after: "Tweetalige interface",
    },
    {
      key: "softwareShared.foundations.items.item6.description",
      after: "Turkse en Engelse interface-opties.",
    },
    {
      key: "solutionsPage.fields.output",
      after: "Bewijspakket",
    },
    {
      key: "footer.companyLinks.resources",
      after: "Bronnen",
    },
    {
      key: "nav.resources",
      after: "Bronnen",
    },
  ],
};

const TR_BULK = [
  ["geolokasyonundan", "coğrafi konumundan"],
  ["geolokasyon", "coğrafi konum"],
  ["Geolokasyon", "Coğrafi konum"],
  ["fabrika zinciri", "tesis içi gözetim zinciri"],
  ["ülke kıyaslamasını", "ülke risk sınıflandırmasını"],
  ["ülke kıyaslaması", "ülke risk sınıflandırması"],
  ["Durum tespiti beyanları", "Özen yükümlülüğü beyanları"],
  ["ajans portalıyla", "danışman portalıyla"],
  ["ajans portalı", "danışman portalı"],
  ["düzenleyici işler ekipleri", "mevzuat uyum ekipleri"],
  ["Uyum nesnesi", "Uyumun birimi"],
  ["Kuralları Çalıştırın", "Doğrulama kurallarını uygulayın"],
  ["aksiyon kuyruklarını", "bekleyen aksiyonları"],
  ["aksiyon kuyrukları", "bekleyen aksiyonlar"],
  ["beyan penceresine", "beyan dönemine"],
  ["beyan penceresinden", "beyan son tarihinden"],
  ["beyan penceresi", "beyan dönemi"],
  ["doğrulayıcı brifingi", "doğrulayıcı bilgilendirmesi"],
  ["anahtarlı varsayılan değer", "göre varsayılan değer"],
  ["· yıl anahtarlı", "ve yıla göre"],
  ["CN/GTIP", "CN/GTİP"],
  ["prekürsörler", "öncüller"],
  ["prekürsör", "öncül"],
  ["sertifika mekaniği", "sertifika işleyişi"],
  ["benchmark'lar", "karşılaştırma değerleri (benchmark)"],
  ["benchmark'ları", "karşılaştırma değerlerini (benchmark)"],
  ["kayıtlı çalıştırmalar", "kaydedilen hesaplamalar"],
  ["tarımsal iklim", "tarım ve iklim"],
  ["Tarımsal İklim", "Tarım ve İklim"],
  ["güç verir", "temelidir"],
];

const EN_BULK = [
  ["ad-hoc drift", "last-minute scrambling"],
  ["CN/GTIP", "CN/HS"],
  ["Executive dashboard, gap tracker", "Management dashboard, gap overview"],
  ['"Deliverable"', '"Evidence pack"'],
  ["Deliverables", "Evidence packs"],
  ["electricity footprints", "indirect emissions from electricity"],
  ["electricity footprint", "indirect emissions from electricity"],
];

const NL_BULK = [
  ["bronttracking", "brontracking"],
  ["aangiftbeslissingen", "aangiftebeslissingen"],
  ["methodologisch spoors", "een methodologisch auditspoor"],
  ["Executive dashboard", "Managementdashboard"],
  ["across uw supply chain voor audit readiness", "die klaar is voor audit"],
  ["Relevante capability", "Relevant product"],
  ["Aangedreven door", "Werkt met"],
  ["Automotive Supply Chains", "Automotive toeleveringsketens"],
  ["Voorbereide deliverable", "Bewijspakket voorbereid"],
  ["certificeringsklare deliverables", "certificeringsklare bewijspakketten"],
  ["ISO 14064-1-koolstof", "ISO 14064-1-koolstofvoetafdruk"],
  ["koolstofberekening", "berekening van de koolstofvoetafdruk"],
  ["CO2-voetafdruk", "koolstofvoetafdruk"],
  ["Een dedicated platform", "Een eigen platform"],
  ["agency-portaal", "adviseursportaal"],
  ["assessmentteam", "beoordelingsteam"],
  ["recycled content", "gerecyclede inhoud"],
  ["Data request workflows", "Dataverzoek-workflows"],
  ["scope mapping", "scopebepaling"],
  ["Scope mapping", "Scopebepaling"],
  ["CN/GTIP", "CN/HS"],
];

function applyBulk(text, pairs) {
  let out = text;
  let hits = 0;
  for (const [from, to] of pairs) {
    const n = out.split(from).length - 1;
    if (n > 0) {
      out = out.split(from).join(to);
      hits += n;
    }
  }
  return { out, hits };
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
  } else {
    const r = applyBulk(text, NL_BULK);
    text = r.out;
    bulkHits.nl = r.hits;
  }

  const data = JSON.parse(text);
  for (const fix of FIXES[locale] || []) {
    const current = getByPath(data, fix.key);
    if (current === undefined) {
      report.push({ locale, key: fix.key, status: "missing" });
      continue;
    }
    if (current === fix.after) {
      report.push({ locale, key: fix.key, status: "already" });
      continue;
    }
    setByPath(data, fix.key, fix.after);
    report.push({ locale, key: fix.key, status: "ok" });
  }

  // Fix awkward bulk side-effects for anahtarlı patterns that may have broken
  if (locale === "tr") {
    const atlasWhy = getByPath(data, "platformModules.cbamAtlas.why.description");
    if (typeof atlasWhy === "string" && atlasWhy.includes("göre göre")) {
      setByPath(data, "platformModules.cbamAtlas.why.description", atlasWhy.replace(/göre göre/g, "göre"));
    }
  }

  fs.writeFileSync(filePath, `${JSON.stringify(data, null, 2)}\n`, "utf8");
  JSON.parse(fs.readFileSync(filePath, "utf8"));
}

const ok = report.filter((r) => r.status === "ok").length;
const missing = report.filter((r) => r.status === "missing");
console.log(`Bulk — TR:${bulkHits.tr} EN:${bulkHits.en} NL:${bulkHits.nl}`);
console.log(`Path ok:${ok} missing:${missing.length}`);
for (const m of missing) console.log(`  MISSING [${m.locale}] ${m.key}`);
