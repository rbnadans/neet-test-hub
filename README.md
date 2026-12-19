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
