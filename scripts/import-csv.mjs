// Bulk-add questions from a CSV file into content/questions.json.
// Usage: npm run import-csv -- path/to/file.csv
// CSV header: id,subject,chapter,question,option_a,option_b,option_c,option_d,answer,explanation
// "answer" is A, B, C or D. Quote fields that contain commas, and double any quotes inside.
import fs from "node:fs";

function parseCsv(text) {
  const rows = [];
  let row = [], field = "", inQ = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (inQ) {
      if (c === '"' && text[i + 1] === '"') { field += '"'; i++; }
      else if (c === '"') inQ = false;
      else field += c;
    } else if (c === '"') inQ = true;
    else if (c === ",") { row.push(field); field = ""; }
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(field); field = "";
      if (row.some((x) => x.trim() !== "")) rows.push(row);
      row = [];
    } else field += c;
  }
  row.push(field);
  if (row.some((x) => x.trim() !== "")) rows.push(row);
  return rows;
}

const file = process.argv[2];
if (!file) { console.error("Usage: npm run import-csv -- file.csv"); process.exit(1); }

const [header, ...rows] = parseCsv(fs.readFileSync(file, "utf8"));
const col = Object.fromEntries(header.map((h, i) => [h.trim().toLowerCase(), i]));
const target = new URL("../content/questions.json", import.meta.url);
const existing = JSON.parse(fs.readFileSync(target, "utf8"));
const have = new Set(existing.map((q) => q.id));

let added = 0;
for (const r of rows) {
  const get = (k) => (r[col[k]] ?? "").trim();
  const id = get("id");
  if (!id || have.has(id)) { console.warn(`Skipping "${id}" (missing or duplicate id)`); continue; }
  existing.push({
    id,
    subject: get("subject"),
    chapter: get("chapter"),
    q: get("question"),
    options: [get("option_a"), get("option_b"), get("option_c"), get("option_d")],
    answer: "ABCD".indexOf(get("answer").toUpperCase()),
    explanation: get("explanation"),
  });
  have.add(id);
  added++;
}
fs.writeFileSync(target, JSON.stringify(existing, null, 1) + "\n");
console.log(`Added ${added} question(s). Now run: npm run validate`);
