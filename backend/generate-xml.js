import fs from "node:fs";

const importance = ["zems", "vidējs", "augsts", "kritisks"];
const category = ["publisks", "iekšējs", "ierobežotas pieejamības", "konfidenciāls"];
const fileTypes = ["pdf", "docx", "xlsx", "pptx", "txt"];
const units = ["IT departaments", "Finanšu nodaļa", "HR", "Juridiskā nodaļa", "Vadība"];

function rand(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
function pad(n, len = 4) { return String(n).padStart(len, "0"); }

function randomDateISO() {
  const start = new Date(2023, 0, 1).getTime();
  const end = new Date().getTime();
  const d = new Date(start + Math.random() * (end - start));
  return d.toISOString().slice(0, 10);
}

function esc(s) {
  return String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function makeDoc(i) {
  const id = `DOC-${pad(i)}`;
  const title = `Dokumenta nosaukums ${i}`;
  const description = `Apraksts par dokumentu #${i} (testa dati).`;
  const unit = rand(units);
  const createdAt = randomDateISO();
  const url = `https://example.com/docs/${i}`;
  const fileType = rand(fileTypes);
  const readingMinutes = 3 + Math.floor(Math.random() * 40);
  const imp = rand(importance);
  const cat = rand(category);
  const isActive = Math.random() < 0.8 ? "jā" : "nē";

  return `
  <document id="${id}">
    <title>${esc(title)}</title>
    <description>${esc(description)}</description>
    <responsibleUnit>${esc(unit)}</responsibleUnit>
    <createdAt>${createdAt}</createdAt>
    <url>${esc(url)}</url>
    <fileType>${fileType}</fileType>
    <readingMinutes>${readingMinutes}</readingMinutes>
    <importance>${imp}</importance>
    <category>${cat}</category>
    <isActive>${isActive}</isActive>
  </document>`;
}

const N = 25;
const xml = `<?xml version="1.0" encoding="UTF-8"?>
<documents generatedAt="${new Date().toISOString().slice(0, 10)}">
${Array.from({ length: N }, (_, idx) => makeDoc(idx + 1)).join("\n")}
</documents>
`;

fs.writeFileSync("documents.xml", xml, { encoding: "utf-8" });
console.log(" Generated documents.xml with", N, "documents");
