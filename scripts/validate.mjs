// Checks content integrity. Run: npm run validate
import fs from "node:fs";

const read = (p) => JSON.parse(fs.readFileSync(new URL(p, import.meta.url), "utf8"));
const chapters = read("../content/chapters.json");
const questions = read("../content/questions.json");
const mocks = read("../content/mocks.json");

const errors = [];
const ids = new Set();

for (const q of questions) {
  const where = `question ${q.id}`;
  if (ids.has(q.id)) errors.push(`${where}: duplicate id`);
  ids.add(q.id);
  if (!chapters[q.subject]) errors.push(`${where}: unknown subject "${q.subject}"`);
  else if (!chapters[q.subject].some((c) => c.slug === q.chapter))
    errors.push(`${where}: unknown chapter "${q.chapter}" for ${q.subject}`);
  if (!q.q?.trim()) errors.push(`${where}: empty question text`);
  if (!Array.isArray(q.options) || q.options.length !== 4) errors.push(`${where}: needs exactly 4 options`);
  else if (new Set(q.options).size !== 4) errors.push(`${where}: duplicate options`);
  if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer > 3) errors.push(`${where}: answer must be 0-3`);
  if (!q.explanation?.trim()) errors.push(`${where}: missing explanation`);
}

for (const m of mocks) {
  for (const id of m.questionIds) if (!ids.has(id)) errors.push(`mock ${m.id}: unknown question id ${id}`);
  if (new Set(m.questionIds).size !== m.questionIds.length) errors.push(`mock ${m.id}: repeated question ids`);
}

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log(`OK: ${questions.length} questions, ${mocks.length} mock(s).`);
