import fs from "node:fs";

const file = "messages/tr.json";
const raw = fs.readFileSync(file, "utf8");
const data = JSON.parse(raw);

const CONJUNCTIONS = [
  [/(\S\s)Ve(?=\s)/g, "$1ve"],
  [/(\S\s)Veya(?=\s)/g, "$1veya"],
  [/(\S\s)Ya Da(?=\s)/g, "$1ya da"],
  [/(\S\s)İle(?=\s)/g, "$1ile"],
];

let changed = 0;
(function walk(node) {
  for (const key of Object.keys(node)) {
    const value = node[key];
    if (typeof value === "string") {
      let next = value;
      for (const [re, rep] of CONJUNCTIONS) next = next.replace(re, rep);
      if (next !== value) {
        node[key] = next;
        changed++;
      }
    } else if (value && typeof value === "object") {
      walk(value);
    }
  }
})(data);

data.platformHub.expansion.title = "Her düzenleme için uzman bir platform";

const eol = raw.includes("\r\n") ? "\r\n" : "\n";
fs.writeFileSync(file, JSON.stringify(data, null, 2).replace(/\n/g, eol) + (raw.endsWith("\n") ? eol : ""));
console.log("tr strings updated:", changed);
