# AI-Native Workflow Note — AJAIJA docs

## AI Tools Used
- **Google Antigravity** (AI coding assistant) inside the workspace for codebase auditing, frontend redesign, targeted backend validation fixes, automated test expansion, and documentation drafting.

## Where AI Materially Sped Up Work
1. **Full frontend redesign (`client/`):** Turned an 18-line minimal stylesheet and emoji-based interface into a modular Google Docs-style workspace (`Icons.jsx`, `Avatar.jsx`, `Toolbar.jsx`, `MenuBar.jsx`, `Ruler.jsx`, `OutlineSidebar.jsx`, `ShareModal.jsx`, `EditorDialogs.jsx`, `Dashboard.jsx`, `Login.jsx`, and tokenized `styles.css`) without adding any npm packages.
2. **Backend-to-UI alignment:** Audited `server/src/utils/content.js`, `server/src/routes/documents.js`, and `server/src/routes/auth.js` before coding so every new UI control matched real server capabilities and API contracts.
3. **Edge-case hardening & testing:** Quickly expanded `server/tests/core.test.js` from 2 unit checks to unit + live HTTP validation tests using Node's built-in `node:test` and `fetch`.
4. **Documentation:** Drafted structured `README.md`, `ARCHITECTURE.md`, `SUBMISSION.md`, and `render.yaml` aligned directly with the codebase.

## What Was Changed, Constrained, or Rejected
- **Rejected unsupported formatting controls:** Google Docs includes font family, font size, text color, highlight, and text alignment — I deliberately did *not* add those because `server/src/utils/content.js` sets `allowedAttributes: {}` in `sanitize-html` and would silently strip inline `style` attributes on save.
- **Replaced native browser dialogs:** Replaced `prompt()` / `alert()` in the sharing flow with a proper accessible `ShareModal` with inline feedback and `Copy link`, and replaced the unstyled native file input with a styled `.txt / .md (max 1 MB)` upload button plus drag-and-drop.
- **Caught & fixed real UI bugs after first build:**
  - Dropdown menus in `.toolbar-scroll` and `.menubar` were clipped by `overflow-x: auto` on narrow viewports → switched to `flex-wrap: wrap; overflow: visible`.
  - `.dash-search` lacked a transparent default border, causing a `1px` jump on `:focus-within` → added `border: 1px solid transparent`.
  - Mobile empty-editor placeholder offset (`24px` vs `28px`) didn't match `.ProseMirror` padding → aligned both to `clamp(28px, 8vw, 96px)`.
  - Dashboard `dragleave` fired on child elements → switched to `!e.currentTarget.contains(e.relatedTarget)`.
  - Keyed `<Editor key={doc._id} />` and reset state on route `:id` change so `File → New document` cleanly reinitializes TipTap state.
- **Caught & fixed backend validation gaps:**
  - Login & share routes didn't guard against empty/whitespace-only inputs (previously passing `'undefined'` or `''` into Mongo queries).
  - Uploading a filename like `.txt` resulted in an empty title instead of `'Untitled document'`.
  - Oversized file uploads returned raw Multer wording instead of `'File exceeds the 1 MB upload limit'`.
  - Kept credentials out of tracked source files (`server/.env.example`, `Login.jsx`) and flagged rotation of `JWT_SECRET` and DB password before public deployment.
- **Kept scope tight:** Avoided introducing WebSockets, unrequested npm libraries, or fake unimplemented buttons (e.g., no non-functional "Remove collaborator" button since the backend does not expose unsharing).

## How Correctness, UX, and Reliability Were Verified
- **Production build checks:** Ran `npm run build --prefix client` after each UI pass to ensure zero bundler/JSX/CSS errors and clean asset generation in `client/dist/`.
- **Automated tests:** Ran `npm test` (`node --test`) verifying:
  - `isOwner()` and `canAccess()` for raw and populated IDs, denying unauthorized users.
  - `clean()` preserves allowed formatting tags (`h1`, `strong`, `em`, `u`, `s`, `blockquote`, `pre`, `code`, `hr`) and strips `<script>`, `onerror`, `onclick`, and `style`.
  - `fileToHtml()` imports `.md` and escapes `.txt` (including CRLF), while rejecting `.pdf` and `.docx`.
  - Express HTTP smoke checks confirm `401` on unauthenticated `/api/documents`, `400` on empty login payloads, and `404` on unknown `/api/*` routes.
- **Env verification:** Verified `server/src/config/env.js` loads `server/.env` cleanly when run from `server/` (matching `npm start`).
- **Manual steps remaining for final submission:** Live Atlas smoke test + public Render deployment URL, interactive browser click-through (login, template create, autosave reload, `.md`/`.txt` upload, sharing across two demo accounts), and recording the 3–5 minute walkthrough video.
