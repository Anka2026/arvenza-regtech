#!/usr/bin/env node
/** Phase B copy: merged Solutions page, home storyline, module compliance tables, demo brief (tr/en/nl). */
import { readFileSync, writeFileSync } from "node:fs";

function set(obj, path, value) {
  const keys = path.split(".");
  let node = obj;
  for (const key of keys.slice(0, -1)) {
    if (typeof node[key] !== "object" || node[key] === null) node[key] = {};
    node = node[key];
  }
  node[keys.at(-1)] = value;
}

function rows(list) {
  return Object.fromEntries(
    list.map(([article, behaviour, deliverable], i) => [`item${i + 1}`, { article, behaviour, deliverable }])
  );
}

function mappingRows(list) {
  return Object.fromEntries(
    list.map(([article, behaviour, deliverable], i) => [`row${i + 1}`, { article, behaviour, deliverable }])
  );
}

const COPY = {
  tr: {
    "home.hero.eyebrow": "CBAM · (AB) 2023/956",
    "home.hero.title": "CBAM beyanınızın arkasındaki her rakam, |savunulabilir|.",
    "home.hero.lead":
      "İhracatçılar ve AB'deki alıcıları için tek iş akışı: tedarikçi emisyon verisini toplayın, gömülü emisyonları hesaplayın, denetime hazır CBAM (SKDM) kanıtını hazırlayın.",
    "home.hero.factsAriaLabel": "Temel bilgiler",
    "home.hero.facts": {
      item1: "570+ CN kodu kapsamı",
      item2: "A–I bölümleriyle yıllık beyan hazırlığı",
      item3: "Her sonuçta referans veri anlık görüntüsü ve hash kaydı",
    },
    "home.problem.before": {
      label: "Bugün",
      items: {
        item1: "Her müşteri farklı bir şablon ister; tedarikçi aynı veriyi defalarca hazırlar",
        item2: "Tedarikçiye özgü veri zamanında gelmezse AB varsayılan değerleri devreye girer",
        item3: "Doğrulayıcı her rakamın kaynağını sorar; cevap dağınık dosyalardadır",
        item4: "Hazırlık her dönem son günlere sıkışır",
      },
    },
    "home.problem.after": {
      label: "Arvenza ile",
      items: {
        item1: "Tedarikçi beyanları Taslak → İnceleme → Onay → Kesinleşme akışıyla ilerler",
        item2: "Eksik veri sessizce varsayılana çevrilmez; kodlu uyarıyla sorumluya yönlendirilir",
        item3: "Her sonuçta referans veri anlık görüntüsü ve hash kaydı saklanır",
        item4: "A–I bölümleriyle yıllık beyan hazırlığı tek iş akışında",
      },
    },
    "home.tour": {
      eyebrow: "Ürün turu",
      title: "Topla, hesapla, kanıtla, beyan et",
      description:
        "Tedarikçi verisinin girildiği andan beyan hazırlığına kadar her adım, kim ne zaman neyi değiştirdi bilgisiyle kayda geçer.",
      cta: "CBAM Calculation Engine'i inceleyin",
      steps: {
        collect: {
          title: "Topla",
          description:
            "Tedarikçiler beyanlarını portalda hazırlar; her beyan Taslak → İnceleme → Onay → Kesinleşme akışıyla ilerler, eksik veri kodlu uyarıyla durur.",
        },
        calculate: {
          title: "Hesapla",
          description:
            "Tesis ve proses bazında doğrudan, dolaylı ve toplam SEE; öncüller için gerçek veri, yalnız elektrik ve Ek IV yöntemleri.",
          alt: "CBAM Calculation Engine panosu",
        },
        evidence: {
          title: "Kanıtla",
          description:
            "Her sonuçta referans veri anlık görüntüsü ve hash kaydı saklanır; kritik kayıtlar hash zinciri ve anlık görüntülerle korunur.",
        },
        declare: {
          title: "Beyan et",
          description:
            "A–I bölümleriyle yıllık beyan hazırlığı; kanıt durumu, tedarikçi takibi ve dönem takvimi CBAM Compliance Console'da tek ekranda.",
          alt: "CBAM Compliance Console panosu",
        },
      },
    },
    "home.regulations": {
      eyebrow: "Diğer düzenlemeler",
      title: "Aynı kanıt disiplini, diğer AB düzenlemelerinde",
      description:
        "EUDR, Digital Product Passport ve PPWR için ayrı platformlar — tüm Arvenza ürünleri aynı mühendislik ilkelerine dayanır.",
    },
    "home.cta.checker": "CN kodunuzu kontrol edin",
    "softwareShared.foundations.quote": "Veri sessizce düzeltilmez.",
    solutionsHub: {
      hero: {
        eyebrow: "Çözümler",
        title: "Mevzuat maddesinden |denetime hazır kanıta|",
        lead:
          "CBAM, EUDR, Digital Product Passport ve PPWR için ayrı platformlar; hepsi aynı ilkeye dayanır: veri sessizce düzeltilmez, her karar kayda geçer, her belge sürüm geçmişiyle saklanır.",
        ctaPrimary: "Demo Planla",
        ctaSecondary: "Eşleme tablosuna geçin",
        factsAriaLabel: "Platform ilkeleri",
        visualAlt: "CBAM Calculation Engine ve Digital Product Passport ekranları",
      },
      jump: {
        ariaLabel: "Sayfa bölümleri",
        cbam: "CBAM",
        euRegulations: "AB düzenlemeleri",
        turkiye: "Türkiye",
        principles: "İlkeler",
        mapping: "Eşleme",
      },
      cbam: {
        eyebrow: "CBAM · (AB) 2023/956",
        title: "Hesapla, öngör, yönet",
        description:
          "CBAM döngüsünün üç işi için üç ürün: tedarikçi verisiyle hesaplama, AB varsayılan değerleriyle öngörü ve dönem operasyonu.",
        cta: "Ürünü inceleyin",
        items: {
          cbamCalc: {
            verb: "Hesapla",
            description:
              "Tedarikçi beyanlarından tesis ve proses bazında SEE'ye, A–I bölümleriyle yıllık beyan hazırlığına; her sonuçta referans veri anlık görüntüsü ve hash kaydı.",
          },
          cbamAtlas: {
            verb: "Öngör",
            description:
              "AB varsayılan değerleriyle tekli ve toplu gömülü emisyon hesabı; Yöntem A ve B, 2026–2030 dönem bantları.",
          },
          cbamComplianceConsole: {
            verb: "Yönet",
            description: "Kanıt durumu, tedarikçi takibi ve dönem hazırlığı tek ekranda.",
          },
        },
      },
      regulations: {
        eyebrow: "AB düzenlemeleri",
        title: "EUDR, DPP ve PPWR için ayrı platformlar",
        description:
          "Her platform kendi mevzuat maddelerine göre kurgulanır; denetim izi, sürüm ve onay disiplini tüm ürünlerde aynıdır.",
        cta: "Platformu inceleyin",
        cards: {
          eudr: { code: "EUDR", ref: "(AB) 2023/1115" },
          dpp: { code: "DPP", ref: "Batarya (AB) 2023/1542 · ESPR (AB) 2024/1781" },
          ppwr: { code: "PPWR", ref: "(AB) 2025/40" },
        },
      },
      turkiye: {
        eyebrow: "Türkiye",
        title: "Türkiye'ye özel programlar",
        description: "Tarım-iklim programları, üniversiteler ve sanayi tesisleri için uzman platformlar.",
        cta: "İnceleyin",
      },
      mapping: {
        eyebrow: "Eşleme tablosu",
        title: "Mevzuat maddesi, platform davranışı, teslimat",
        description: "Her satır, ilgili ürün sayfasında yayımlanan özelliklere dayanır.",
        caption: "Düzenleme, madde, platform davranışı, teslimat ve ürün eşlemesi",
        columns: {
          regulation: "Düzenleme",
          article: "Madde",
          behaviour: "Platform davranışı",
          deliverable: "Teslimat",
          product: "Ürün",
        },
        groups: {
          cbam: { name: "CBAM", ref: "(AB) 2023/956" },
          eudr: { name: "EUDR", ref: "(AB) 2023/1115" },
          battery: { name: "Batarya", ref: "(AB) 2023/1542" },
          espr: { name: "ESPR", ref: "(AB) 2024/1781" },
          ppwr: { name: "PPWR", ref: "(AB) 2025/40" },
        },
        rows: mappingRows([
          [
            "Ek IV — gömülü emisyon yöntemleri",
            "Öncüller için gerçek veri, yalnız elektrik ve Ek IV yöntemleri; tesis ve proses bazında doğrudan, dolaylı ve toplam SEE.",
            "Tesis ve proses bazında SEE sonuçları",
          ],
          [
            "Yıllık CBAM beyanı",
            "A–I bölümleriyle beyan hazırlığı; her sonuçta referans veri anlık görüntüsü ve hash kaydı.",
            "Beyana hazır, izlenebilir CBAM kanıtı",
          ],
          [
            "AB varsayılan değerleri",
            "Ülke · CN kodu · rota · yıl anahtarlı arama; Yöntem A ve B ayrı uygulanır; 2026–2027 ve 2028–2030 dönem bantları.",
            "Yöntemi ve dönemi kayıtlı gömülü emisyon sonuçları",
          ],
          [
            "Geolokasyon ve 31.12.2020 kesim tarihi",
            "4 hektar kuralına göre nokta veya poligon; JRC GFC2020 v4 ve Whisp göstergeleri inceleme için işaret üretir, otomatik hüküm vermez.",
            "Parsel düzeyinde doğrulanmış geolokasyon kayıtları",
          ],
          [
            "Ek II / Ek III — özen yükümlülüğü beyanı",
            "(AB) 2025/1093 ülke sınıflandırması ve altı risk kriteri her değerlendirmede gerekçesiyle kayda geçer.",
            "DDS taslakları, GeoJSON ve kanıt arşivi",
          ],
          [
            "Madde 7, 8, 13 · Ek XIII",
            "Karbon ayak izi, geri dönüştürülmüş içerik, QR ve Ek XIII alanları tek veri modelinde; alan bazında dört erişim sınıfı.",
            "QR ile erişilen, yayına hazır batarya pasaportu",
          ],
          [
            "Sektör bazlı pasaport verisi",
            "Tekstil, metal, elektronik, inşaat, çimento, mobilya, lastik, boya ve ambalaj için hazır alan setleri; dört göz onayı.",
            "Onay ve sürüm geçmişiyle dijital ürün pasaportu",
          ],
          [
            "Madde 5 — kısıtlı maddeler",
            "Ağır metal sınırları, PFAS ve endişe verici maddeler bileşen düzeyinde, kanıt dosyalarıyla izlenir.",
            "Kanıta bağlı bileşen beyanları",
          ],
          [
            "Ek VII Modül A — uygunluk değerlendirmesi",
            "17 doğrulama kuralı her seti Hazır, Kısmi veya Eksik olarak sınıflandırır; R00 → R01 revizyon kontrolü.",
            "İki dilli Teknik Dosya ve AB Uygunluk Beyanı, Word ve PDF",
          ],
        ]),
      },
      cta: {
        title: "Uyum programınızı ekibimizle görüşün",
        description: "30 dakikalık oturumda kapsamınızı, mevcut verinizi ve ilgili ürünleri birlikte ele alalım.",
        primary: "Demo Planla",
        secondary: "CN kodunuzu kontrol edin",
      },
    },
    "nav.solutionsMenu.groups": { cbam: "CBAM", eu: "AB düzenlemeleri", turkiye: "Türkiye" },
    "nav.solutionsMenu.allCta": "Tüm çözümler",
    "footer.columns.platform": "Çözümler",
    "footer.platformLinks.overview": "Tüm çözümler",
    "trustCenter.cta.secondary": "Çözümleri inceleyin",
    "metadata.solutions": {
      title: "Arvenza RegTech Çözümleri | CBAM, EUDR, DPP ve PPWR",
      description:
        "Mevzuat maddesinden denetime hazır kanıta: CBAM Calculation Engine, CBAM Atlas, CBAM Compliance Console, EUDR, Digital Product Passport ve PPWR platformları.",
    },
    "platformModules.shared.backToSolutions": "Çözümlere dön",
    "platformModules.shared.allSolutions": "Tüm çözümler",
    "platformModules.shared.audienceOutputsEyebrow": "Kullanıcılar ve teslimatlar",
    "platformModules.shared.audienceOutputsTitle": "Kimler kullanır, ne elde eder",
    "platformModules.shared.compliance": {
      eyebrow: "Mevzuat eşlemesi",
      article: "Madde",
      behaviour: "Platform davranışı",
      deliverable: "Teslimat",
    },
    "platformModules.eudr.compliance": {
      title: "Hangi maddeyi nasıl karşılar",
      rows: rows([
        [
          "Geolokasyon — 4 hektar kuralı",
          "Üretim yerleri nokta, poligon veya çoklu poligon olarak kaydedilir; geometri hataları işaretlenir.",
          "Parsel düzeyinde doğrulanmış geolokasyon kayıtları",
        ],
        [
          "31 Aralık 2020 kesim tarihi",
          "JRC GFC2020 v4 ve Whisp göstergeleri inceleme için işaret üretir; otomatik hüküm vermez.",
          "İnceleme için işaretlenmiş parseller",
        ],
        [
          "Ülke kıyaslaması — (AB) 2025/1093",
          "Ülke sınıflandırması ve altı risk kriteri her değerlendirmede gerekçesiyle kayda geçer.",
          "Gerekçeli risk değerlendirme kayıtları",
        ],
        [
          "Ek II / Ek III — özen yükümlülüğü beyanı",
          "Beyan paketi, GeoJSON ve kanıt arşivi Ek II/III'e göre hazırlanır.",
          "DDS taslakları ve yetkili makam taleplerine hazır kanıt arşivi",
        ],
        [
          "Tedarik zinciri izlenebilirliği",
          "Mal kabul, stok, üretim, lot ve sevkiyat adımları kütle dengesiyle bağlanır.",
          "Kütle dengeli lot ve sevkiyat izlenebilirliği",
        ],
      ]),
    },
    "platformModules.dpp.compliance": {
      title: "Hangi maddeyi nasıl karşılar",
      rows: rows([
        [
          "Batarya Madde 7 ve 8",
          "Karbon ayak izi ve geri dönüştürülmüş içerik alanları tek veri modelinde tutulur.",
          "Tek veri modelinde batarya pasaport alanları",
        ],
        [
          "Batarya Madde 13 — QR",
          "Yayımlanan pasaport, erişim sınıfına göre filtrelenmiş herkese açık sayfada QR ile açılır.",
          "QR ile erişilen, yayına hazır dijital ürün pasaportları",
        ],
        [
          "Batarya Ek XIII — erişim",
          "Her alan Herkese açık, Meşru menfaat, Yetkili makam veya Dahili olarak sınıflandırılır.",
          "Alan bazında erişim kontrollü veri seti",
        ],
        [
          "ESPR (AB) 2024/1781",
          "Tekstil, metal, elektronik, inşaat, çimento, mobilya, lastik, boya ve ambalaj için hazır alan setleri.",
          "Sektöre göre yapılandırılmış pasaport verisi",
        ],
        [
          "Yayın ve sürüm kontrolü",
          "Dört göz onayı; her yayın anlık görüntüyle saklanır, kaynak veri değiştiğinde etkilenen pasaportlar işaretlenir.",
          "Onay ve sürüm geçmişiyle eksiksiz denetim izi",
        ],
      ]),
    },
    "platformModules.ppwr.compliance": {
      title: "Hangi maddeyi nasıl karşılar",
      rows: rows([
        [
          "Madde 5 — kısıtlı maddeler",
          "Ağır metal sınırları, PFAS ve endişe verici maddeler bileşen düzeyinde izlenir.",
          "Kanıta bağlı bileşen beyanları",
        ],
        [
          "Geri dönüştürülmüş içerik ve madde beyanları",
          "Geri dönüştürülmüş içerik yüzdesi, REACH/SVHC ve PFAS test sonuçları bileşen bazında kanıt dosyalarıyla toplanır.",
          "Kanıt dosyalı tedarikçi beyanları",
        ],
        [
          "Ek VII Modül A — uygunluk değerlendirmesi",
          "Teknik Dosya, AB Uygunluk Beyanı, etiket ve sevkiyat beyanı iki dilde hazırlanır.",
          "İki dilli Teknik Dosya ve AB Uygunluk Beyanı, Word ve PDF",
        ],
        [
          "Hazırlık doğrulaması",
          "17 doğrulama kuralı her seti Hazır, Kısmi veya Eksik olarak sınıflandırır; R00, R01 revizyonları gerekçesiyle saklanır.",
          "Eksik kanıtı gösteren hazırlık sınıflandırması",
        ],
        [
          "Genişletilmiş üretici sorumluluğu (EPR)",
          "Kayıtlar ülke bazında Taslak, Gönderildi, Kabul veya Eksik durumuyla izlenir.",
          "Ülke bazında EPR durum görünümü",
        ],
      ]),
    },
    "platformModules.cbamAtlas.compliance": {
      title: "Hangi gerekliliği nasıl karşılar",
      articleLabel: "Gereklilik",
      rows: rows([
        [
          "AB varsayılan değerleri",
          "Her değer ülke · CN kodu · rota · yıl anahtarıyla aranır; eşleşmeyen satırlar açıkça işaretlenir.",
          "Kullanılan varsayılan değeriyle kayıtlı sonuç",
        ],
        [
          "Hesaplama yöntemi",
          "Yöntem A ve Yöntem B ayrı uygulanır; her sonuçta kullanılan yöntem kayıtlıdır.",
          "Satır bazında, yöntemi ve dönemi kayıtlı gömülü emisyon sonuçları",
        ],
        [
          "Dönem bantları",
          "2026–2027 ve 2028–2030 değerleri hesaplama yılına göre otomatik seçilir.",
          "Sektör ve CN koduna göre portföy toplamları",
        ],
        [
          "İzlenebilirlik",
          "Her hesap kuruluşunuz adına saklanır; referans tablolar kaynak çalışma kitabından denetlenebilir biçimde içe aktarılır.",
          "Kuruluş bazında izlenebilir hesaplama geçmişi",
        ],
      ]),
    },
    "platformModules.cbamComplianceConsole.compliance": {
      title: "Hangi gerekliliği nasıl karşılar",
      articleLabel: "Gereklilik",
      rows: rows([
        [
          "Tedarikçi verisinin takibi",
          "Dönem ve tedarikçi bazında iletişim, yanıt ve açık veri talepleri izlenir.",
          "Takip eylem kuyruğu",
        ],
        [
          "Kanıt tamlığı",
          "Gönderim kalitesi, tamlık işaretleme ve eksik kanıtlar döngüler genelinde izlenir.",
          "Kanıt tamlığı panosu",
        ],
        [
          "Raporlama dönemi takvimi",
          "Raporlama dönemi kilometre taşları ve beyan penceresi hazırlık takvimi görünür.",
          "Dönem bazlı hazırlık görünümü",
        ],
        [
          "Eksik veri",
          "Boşluklar, hesaplama incelemesini veya beyan hazırlığını engellemeden önce vurgulanır.",
          "Hesaplama incelemesi öncesi devredilebilir hazırlık özeti",
        ],
      ]),
    },
    "platformModules.agriClimate.compliance": {
      title: "Hangi gerekliliği nasıl karşılar",
      articleLabel: "Gereklilik",
      rows: rows([
        [
          "Saha düzeyinde izlenebilirlik",
          "Parsel sınırları, coğrafi bilgiler ve arazi yönetim birimleri (LMU) tek kayıtta eşleşir.",
          "Parsel ve LMU bazında izlenebilir saha kayıtları",
        ],
        [
          "Emisyon ve uzaklaştırma ayrımı",
          "Emisyonlar ve uzaklaştırmalar ayrı hesaplanır, sezon ve parsel bazında izlenir.",
          "Emisyon ve uzaklaştırmaları ayrı gösteren arazi sektörü envanteri",
        ],
        [
          "Çifte sayımın önlenmesi",
          "Aynı uzaklaştırmanın ikinci kez tahsis edilmesi sistem tarafından engellenir.",
          "Çifte sayım kontrolünden geçmiş kredi tahsis kayıtları",
        ],
        [
          "Program kriterleri",
          "Eksik veri ve kanıt program kriterlerine göre görünür; hazırlık skoru hesaplanır.",
          "Program kriterlerine göre finansman hazırlığı skoru",
        ],
      ]),
    },
    "platformModules.lumen.compliance": {
      title: "Hangi gerekliliği nasıl karşılar",
      articleLabel: "Standart",
      rows: rows([
        [
          "ISO 14064-1",
          "Kampüs ve yurtlar için aylık karbon hesabı; elektrik, yakıt, soğutucu ve ulaşım kategorileriyle.",
          "Aylık karbon ayak izi kayıtları",
        ],
        [
          "ISO 14046",
          "Su ayak izi hesabı; atık su KOİ, BOİ ve AKM değerleri SKKY sınırlarıyla karşılaştırılır.",
          "Su ayak izi kayıtları",
        ],
        [
          "THE Impact Rankings",
          "Kurumsal faaliyetler SDG ve alt hedef bazında kaydedilir.",
          "SDG ve alt hedef bazında düzenlenmiş kanıt havuzu",
        ],
        [
          "KİDR",
          "Birimler katkılarını girer, kurumsal metni kalite komisyonu yazar; birim katkıları gizli kalır.",
          "Birim katkılarından hazırlanan KİDR taslağı",
        ],
      ]),
    },
    "platformModules.waterEfficiency.compliance": {
      title: "Hangi gerekliliği nasıl karşılar",
      articleLabel: "Gereklilik",
      rows: rows([
        [
          "NACE koduna göre yükümlülükler",
          "Tesis eklenirken su denetimi, verimlilik planı ve raporlama sıklığı önizlenir.",
          "Tesis bazında NACE yükümlülük önizlemesi",
        ],
        [
          "Tüketim izleme",
          "Ana ve alt sayaçlarla tüketim kaynak bazında izlenir; m³/ton göstergesi hedefle karşılaştırılır.",
          "Sayaç ve kaynak bazında aylık su tüketimi kayıtları",
        ],
        [
          "5 Adım Sistemi",
          "Ekip görevlendirmeden eğitim ve materyale kadar her adım kanıtla takip edilir.",
          "Kanıtlarıyla tamamlanan 5 Adım Sistemi",
        ],
        [
          "Mavi, Yeşil ve Turkuaz belge",
          "Belge seviyelerine göre eksik kalemler ve hazırlık oranı tesis bazında hesaplanır.",
          "Hazırlık skoru ve eksik kalem listesi",
        ],
      ]),
    },
    "demo.expectations.meta.duration.value": "30 dk",
    "demo.brief": {
      eyebrow: "Demo",
      title: "Oturum nasıl ilerler",
      duration: { label: "Süre" },
      agenda: { label: "Gündem" },
      attendees: {
        label: "Kimler katılmalı",
        items: {
          item1: "CBAM raporlamasını hazırlayan uyum ekibi",
          item2: "Tedarikçi verisini toplayan operasyon veya satın alma ekibi",
          item3: "Sürdürülebilirlik ya da uyum yöneticisi",
        },
      },
      data: { label: "Verileriniz nasıl korunur", cta: "Güven Merkezi'ni inceleyin" },
    },
  },

  en: {
    "home.hero.eyebrow": "CBAM · (EU) 2023/956",
    "home.hero.title": "Every figure behind your CBAM declaration, |defensible|.",
    "home.hero.lead":
      "For EU importers and their non-EU suppliers: collect supplier emissions data, calculate embedded emissions and prepare audit-ready CBAM evidence — in one workflow.",
    "home.hero.factsAriaLabel": "Key facts",
    "home.hero.facts": {
      item1: "570+ CN codes covered",
      item2: "Annual declaration preparation across sections A–I",
      item3: "Reference data snapshot and hash stored with every result",
    },
    "home.problem.before": {
      label: "Today",
      items: {
        item1: "Every customer asks for a different template, so suppliers prepare the same data again and again",
        item2: "If supplier-specific data does not arrive in time, EU default values apply",
        item3: "The verifier asks where every figure comes from — and the answer sits in scattered files",
        item4: "Preparation is squeezed into the final days of every period",
      },
    },
    "home.problem.after": {
      label: "With Arvenza",
      items: {
        item1: "Supplier declarations move through Draft → Review → Approved → Finalised",
        item2: "Missing data is never silently replaced by a default; a coded message routes it to the owner",
        item3: "A reference data snapshot and hash are stored with every result",
        item4: "Annual declaration preparation across sections A–I in one workflow",
      },
    },
    "home.tour": {
      eyebrow: "Product tour",
      title: "Collect, calculate, evidence, declare",
      description:
        "From the moment supplier data comes in to declaration preparation, every step is recorded with who changed what, and when.",
      cta: "Explore CBAM Calculation Engine",
      steps: {
        collect: {
          title: "Collect",
          description:
            "Suppliers prepare their declarations in the portal; each one moves through Draft → Review → Approved → Finalised, and missing data stops with a coded message.",
        },
        calculate: {
          title: "Calculate",
          description:
            "Direct, indirect and total SEE per installation and process; actual, electricity-only and Annex IV methods for precursors.",
          alt: "CBAM Calculation Engine dashboard",
        },
        evidence: {
          title: "Evidence",
          description:
            "A reference data snapshot and hash are stored with every result; critical records are protected by hash chains and snapshots.",
        },
        declare: {
          title: "Declare",
          description:
            "Annual declaration preparation across sections A–I; evidence status, supplier follow-up and the period calendar in one view in CBAM Compliance Console.",
          alt: "CBAM Compliance Console dashboard",
        },
      },
    },
    "home.regulations": {
      eyebrow: "Other regulations",
      title: "The same evidence discipline across other EU regulations",
      description:
        "Dedicated platforms for EUDR, Digital Product Passport and PPWR — every Arvenza product rests on the same engineering principles.",
    },
    "home.cta.checker": "Check your CN code",
    "softwareShared.foundations.quote": "Data is never silently corrected.",
    solutionsHub: {
      hero: {
        eyebrow: "Solutions",
        title: "From regulatory article to |audit-ready evidence|",
        lead:
          "Dedicated platforms for CBAM, EUDR, Digital Product Passport and PPWR, all built on one principle: data is never silently corrected, every decision is recorded, and every document keeps its version history.",
        ctaPrimary: "Book a Demo",
        ctaSecondary: "See the mapping table",
        factsAriaLabel: "Platform principles",
        visualAlt: "CBAM Calculation Engine and Digital Product Passport screens",
      },
      jump: {
        ariaLabel: "Page sections",
        cbam: "CBAM",
        euRegulations: "EU regulations",
        turkiye: "Türkiye",
        principles: "Principles",
        mapping: "Mapping",
      },
      cbam: {
        eyebrow: "CBAM · (EU) 2023/956",
        title: "Calculate, anticipate, manage",
        description:
          "Three products for the three jobs in the CBAM cycle: calculation with supplier data, anticipation with EU default values, and running the reporting period.",
        cta: "Explore the product",
        items: {
          cbamCalc: {
            verb: "Calculate",
            description:
              "From supplier declarations to SEE per installation and process, and annual declaration preparation across sections A–I — with a reference data snapshot and hash on every result.",
          },
          cbamAtlas: {
            verb: "Anticipate",
            description:
              "Single and bulk embedded emissions calculation with EU default values; Methods A and B, 2026–2030 period bands.",
          },
          cbamComplianceConsole: {
            verb: "Manage",
            description: "Evidence status, supplier follow-up and period readiness in one view.",
          },
        },
      },
      regulations: {
        eyebrow: "EU regulations",
        title: "Dedicated platforms for EUDR, DPP and PPWR",
        description:
          "Each platform is built around its own regulatory articles; audit trail, versioning and approval discipline are the same across every product.",
        cta: "Explore the platform",
        cards: {
          eudr: { code: "EUDR", ref: "(EU) 2023/1115" },
          dpp: { code: "DPP", ref: "Battery (EU) 2023/1542 · ESPR (EU) 2024/1781" },
          ppwr: { code: "PPWR", ref: "(EU) 2025/40" },
        },
      },
      turkiye: {
        eyebrow: "Türkiye",
        title: "Programmes for Türkiye",
        description:
          "Specialist platforms for agricultural climate programmes, universities and industrial facilities in Türkiye.",
        cta: "Explore",
      },
      mapping: {
        eyebrow: "Mapping table",
        title: "Regulatory article, platform behaviour, deliverable",
        description: "Every row rests on capabilities published on the corresponding product page.",
        caption: "Mapping of regulation, article, platform behaviour, deliverable and product",
        columns: {
          regulation: "Regulation",
          article: "Article",
          behaviour: "Platform behaviour",
          deliverable: "Deliverable",
          product: "Product",
        },
        groups: {
          cbam: { name: "CBAM", ref: "(EU) 2023/956" },
          eudr: { name: "EUDR", ref: "(EU) 2023/1115" },
          battery: { name: "Battery", ref: "(EU) 2023/1542" },
          espr: { name: "ESPR", ref: "(EU) 2024/1781" },
          ppwr: { name: "PPWR", ref: "(EU) 2025/40" },
        },
        rows: mappingRows([
          [
            "Annex IV — embedded emissions methods",
            "Actual, electricity-only and Annex IV methods for precursors; direct, indirect and total SEE per installation and process.",
            "SEE results per installation and process",
          ],
          [
            "Annual CBAM declaration",
            "Declaration preparation across sections A–I; a reference data snapshot and hash with every result.",
            "Declaration-ready, traceable CBAM evidence",
          ],
          [
            "EU default values",
            "Keyed lookup by country · CN code · route · year; Methods A and B applied separately; 2026–2027 and 2028–2030 period bands.",
            "Embedded emissions with method and period recorded",
          ],
          [
            "Geolocation and the 31.12.2020 cut-off",
            "Points or polygons under the 4-hectare rule; JRC GFC2020 v4 and Whisp indicators raise flags for review — never an automatic verdict.",
            "Verified geolocation records at plot level",
          ],
          [
            "Annex II / Annex III — due diligence statement",
            "(EU) 2025/1093 country classification and six risk criteria recorded with a rationale in every assessment.",
            "DDS drafts, GeoJSON and evidence archive",
          ],
          [
            "Articles 7, 8, 13 · Annex XIII",
            "Carbon footprint, recycled content, QR and Annex XIII fields in one data model; four access classes per field.",
            "Publish-ready battery passport accessible via QR",
          ],
          [
            "Sector-specific passport data",
            "Ready field sets for textiles, metals, electronics, construction, cement, furniture, tyres, paints and packaging; four-eyes approval.",
            "Digital product passport with approval and version history",
          ],
          [
            "Article 5 — restricted substances",
            "Heavy metal limits, PFAS and substances of concern tracked at component level with evidence files.",
            "Component declarations linked to evidence",
          ],
          [
            "Annex VII Module A — conformity assessment",
            "17 validation rules classify every set as Ready, Partial or Gap; R00 → R01 revision control.",
            "Bilingual Technical File and EU Declaration of Conformity, Word and PDF",
          ],
        ]),
      },
      cta: {
        title: "Discuss your compliance programme with our team",
        description: "In a 30-minute session we walk through your scope, your current data and the products that apply.",
        primary: "Book a Demo",
        secondary: "Check your CN code",
      },
    },
    "nav.solutionsMenu.groups": { cbam: "CBAM", eu: "EU regulations", turkiye: "Türkiye" },
    "nav.solutionsMenu.allCta": "All solutions",
    "footer.columns.platform": "Solutions",
    "footer.platformLinks.overview": "All solutions",
    "trustCenter.cta.secondary": "Explore solutions",
    "metadata.solutions": {
      title: "Arvenza RegTech Solutions | CBAM, EUDR, DPP and PPWR",
      description:
        "From regulatory article to audit-ready evidence: CBAM Calculation Engine, CBAM Atlas, CBAM Compliance Console, EUDR, Digital Product Passport and PPWR platforms.",
    },
    "platformModules.shared.backToSolutions": "Back to solutions",
    "platformModules.shared.allSolutions": "All solutions",
    "platformModules.shared.audienceOutputsEyebrow": "Users and deliverables",
    "platformModules.shared.audienceOutputsTitle": "Who uses it and what they get",
    "platformModules.shared.compliance": {
      eyebrow: "Regulatory mapping",
      article: "Article",
      behaviour: "Platform behaviour",
      deliverable: "Deliverable",
    },
    "platformModules.eudr.compliance": {
      title: "How it meets each article",
      rows: rows([
        [
          "Geolocation — 4-hectare rule",
          "Places of production are recorded as points, polygons or multipolygons, and geometry errors are flagged.",
          "Verified geolocation records at plot level",
        ],
        [
          "31 December 2020 cut-off",
          "JRC GFC2020 v4 and Whisp indicators raise flags for review — never an automatic verdict.",
          "Plots flagged for review",
        ],
        [
          "Country benchmarking — (EU) 2025/1093",
          "Country classification and six risk criteria are recorded with a rationale in every assessment.",
          "Risk assessment records with documented rationale",
        ],
        [
          "Annex II / Annex III — due diligence statement",
          "A statement pack, GeoJSON and evidence archive are prepared per Annex II/III.",
          "DDS drafts and an evidence archive ready for competent authority requests",
        ],
        [
          "Supply chain traceability",
          "Goods receipt, stock, production, lot and shipment are linked by mass balance.",
          "Mass-balanced lot and shipment traceability",
        ],
      ]),
    },
    "platformModules.dpp.compliance": {
      title: "How it meets each article",
      rows: rows([
        [
          "Battery Articles 7 and 8",
          "Carbon footprint and recycled content fields are held in one data model.",
          "Battery passport fields in one data model",
        ],
        [
          "Battery Article 13 — QR",
          "A published passport opens via QR on a public page filtered by access class.",
          "Publish-ready digital product passports accessible via QR",
        ],
        [
          "Battery Annex XIII — access",
          "Every field is classified as Public, Legitimate interest, Authority or Internal.",
          "A data set with access control per field",
        ],
        [
          "ESPR (EU) 2024/1781",
          "Ready field sets for textiles, metals, electronics, construction, cement, furniture, tyres, paints and packaging.",
          "Passport data structured by sector",
        ],
        [
          "Publication and version control",
          "Four-eyes approval; every publication is kept as a snapshot, and affected passports are flagged when source data changes.",
          "A complete audit trail with approval and version history",
        ],
      ]),
    },
    "platformModules.ppwr.compliance": {
      title: "How it meets each article",
      rows: rows([
        [
          "Article 5 — restricted substances",
          "Heavy metal limits, PFAS and substances of concern are tracked at component level.",
          "Component declarations linked to evidence",
        ],
        [
          "Recycled content and substance declarations",
          "Recycled content percentage, REACH/SVHC and PFAS test results are collected per component with evidence files.",
          "Supplier declarations with evidence files",
        ],
        [
          "Annex VII Module A — conformity assessment",
          "Technical File, EU Declaration of Conformity, label and shipment statement are prepared in two languages.",
          "Bilingual Technical File and EU Declaration of Conformity, Word and PDF",
        ],
        [
          "Readiness validation",
          "17 validation rules classify every set as Ready, Partial or Gap; R00 and R01 revisions are kept with the reason for change.",
          "Readiness classification showing missing evidence",
        ],
        [
          "Extended producer responsibility (EPR)",
          "Records are tracked per country with Draft, Submitted, Accepted or Gap status.",
          "EPR status per country at a glance",
        ],
      ]),
    },
    "platformModules.cbamAtlas.compliance": {
      title: "How it meets each requirement",
      articleLabel: "Requirement",
      rows: rows([
        [
          "EU default values",
          "Every value is found by country · CN code · route · year; unmatched rows are clearly flagged.",
          "Results recorded with the default value used",
        ],
        [
          "Calculation method",
          "Method A and Method B are applied separately, and every result records which method was used.",
          "Embedded emissions per row, with method and period recorded",
        ],
        [
          "Period bands",
          "Values for 2026–2027 and 2028–2030 are selected automatically from the calculation year.",
          "Portfolio totals by sector and CN code",
        ],
        [
          "Traceability",
          "Every calculation is stored for your organisation; reference tables are imported from the source workbook in an auditable way.",
          "A traceable calculation history per organisation",
        ],
      ]),
    },
    "platformModules.cbamComplianceConsole.compliance": {
      title: "How it meets each requirement",
      articleLabel: "Requirement",
      rows: rows([
        [
          "Supplier data follow-up",
          "Supplier outreach, data gaps and internal review tasks are organised in one operational view.",
          "Follow-up action queue",
        ],
        [
          "Evidence completeness",
          "Supplier submissions, quality marking and missing evidence are tracked across reporting cycles.",
          "Evidence completeness dashboard",
        ],
        [
          "Reporting-cycle calendar",
          "Preparation milestones are monitored from data intake through declaration-ready evidence packaging.",
          "Period-level readiness view",
        ],
        [
          "Missing data",
          "Gaps are highlighted before they block calculation review or declaration preparation.",
          "Handoff-ready readiness summary before calculation review",
        ],
      ]),
    },
    "platformModules.agriClimate.compliance": {
      title: "How it meets each requirement",
      articleLabel: "Requirement",
      rows: rows([
        [
          "Field-level traceability",
          "Parcel boundaries, geography and land management units (LMUs) are matched in one record.",
          "Traceable field records per parcel and LMU",
        ],
        [
          "Emissions kept apart from removals",
          "Emissions and removals are calculated separately and tracked by season and parcel.",
          "A land-sector inventory that keeps emissions and removals apart",
        ],
        [
          "No double counting",
          "The system blocks any attempt to allocate the same removal twice.",
          "Credit allocation records checked by the double-counting guard",
        ],
        [
          "Programme criteria",
          "Missing data and evidence are visible against programme criteria, and a readiness score is calculated.",
          "A funding readiness score against programme criteria",
        ],
      ]),
    },
    "platformModules.lumen.compliance": {
      title: "How it meets each requirement",
      articleLabel: "Standard",
      rows: rows([
        [
          "ISO 14064-1",
          "Monthly carbon accounting for campuses and residences, covering electricity, fuel, refrigerants and transport.",
          "Monthly carbon footprint records",
        ],
        [
          "ISO 14046",
          "Water footprint accounting; wastewater COD, BOD and TSS are compared with legal discharge limits.",
          "Water footprint records",
        ],
        [
          "THE Impact Rankings",
          "Institutional activities are recorded per SDG and target.",
          "An evidence pool organised by SDG and target",
        ],
        [
          "Self-assessment report (KİDR)",
          "Units submit their contributions and the quality commission writes the institutional text; unit contributions stay confidential.",
          "A self-assessment draft built from unit contributions",
        ],
      ]),
    },
    "platformModules.waterEfficiency.compliance": {
      title: "How it meets each requirement",
      articleLabel: "Requirement",
      rows: rows([
        [
          "Obligations by NACE code",
          "When a facility is added, water audit, efficiency plan and reporting frequency are previewed.",
          "A NACE obligation preview per facility",
        ],
        [
          "Consumption monitoring",
          "Main and sub-meters track consumption by source; the m³/t indicator is compared with the target.",
          "Monthly water consumption records by meter and source",
        ],
        [
          "5-step system",
          "Every step, from team assignment to training and materials, is tracked with evidence.",
          "A 5-step system completed with evidence",
        ],
        [
          "Blue, Green and Turquoise certificates",
          "Missing items and readiness for each certificate level are calculated per facility.",
          "A readiness score and gap list",
        ],
      ]),
    },
    "demo.expectations.meta.duration.value": "30 min",
    "demo.brief": {
      eyebrow: "Demo",
      title: "How the session runs",
      duration: { label: "Duration" },
      agenda: { label: "Agenda" },
      attendees: {
        label: "Who should attend",
        items: {
          item1: "The compliance team preparing CBAM reporting",
          item2: "Operations or procurement colleagues collecting supplier data",
          item3: "Your sustainability or compliance lead",
        },
      },
      data: { label: "How your data is protected", cta: "Visit the Trust Center" },
    },
  },

  nl: {
    "home.hero.eyebrow": "CBAM · (EU) 2023/956",
    "home.hero.title": "Elk cijfer achter uw CBAM-aangifte, |verdedigbaar|.",
    "home.hero.lead":
      "Voor EU-importeurs en hun leveranciers buiten de EU: verzamel emissiedata van leveranciers, bereken ingebedde emissies en stel auditklaar CBAM-bewijs op — in één workflow.",
    "home.hero.factsAriaLabel": "Kernfeiten",
    "home.hero.facts": {
      item1: "570+ GN-codes gedekt",
      item2: "Voorbereiding van de jaarlijkse aangifte in secties A–I",
      item3: "Momentopname en hash van referentiedata bij elk resultaat",
    },
    "home.problem.before": {
      label: "Vandaag",
      items: {
        item1: "Elke klant vraagt een ander sjabloon, dus leveranciers stellen dezelfde data steeds opnieuw op",
        item2: "Komt leveranciersspecifieke data niet op tijd binnen, dan gelden EU-standaardwaarden",
        item3: "De verificateur vraagt naar de herkomst van elk cijfer — en het antwoord zit in verspreide bestanden",
        item4: "De voorbereiding wordt elke periode in de laatste dagen samengeperst",
      },
    },
    "home.problem.after": {
      label: "Met Arvenza",
      items: {
        item1: "Leveranciersverklaringen doorlopen Concept → Review → Goedgekeurd → Definitief",
        item2: "Ontbrekende data wordt nooit stilzwijgend vervangen door een standaardwaarde; een gecodeerde melding gaat naar de eigenaar",
        item3: "Bij elk resultaat worden een momentopname en hash van referentiedata bewaard",
        item4: "Voorbereiding van de jaarlijkse aangifte in secties A–I in één workflow",
      },
    },
    "home.tour": {
      eyebrow: "Producttour",
      title: "Verzamelen, berekenen, onderbouwen, aangeven",
      description:
        "Vanaf het moment dat leveranciersdata binnenkomt tot de voorbereiding van de aangifte wordt elke stap vastgelegd: wie wat wijzigde, en wanneer.",
      cta: "CBAM Calculation Engine bekijken",
      steps: {
        collect: {
          title: "Verzamelen",
          description:
            "Leveranciers stellen hun verklaringen op in het portaal; elke verklaring doorloopt Concept → Review → Goedgekeurd → Definitief, en ontbrekende data stopt met een gecodeerde melding.",
        },
        calculate: {
          title: "Berekenen",
          description:
            "Directe, indirecte en totale SEE per installatie en proces; werkelijke data, alleen elektriciteit en Bijlage IV voor precursoren.",
          alt: "CBAM Calculation Engine dashboard",
        },
        evidence: {
          title: "Onderbouwen",
          description:
            "Bij elk resultaat worden een momentopname en hash van referentiedata bewaard; kritieke dossiers worden beschermd met hashketens en momentopnames.",
        },
        declare: {
          title: "Aangeven",
          description:
            "Voorbereiding van de jaarlijkse aangifte in secties A–I; bewijsstatus, leveranciersopvolging en periodekalender in één overzicht in CBAM Compliance Console.",
          alt: "CBAM Compliance Console dashboard",
        },
      },
    },
    "home.regulations": {
      eyebrow: "Andere regelgeving",
      title: "Dezelfde bewijsdiscipline voor andere EU-regelgeving",
      description:
        "Aparte platforms voor EUDR, Digital Product Passport en PPWR — alle Arvenza-producten rusten op dezelfde technische principes.",
    },
    "home.cta.checker": "Controleer uw GN-code",
    "softwareShared.foundations.quote": "Data wordt nooit stilzwijgend gecorrigeerd.",
    solutionsHub: {
      hero: {
        eyebrow: "Oplossingen",
        title: "Van wetsartikel tot |auditklaar bewijs|",
        lead:
          "Aparte platforms voor CBAM, EUDR, Digital Product Passport en PPWR, allemaal gebouwd op één principe: data wordt nooit stilzwijgend gecorrigeerd, elke beslissing wordt vastgelegd en elk document behoudt zijn versiegeschiedenis.",
        ctaPrimary: "Demo plannen",
        ctaSecondary: "Naar de koppeltabel",
        factsAriaLabel: "Platformprincipes",
        visualAlt: "Schermen van CBAM Calculation Engine en Digital Product Passport",
      },
      jump: {
        ariaLabel: "Paginaonderdelen",
        cbam: "CBAM",
        euRegulations: "EU-regelgeving",
        turkiye: "Turkije",
        principles: "Principes",
        mapping: "Koppeltabel",
      },
      cbam: {
        eyebrow: "CBAM · (EU) 2023/956",
        title: "Berekenen, vooruitzien, beheren",
        description:
          "Drie producten voor de drie taken in de CBAM-cyclus: berekenen met leveranciersdata, vooruitzien met EU-standaardwaarden en de rapportageperiode aansturen.",
        cta: "Product bekijken",
        items: {
          cbamCalc: {
            verb: "Berekenen",
            description:
              "Van leveranciersverklaringen tot SEE per installatie en proces, en voorbereiding van de jaarlijkse aangifte in secties A–I — met momentopname en hash van referentiedata bij elk resultaat.",
          },
          cbamAtlas: {
            verb: "Vooruitzien",
            description:
              "Enkelvoudige en bulkberekening van ingebedde emissies met EU-standaardwaarden; Methode A en B, periodebanden 2026–2030.",
          },
          cbamComplianceConsole: {
            verb: "Beheren",
            description: "Bewijsstatus, leveranciersopvolging en periodegereedheid in één overzicht.",
          },
        },
      },
      regulations: {
        eyebrow: "EU-regelgeving",
        title: "Aparte platforms voor EUDR, DPP en PPWR",
        description:
          "Elk platform is opgebouwd rond de eigen wetsartikelen; auditspoor, versiebeheer en goedkeuringsdiscipline zijn in elk product gelijk.",
        cta: "Platform bekijken",
        cards: {
          eudr: { code: "EUDR", ref: "(EU) 2023/1115" },
          dpp: { code: "DPP", ref: "Batterij (EU) 2023/1542 · ESPR (EU) 2024/1781" },
          ppwr: { code: "PPWR", ref: "(EU) 2025/40" },
        },
      },
      turkiye: {
        eyebrow: "Turkije",
        title: "Programma's voor Turkije",
        description:
          "Specialistische platforms voor agrarische klimaatprogramma's, universiteiten en industriële vestigingen in Turkije.",
        cta: "Bekijken",
      },
      mapping: {
        eyebrow: "Koppeltabel",
        title: "Wetsartikel, platformgedrag, resultaat",
        description: "Elke regel berust op functionaliteit die op de bijbehorende productpagina is gepubliceerd.",
        caption: "Koppeling van regelgeving, artikel, platformgedrag, resultaat en product",
        columns: {
          regulation: "Regelgeving",
          article: "Artikel",
          behaviour: "Platformgedrag",
          deliverable: "Resultaat",
          product: "Product",
        },
        groups: {
          cbam: { name: "CBAM", ref: "(EU) 2023/956" },
          eudr: { name: "EUDR", ref: "(EU) 2023/1115" },
          battery: { name: "Batterij", ref: "(EU) 2023/1542" },
          espr: { name: "ESPR", ref: "(EU) 2024/1781" },
          ppwr: { name: "PPWR", ref: "(EU) 2025/40" },
        },
        rows: mappingRows([
          [
            "Bijlage IV — methoden voor ingebedde emissies",
            "Werkelijke data, alleen elektriciteit en Bijlage IV voor precursoren; directe, indirecte en totale SEE per installatie en proces.",
            "SEE-resultaten per installatie en proces",
          ],
          [
            "Jaarlijkse CBAM-aangifte",
            "Voorbereiding van de aangifte in secties A–I; momentopname en hash van referentiedata bij elk resultaat.",
            "Aangifteklaar, traceerbaar CBAM-bewijs",
          ],
          [
            "EU-standaardwaarden",
            "Opzoeking op land · GN-code · route · jaar; Methode A en B apart toegepast; periodebanden 2026–2027 en 2028–2030.",
            "Ingebedde emissies met vastgelegde methode en periode",
          ],
          [
            "Geolocatie en peildatum 31.12.2020",
            "Punten of polygonen volgens de 4-hectareregel; JRC GFC2020 v4- en Whisp-indicatoren geven signalen voor review — nooit een automatisch oordeel.",
            "Geverifieerde geolocatiedossiers op perceelniveau",
          ],
          [
            "Bijlage II / Bijlage III — zorgvuldigheidsverklaring",
            "Landenclassificatie volgens (EU) 2025/1093 en zes risicocriteria worden bij elke beoordeling met onderbouwing vastgelegd.",
            "DDS-concepten, GeoJSON en bewijsarchief",
          ],
          [
            "Artikel 7, 8, 13 · Bijlage XIII",
            "Koolstofvoetafdruk, gerecycled gehalte, QR en velden uit Bijlage XIII in één datamodel; vier toegangsklassen per veld.",
            "Publicatieklaar batterijpaspoort, toegankelijk via QR",
          ],
          [
            "Sectorspecifieke paspoortdata",
            "Kant-en-klare veldsets voor textiel, metalen, elektronica, bouw, cement, meubels, banden, verf en verpakkingen; vier-ogengoedkeuring.",
            "Digitaal productpaspoort met goedkeurings- en versiegeschiedenis",
          ],
          [
            "Artikel 5 — beperkte stoffen",
            "Grenswaarden voor zware metalen, PFAS en zorgwekkende stoffen worden op componentniveau met bewijsbestanden gevolgd.",
            "Componentverklaringen gekoppeld aan bewijs",
          ],
          [
            "Bijlage VII Module A — conformiteitsbeoordeling",
            "17 validatieregels classificeren elke set als Gereed, Gedeeltelijk of Hiaat; revisiebeheer R00 → R01.",
            "Tweetalig technisch dossier en EU-conformiteitsverklaring, Word en PDF",
          ],
        ]),
      },
      cta: {
        title: "Bespreek uw complianceprogramma met ons team",
        description: "In een sessie van 30 minuten lopen we uw scope, uw huidige data en de relevante producten door.",
        primary: "Demo plannen",
        secondary: "Controleer uw GN-code",
      },
    },
    "nav.solutionsMenu.groups": { cbam: "CBAM", eu: "EU-regelgeving", turkiye: "Turkije" },
    "nav.solutionsMenu.allCta": "Alle oplossingen",
    "footer.columns.platform": "Oplossingen",
    "footer.platformLinks.overview": "Alle oplossingen",
    "trustCenter.cta.secondary": "Bekijk de oplossingen",
    "metadata.solutions": {
      title: "Arvenza RegTech-oplossingen | CBAM, EUDR, DPP en PPWR",
      description:
        "Van wetsartikel tot auditklaar bewijs: CBAM Calculation Engine, CBAM Atlas, CBAM Compliance Console, EUDR, Digital Product Passport en PPWR-platforms.",
    },
    "platformModules.shared.backToSolutions": "Terug naar oplossingen",
    "platformModules.shared.allSolutions": "Alle oplossingen",
    "platformModules.shared.audienceOutputsEyebrow": "Gebruikers en resultaten",
    "platformModules.shared.audienceOutputsTitle": "Wie het gebruikt en wat het oplevert",
    "platformModules.shared.compliance": {
      eyebrow: "Wettelijke koppeling",
      article: "Artikel",
      behaviour: "Platformgedrag",
      deliverable: "Resultaat",
    },
    "platformModules.eudr.compliance": {
      title: "Hoe elk artikel wordt ingevuld",
      rows: rows([
        [
          "Geolocatie — 4-hectareregel",
          "Productielocaties worden als punt, polygoon of multipolygoon vastgelegd en geometriefouten worden gemarkeerd.",
          "Geverifieerde geolocatiedossiers op perceelniveau",
        ],
        [
          "Peildatum 31 december 2020",
          "JRC GFC2020 v4- en Whisp-indicatoren geven signalen voor review — nooit een automatisch oordeel.",
          "Percelen gemarkeerd voor review",
        ],
        [
          "Landenbenchmarking — (EU) 2025/1093",
          "Landenclassificatie en zes risicocriteria worden bij elke beoordeling met onderbouwing vastgelegd.",
          "Risicobeoordelingen met vastgelegde onderbouwing",
        ],
        [
          "Bijlage II / Bijlage III — zorgvuldigheidsverklaring",
          "Een verklaringspakket, GeoJSON en bewijsarchief worden volgens Bijlage II/III voorbereid.",
          "DDS-concepten en een bewijsarchief klaar voor verzoeken van bevoegde autoriteiten",
        ],
        [
          "Traceerbaarheid in de keten",
          "Goederenontvangst, voorraad, productie, lot en zending zijn via massabalans verbonden.",
          "Traceerbaarheid van lots en zendingen met sluitende massabalans",
        ],
      ]),
    },
    "platformModules.dpp.compliance": {
      title: "Hoe elk artikel wordt ingevuld",
      rows: rows([
        [
          "Batterij artikel 7 en 8",
          "Velden voor koolstofvoetafdruk en gerecycled gehalte staan in één datamodel.",
          "Batterijpaspoortvelden in één datamodel",
        ],
        [
          "Batterij artikel 13 — QR",
          "Een gepubliceerd paspoort opent via QR op een openbare pagina, gefilterd op toegangsklasse.",
          "Publicatieklare digitale productpaspoorten, toegankelijk via QR",
        ],
        [
          "Batterij Bijlage XIII — toegang",
          "Elk veld wordt geclassificeerd als Openbaar, Rechtmatig belang, Autoriteit of Intern.",
          "Een dataset met toegangsbeheer per veld",
        ],
        [
          "ESPR (EU) 2024/1781",
          "Kant-en-klare veldsets voor textiel, metalen, elektronica, bouw, cement, meubels, banden, verf en verpakkingen.",
          "Paspoortdata gestructureerd per sector",
        ],
        [
          "Publicatie en versiebeheer",
          "Vier-ogengoedkeuring; elke publicatie wordt als momentopname bewaard en geraakte paspoorten worden gemarkeerd wanneer brondata verandert.",
          "Een volledig auditspoor met goedkeurings- en versiegeschiedenis",
        ],
      ]),
    },
    "platformModules.ppwr.compliance": {
      title: "Hoe elk artikel wordt ingevuld",
      rows: rows([
        [
          "Artikel 5 — beperkte stoffen",
          "Grenswaarden voor zware metalen, PFAS en zorgwekkende stoffen worden op componentniveau gevolgd.",
          "Componentverklaringen gekoppeld aan bewijs",
        ],
        [
          "Verklaringen over gerecycled gehalte en stoffen",
          "Percentage gerecycled gehalte, REACH/SVHC en PFAS-testresultaten worden per component met bewijsbestanden verzameld.",
          "Leveranciersverklaringen met bewijsbestanden",
        ],
        [
          "Bijlage VII Module A — conformiteitsbeoordeling",
          "Technisch dossier, EU-conformiteitsverklaring, etiket en zendingsverklaring worden in twee talen opgesteld.",
          "Tweetalig technisch dossier en EU-conformiteitsverklaring, Word en PDF",
        ],
        [
          "Validatie van gereedheid",
          "17 validatieregels classificeren elke set als Gereed, Gedeeltelijk of Hiaat; revisies R00 en R01 worden met de reden van wijziging bewaard.",
          "Gereedheidsclassificatie die ontbrekend bewijs toont",
        ],
        [
          "Uitgebreide producentenverantwoordelijkheid (EPR)",
          "Registraties worden per land gevolgd met de status Concept, Ingediend, Aanvaard of Hiaat.",
          "EPR-status per land in één oogopslag",
        ],
      ]),
    },
    "platformModules.cbamAtlas.compliance": {
      title: "Hoe elke vereiste wordt ingevuld",
      articleLabel: "Vereiste",
      rows: rows([
        [
          "EU-standaardwaarden",
          "Elke waarde wordt gevonden op land · GN-code · route · jaar; regels zonder match worden duidelijk gemarkeerd.",
          "Resultaten vastgelegd met de gebruikte standaardwaarde",
        ],
        [
          "Berekeningsmethode",
          "Methode A en Methode B worden apart toegepast en elk resultaat legt vast welke methode is gebruikt.",
          "Ingebedde emissies per regel, met vastgelegde methode en periode",
        ],
        [
          "Periodebanden",
          "Waarden voor 2026–2027 en 2028–2030 worden automatisch gekozen op basis van het berekeningsjaar.",
          "Portefeuilletotalen per sector en GN-code",
        ],
        [
          "Traceerbaarheid",
          "Elke berekening wordt voor uw organisatie bewaard; referentietabellen worden controleerbaar geïmporteerd uit het bronwerkboek.",
          "Een traceerbare berekeningshistorie per organisatie",
        ],
      ]),
    },
    "platformModules.cbamComplianceConsole.compliance": {
      title: "Hoe elke vereiste wordt ingevuld",
      articleLabel: "Vereiste",
      rows: rows([
        [
          "Opvolging van leveranciersdata",
          "Leverancierscommunicatie, datagaten en interne reviewtaken staan in één operationeel overzicht.",
          "Opvolgactiewachtrij",
        ],
        [
          "Volledigheid van bewijs",
          "Leveranciersinzendingen, kwaliteitsmarkering en ontbrekend bewijs worden per rapportagecyclus gevolgd.",
          "Bewijsvolledigheidsdashboard",
        ],
        [
          "Kalender van de rapportagecyclus",
          "Voorbereidingsmijlpalen worden gevolgd van data-intake tot aangifteklare bewijspakketten.",
          "Gereedheidsoverzicht per periode",
        ],
        [
          "Ontbrekende data",
          "Hiaten worden gemarkeerd voordat ze berekeningsreview of aangiftevoorbereiding blokkeren.",
          "Overdraagbare gereedheidssamenvatting vóór berekeningsreview",
        ],
      ]),
    },
    "platformModules.agriClimate.compliance": {
      title: "Hoe elke vereiste wordt ingevuld",
      articleLabel: "Vereiste",
      rows: rows([
        [
          "Traceerbaarheid op veldniveau",
          "Perceelgrenzen, geografie en landbeheereenheden (LMU's) worden in één dossier gekoppeld.",
          "Traceerbare velddossiers per perceel en LMU",
        ],
        [
          "Emissies gescheiden van verwijderingen",
          "Emissies en verwijderingen worden apart berekend en per seizoen en perceel gevolgd.",
          "Een landsectorinventaris die emissies en verwijderingen gescheiden houdt",
        ],
        [
          "Geen dubbeltelling",
          "Het systeem blokkeert elke poging om dezelfde verwijdering twee keer toe te wijzen.",
          "Toewijzingen van credits die de controle op dubbeltelling hebben doorstaan",
        ],
        [
          "Programmacriteria",
          "Ontbrekende data en bewijs worden zichtbaar tegen de programmacriteria, en er wordt een gereedheidsscore berekend.",
          "Een score voor financieringsgereedheid tegen de programmacriteria",
        ],
      ]),
    },
    "platformModules.lumen.compliance": {
      title: "Hoe elke vereiste wordt ingevuld",
      articleLabel: "Norm",
      rows: rows([
        [
          "ISO 14064-1",
          "Maandelijkse koolstofberekening voor campussen en huisvesting, met elektriciteit, brandstof, koudemiddelen en vervoer.",
          "Maandelijkse dossiers van de koolstofvoetafdruk",
        ],
        [
          "ISO 14046",
          "Berekening van de watervoetafdruk; CZV, BZV en zwevende stof in afvalwater worden vergeleken met wettelijke lozingsgrenzen.",
          "Dossiers van de watervoetafdruk",
        ],
        [
          "THE Impact Rankings",
          "Institutionele activiteiten worden per SDG en subdoel vastgelegd.",
          "Een bewijspool geordend per SDG en subdoel",
        ],
        [
          "Zelfevaluatierapport (KİDR)",
          "Eenheden dienen hun bijdragen in en de kwaliteitscommissie schrijft de institutionele tekst; bijdragen van eenheden blijven vertrouwelijk.",
          "Een concept-zelfevaluatie opgebouwd uit bijdragen van eenheden",
        ],
      ]),
    },
    "platformModules.waterEfficiency.compliance": {
      title: "Hoe elke vereiste wordt ingevuld",
      articleLabel: "Vereiste",
      rows: rows([
        [
          "Verplichtingen op NACE-code",
          "Bij het toevoegen van een vestiging worden wateraudit, efficiëntieplan en rapportagefrequentie voorvertoond.",
          "Een voorvertoning van NACE-verplichtingen per vestiging",
        ],
        [
          "Verbruiksmonitoring",
          "Hoofd- en submeters volgen het verbruik per bron; de indicator m³/t wordt vergeleken met het doel.",
          "Maandelijkse dossiers van waterverbruik per meter en bron",
        ],
        [
          "5-stappensysteem",
          "Elke stap, van teamtoewijzing tot training en materiaal, wordt met bewijs gevolgd.",
          "Een 5-stappensysteem afgerond met bewijs",
        ],
        [
          "Certificaten Blauw, Groen en Turkoois",
          "Ontbrekende onderdelen en gereedheid per certificaatniveau worden per vestiging berekend.",
          "Een gereedheidsscore en lijst met hiaten",
        ],
      ]),
    },
    "demo.expectations.meta.duration.value": "30 min",
    "demo.brief": {
      eyebrow: "Demo",
      title: "Zo verloopt de sessie",
      duration: { label: "Duur" },
      agenda: { label: "Agenda" },
      attendees: {
        label: "Wie neemt deel",
        items: {
          item1: "Het complianceteam dat de CBAM-rapportage voorbereidt",
          item2: "Collega's van operations of inkoop die leveranciersdata verzamelen",
          item3: "Uw sustainability- of compliance-lead",
        },
      },
      data: { label: "Hoe uw data wordt beschermd", cta: "Naar het Vertrouwenscentrum" },
    },
  },
};

for (const [locale, entries] of Object.entries(COPY)) {
  const file = new URL(`../messages/${locale}.json`, import.meta.url);
  const messages = JSON.parse(readFileSync(file, "utf8"));
  for (const [path, value] of Object.entries(entries)) set(messages, path, value);
  writeFileSync(file, `${JSON.stringify(messages, null, 2)}\n`, "utf8");
  JSON.parse(readFileSync(file, "utf8"));
  console.log(`✓ ${locale}: ${Object.keys(entries).length} entries`);
}
