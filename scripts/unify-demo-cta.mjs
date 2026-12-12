/**
 * Unify every demo button label to one phrase per locale.
 * Sentence-embedded links (demoLink) and page <title>s are left as is.
 */
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");

const map = {
  tr: {
    target: "Demo Planla",
    from: ["Demo Talep Et", "Demo talep edin", "Demo planlayın", "Demo Planlayın", "Demo Talep Edin"],
  },
  en: {
    target: "Book a Demo",
    from: ["Request a Demo", "Request a demo", "Book a demo", "Schedule a demo", "Schedule a Demo"],
  },
  nl: {
    target: "Demo plannen",
    from: ["Demo aanvragen", "Demo Aanvragen", "Plan een demo"],
  },
};

const SKIP_KEYS = new Set(["demoLink"]);

for (const [locale, { target, from }] of Object.entries(map)) {
  const file = path.join(root, "messages", `${locale}.json`);
  const data = JSON.parse(fs.readFileSync(file, "utf8"));
  let count = 0;
  const walk = (obj) => {
    for (const [k, v] of Object.entries(obj)) {
      if (typeof v === "string") {
        if (!SKIP_KEYS.has(k) && from.includes(v)) {
          obj[k] = target;
          count++;
        }
      } else if (v && typeof v === "object") {
        walk(v);
      }
    }
  };
  walk(data);
  fs.writeFileSync(file, `${JSON.stringify(data, null, 2)}\n`, "utf8");
  console.log(`${locale}: ${count} labels -> ${target}`);
}
