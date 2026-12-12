import fs from "node:fs";

const COPY = {
  tr: {
    strip: "Hetzner altyapısı",
    heroTitle: "Verileriniz nasıl barındırılır, kim erişir, nasıl korunur",
    infra:
      "Web sitesi ve uç ağ Cloudflare üzerinde çalışır; uygulama ve veriler Hetzner Online GmbH altyapısında barındırılır.",
    hetznerPoint: "Barındırma, sözleşmeli altyapı sağlayıcısı Hetzner Online GmbH tarafından sağlanır.",
  },
  en: {
    strip: "Hetzner infrastructure",
    heroTitle: "How your data is hosted, who can access it and how it is protected",
    infra:
      "The website and edge network run on Cloudflare; the application and data are hosted on Hetzner Online GmbH infrastructure.",
    hetznerPoint: "Hosting is provided by our contracted infrastructure provider, Hetzner Online GmbH.",
  },
  nl: {
    strip: "Hetzner-infrastructuur",
    heroTitle: "Hoe uw data wordt gehost, wie er toegang toe heeft en hoe die wordt beschermd",
    infra:
      "De website en het edge-netwerk draaien op Cloudflare; de applicatie en data worden gehost op infrastructuur van Hetzner Online GmbH.",
    hetznerPoint: "Hosting wordt verzorgd door onze gecontracteerde infrastructuurleverancier, Hetzner Online GmbH.",
  },
};

for (const [locale, c] of Object.entries(COPY)) {
  const file = `messages/${locale}.json`;
  const raw = fs.readFileSync(file, "utf8");
  let data = JSON.parse(raw);
  const tc = data.trustCenter;
  tc.strip.items.hosting = c.strip;
  tc.hero.title = c.heroTitle;
  tc.infrastructure.description = c.infra;
  tc.infrastructure.providers.hetzner.points.item2 = c.hetznerPoint;
  delete tc.privacy.subprocessors.columns.location;
  for (const row of Object.values(tc.privacy.subprocessors.rows)) delete row.location;

  let out = JSON.stringify(data, null, 2) + (raw.endsWith("\n") ? "\n" : "");
  if (locale === "tr") {
    out = out
      .replaceAll("yetkili CBAM beyannamecileri", "yetkili CBAM beyan sahipleri")
      .replaceAll("yetkili CBAM beyannamecisi", "yetkili CBAM beyan sahibi")
      .replaceAll("CBAM beyannameciler", "CBAM beyan sahipler")
      .replaceAll("CBAM beyannameci", "CBAM beyan sahibi");
  }
  JSON.parse(out);
  fs.writeFileSync(file, out);
  console.log(locale, "ok");
}
