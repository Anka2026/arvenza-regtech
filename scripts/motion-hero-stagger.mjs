import fs from "node:fs";

const files = [
  "components/pages/platform-hub-page.tsx",
  "components/pages/industries-page.tsx",
  "components/pages/solutions-page.tsx",
  "components/platform/cbam/cbam-platform-page.tsx",
  "components/pages/resources-page-content.tsx",
  "components/platform/platform-module-page.tsx",
  "components/pages/company-page.tsx",
  "components/pages/legal-document-page.tsx",
  "components/pages/demo-page.tsx",
];

for (const file of files) {
  const src = fs.readFileSync(file, "utf8");
  let n = 0;
  let out = src.replace(/<FadeIn immediate>/g, () => {
    const d = Math.min(n++ * 0.06, 0.3);
    return d === 0 ? "<FadeIn immediate>" : `<FadeIn immediate delay={${+d.toFixed(2)}}>`;
  });
  out = out.replace(/<FadeIn immediate direction="none"/g, '<FadeIn immediate delay={0.12} direction="none"');
  if (out !== src) {
    fs.writeFileSync(file, out);
    console.log(file, n);
  }
}

const cta = "components/pages/shared/page-cta-band.tsx";
fs.writeFileSync(cta, fs.readFileSync(cta, "utf8").replace("<FadeIn immediate>", "<FadeIn>"));
