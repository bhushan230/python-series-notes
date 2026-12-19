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

Local demo password: **`teacher123`** (change with `VITE_SITE_PASSWORD` in `.env.local` — demo only, see Security).

## Deploy on Vercel with password protection (only for you)

This project includes **real server-side password protection** for Vercel:

- `middleware.js` (Edge Middleware) checks a signed HttpOnly cookie on every request and redirects unauthenticated visitors to `/login.html`.
- `api/login.js` (Serverless Function) verifies the password **server-side** against the `ADMIN_PASSWORD` environment variable and sets the cookie. The password never ships in the frontend bundle.

**Steps:**

1. Push this folder to GitHub (any private repo works), then in [vercel.com](https://vercel.com): **Add New → Project → Import** the repo. Framework auto-detects as Vite.
2. Before the first deploy (or right after), go to **Project → Settings → Environment Variables** and add:
   - `ADMIN_PASSWORD` — your real password (keep it secret)
   - `AUTH_SECRET` — a long random string (e.g. generated with `openssl rand -hex 32`)
3. **Deploy.** Open the Vercel URL — you'll land on the teacher login page; enter the password and you're in (cookie lasts 30 days).
4. Share the URL with nobody else; students don't need it.

> Without those two env vars the middleware passes through and only the in-app demo gate applies — set them before sharing the link with anyone.

Also works on any static host without the env vars (in-app demo gate only), but Vercel is the recommended password-protected deployment.

## Editing notes

All content is in `src/data/`:
- `day12.js` — Day 1 & Day 2 (detailed)
- `day37.js` — Day 3–7
- `notes.js` — merges both + `DAY_META` (day titles shown on home cards)

Each note object: `id, day, title, tagline, minutes, meaning[] (Hinglish paragraphs), syntax, codeExample, codeOutput, realLife, commonMistakes[], askStudents[{q,a}] ×3, interviewTip`. Edit and the sidebar/home update automatically.

## Tech

React + Vite + Tailwind CSS (v4) + lucide icons · Vercel Edge Middleware + Serverless login API (password protection) · No backend/database needed.
