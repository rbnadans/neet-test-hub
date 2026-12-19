# NEET Test Hub

A self-hosted NEET practice platform: chapter-wise tests for Physics, Chemistry,
Botany and Zoology, plus timed full-length mock tests with NEET marking (+4 / −1),
subject-wise results and a full answer review. Attempts are saved in the
student's browser. No database or login is needed to run it.

## Run locally

```bash
npm install
npm run validate   # checks your question data
npm run dev        # http://localhost:3000
```

## Brand it

Edit `lib/site.ts` (site name, tagline, contact email, marking scheme).

## Add content

All content lives in `content/`:

| File | What it holds |
|------|---------------|
| `chapters.json` | Chapter list per subject (slug + name). Already filled for NEET. |
| `questions.json` | Every question. One object each: `id`, `subject`, `chapter` (slug), `q`, `options` (4), `answer` (0–3), `explanation` |
| `mocks.json` | Mock tests: title, `durationMin`, and `questionIds` |

Bulk add from a spreadsheet:

```bash
# CSV header: id,subject,chapter,question,option_a,option_b,option_c,option_d,answer,explanation
npm run import-csv -- my-questions.csv
npm run validate
```

A chapter with no questions shows as "coming soon" and gets no test page.

**Full-length NEET mock:** 180 questions (45 each from Physics, Chemistry, Botany,
Zoology), 200 minutes, 720 marks. Create it by listing 180 question ids in `mocks.json`
with `"durationMin": 200`.

**About the sample questions:** the 24 included questions are original and only
there to demonstrate the engine. Write your own, or license a question bank.
Do not copy questions or explanations from other websites: that is copyright
infringement, and every answer should be checked by a subject expert anyway.

## Previous year papers (PYQ)

Pages: `/previous-papers` (one card per paper: **Take as exam** or **Practice**) and
`/previous-papers/by-chapter` (every PYQ grouped by chapter, with its year).

- **Exam mode** is timed and uses the paper's real duration, +4/−1 marking and,
  for 2021–2024 style papers, the **Section B choice rule**: attempt any 10 of 15 in each
  subject; only the first 10 you answer (in question order) are marked and the rest show
  "Not counted". Maximum marks adjust automatically (e.g. 720 for a 200-question paper).
- **Practice mode** is untimed: the right answer and explanation appear as soon as you pick an option.
  Students can filter by subject.

### Adding a paper

1. **Papers list:** `content/papers.json` already lists NEET UG 2021–2025. Check each paper's
   `durationMin`, `expected` (total questions) and `sectionBLimit` against the official
   paper's instructions and edit if needed. Add a new entry for any other year.
2. **Questions:** add them to `content/questions.json` (or by CSV, see below) with these extra fields:

   | Field | Meaning |
   |-------|---------|
   | `paper` | the paper id, e.g. `neet-2024` |
   | `qno` | question number in that paper (keeps the original order) |
   | `section` | `"A"` or `"B"` (omit for papers without sections) |
   | `chapter` | the chapter slug, so it also appears under *by chapter* |
   | `image` | optional figure: a file in `public/`, e.g. `q/neet-2024/q37.png` |
   | `optionImages` | optional list of up to 4 images when options are diagrams or structures. Leave that option's text `""` |
   | `explanation` | optional for PYQs (shows "not added yet" if blank) |

3. **CSV:** copy `templates/pyq-template.csv`, fill one row per question, then
   `npm run import-csv -- yourfile.csv` and `npm run validate`.
4. **Images:** put diagrams in `public/q/<paper-id>/` (PNG or JPG, ideally under 100 KB).
   The validator checks that every image path exists.
5. Push. The `validate` step stops a deploy if a question number is repeated, an answer is out of
   range, a chapter slug is wrong, etc.

### Formulas

Write maths between dollar signs and it renders properly: `$v^2 = u^2 + 2as$`,
`$\text{H}_2\text{SO}_4$`, `$\dfrac{1}{2}mv^2$`. Use `$$...$$` for a centred block.
A line break in the text (`\n` in JSON) is kept.

### Where the questions come from (please read)

NEET question papers and answer keys are published by the National Testing Agency at nta.ac.in.
Use the official paper and the **official final answer key** as your source, credit it
(the `source` field on each paper does this), and check NTA's terms of use before republishing.
Write **your own explanations**: solutions from coaching institutes, books and other sites are
their copyright. Always double-check each answer against the final answer key, since NTA has
changed keys after challenges.

## Host it

This builds to a fully static site (`npm run build`), so hosting is cheap or free:

- **Vercel / Netlify / Cloudflare Pages:** push to GitHub, import the repo, deploy. Free tier is enough to start.
- **Your own server:** `npm run build && npm start` behind nginx, or add `output: "export"` to `next.config.js` and serve the `out/` folder from any static host.

Then point your domain at it.

## Limitations to know about

- Correct answers are included in the page's data, so a technical user could find them before submitting. That is fine for free practice. For paid or ranked tests, move scoring to a server (API route plus database).
- Attempt history is per browser. For accounts, leaderboards or analytics, add login (NextAuth) and a database (see the earlier `schema.sql` idea: users, attempts).
- Add Privacy Policy and Terms pages before running ads or collecting any user data.

## Preview on GitHub Pages (before Hostinger)

1. Create an empty repo on GitHub (e.g. `neet-test-hub`), then push this project to its `main` branch.
2. In the repo go to **Settings → Pages → Source → GitHub Actions**.
3. The included workflow (`.github/workflows/deploy.yml`) validates, builds and deploys on every push.
   Your preview appears at `https://<username>.github.io/<repo-name>/`.

The workflow sets `BASE_PATH` automatically, so the site works under the repo-name subpath.
For Hostinger or a custom domain, build without `BASE_PATH` (the default).
