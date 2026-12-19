# Python Series Notes — Teacher's Personal Live-Class Notes

A personal notes website made **only for the teacher's daily 8:30 PM live Python session**. Students will not use it. The full website language is **Hinglish** — simple and easy, exactly how the concepts are spoken in class.

Dark mode by default (easy on screen-share), purple + magenta TuteDude theme, big readable text with an **A− / A / A+** size toggle, works on mobile and laptop.

## Curriculum — 7 Days, 23 Topics

| Day | Topics |
|---|---|
| Day 1 | Python Basics, Variables, Data Types, Operators, Conditions (if-elif-else), Loops, Lists, Dictionaries |
| Day 2 | Strings, Tuples, Sets, List Comprehension |
| Day 3 | Functions, Lambda, Map/Filter, Modules |
| Day 4 | File Handling, Error Handling (try-except) |
| Day 5 | OOP — Class & Object, Inheritance |
| Day 6 | OOP Advanced, NumPy & Pandas Introduction |
| Day 7 | Revision, Quiz, Mini Project 🏆 |

**Every topic has 7 sections:** 1) Topic ka simple matlab (Hinglish) · 2) Syntax · 3) Code example with output (Copy button) · 4) Real-life example (board par samjhane ke liye) · 5) Common mistakes · 6) Students se poochhne wale 3 sawal with answers (click “Jawab dikhao” to reveal live) · 7) Interview tip.

Extras: 🔍 search bar (press `/`), day-wise cards on the home page (click a day → its notes open), topic chips, "On this page" scroll-spy TOC, `←`/`→` keyboard navigation, Print / Save-as-PDF.

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
```

No password — the site opens directly.

## Deploy on GitHub (no password — direct open)

The site has **no password gate** — it opens directly. It is a personal site, so only share the link with yourself.

**Live site:** https://bhushan230.github.io/python-series-notes/ (GitHub Pages, served from the `gh-pages` branch)

Already deployed. To redeploy after editing notes/code:

```bash
# 1) push source changes
git add -A && git commit -m "Update notes" && git push origin main

# 2) rebuild + push the built site to gh-pages
npm run build
rm -rf /tmp/opencode/pnotes-pages
git clone https://github.com/bhushan230/python-series-notes.git /tmp/opencode/pnotes-pages
cd /tmp/opencode/pnotes-pages
git checkout gh-pages
rm -rf assets index.html favicon.svg .nojekyll
cp -r ~/python-series-notes/dist/* . && touch .nojekyll
git add -A && git commit -m "Redeploy site" && git push origin gh-pages
```

(Ajust the clone path to your machine.) Vercel/Netlify also work by importing the repo (Vite, output `dist`), but GitHub Pages is the live deployment.

## Editing notes

All content is in `src/data/`:
- `day12.js` — Day 1 & Day 2 (detailed)
- `day37.js` — Day 3–7
- `notes.js` — merges both + `DAY_META` (day titles shown on home cards)

Each note object: `id, day, title, tagline, minutes, meaning[] (Hinglish paragraphs), syntax, codeExample, codeOutput, realLife, commonMistakes[], askStudents[{q,a}] ×3, interviewTip`. Edit and the sidebar/home update automatically.

## Tech

React + Vite + Tailwind CSS (v4) + lucide icons · No backend/database needed.
