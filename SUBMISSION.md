# Submission Summary — AJAIJA docs

## Links (Fill Before Submitting)
- **Google Drive Folder:** `[ADD GOOGLE DRIVE FOLDER LINK HERE]`
- **Live Product URL:** `[ADD DEPLOYED URL HERE]`
- **Walkthrough Video URL:** `[ADD LOOM OR YOUTUBE URL HERE]` (also in [WALKTHROUGH_URL.txt](./WALKTHROUGH_URL.txt))

## Demo Accounts for Reviewers
All accounts share the configured `DEMO_PASSWORD` environment variable (default local value in `server/.env.example`: `demo123`; note the exact value configured on the live deployment here before submitting: `[CONFIRM LIVE DEMO_PASSWORD]`).

- `saurabh@demo.com` (Saurabh)
- `priya@demo.com` (Priya)
- `alex@demo.com` (Alex)

### Suggested 2-Minute Reviewer Flow
1. Sign in as `saurabh@demo.com`.
2. Create a **Blank document** or pick **Meeting notes** from the template gallery.
3. Rename the title, apply formatting (headings, bold, italic, underline, strikethrough, list, quote, code block), wait for **Saved** (or press `Ctrl+S`), and refresh the page to verify persistence.
4. Return home and upload a `.txt` or `.md` file (max 1 MB) using the upload button or drag-and-drop.
5. Open a document → click **Share** → share with `priya@demo.com`.
6. Sign out, sign in as `priya@demo.com`, filter by **Not owned by me**, confirm the **Shared** badge / `Shared by Saurabh` label, open and edit the document.

## Exactly What Is Included
- `client/` — React 18 + Vite 6 + TipTap v2 frontend (`AJAIJA docs` Google Docs-style UI, icons, menus, toolbar, ruler, outline sidebar, share modal, word count & shortcuts dialogs, responsive & print CSS).
- `server/` — Express 5 + Mongoose 8 API, JWT auth middleware, access-control helpers, HTML sanitization, `.txt`/`.md` import, static SPA serving, and `server/tests/core.test.js` automated tests.
- `package.json` — Root build, start, and test scripts (`npm run build`, `npm start`, `npm test`).
- `render.yaml` — Single-service Render deployment configuration.
- `README.md` — Local setup, env vars, demo accounts, deployment guide, API overview.
- `ARCHITECTURE.md` — Architecture diagram, data model, tradeoffs, and prioritization.
- `AI_WORKFLOW.md` — AI tools used, speedups, rejections/edits, and verification summary.
- `SUBMISSION.md` — This file.
- `WALKTHROUGH_URL.txt` — Walkthrough video URL placeholder & recording checklist.
- `.gitignore` — Excludes `node_modules`, `dist`, and `.env` (no secrets committed).

## Local Run Instructions
```bash
cp server/.env.example server/.env   # set MONGODB_URI, JWT_SECRET, DEMO_PASSWORD
npm run build                        # installs server + client deps and builds client/dist
npm start                            # starts Express on http://localhost:5000
npm test                             # runs automated tests (node --test)
```

## Status Summary
- **Working:** Document creation (blank + 4 templates), rename, rich-text editing & formatting, autosave + sequential queue + `Ctrl+S`, `.txt`/`.md` upload (max 1 MB) with sanitization & validation, sharing by email with owner/editor visibility, Grid/List dashboard with search/filter/sort, MongoDB persistence, `.html`/`.txt` download, print stylesheet, automated unit + HTTP validation tests.
- **Incomplete / Intentionally Excluded:** Real-time collaborative cursors (last save wins), comments/suggestions, version history, `.docx`/`.pdf` import, unsharing/deletion, granular viewer roles, production per-user auth.
- **Next With 2–4 More Hours:** Unshare & delete flows with confirmations, document version snapshots & restore, per-user hashed passwords + registration, `.md` export & `.docx` import, and full end-to-end tests with an in-memory MongoDB server.
