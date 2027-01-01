# Architecture Note — AJAIJA docs

## Goal & Prioritization
Under a 4–6 hour timebox, I prioritized a coherent, reliable vertical slice over broad shallow features:

1. **Responsive rich-text editing & Google Docs familiarity** — clean UI, reliable formatting, fast save/reopen loop.
2. **Safe file import** — turning `.txt` and `.md` uploads into real editable documents while sanitizing HTML.
3. **Clear ownership & sharing logic** — explicit server-side access checks (`owner` / `sharedWith`), unmistakable owned vs. shared UX.
4. **Simple single-service deployment** — Express serves both `/api` and the built Vite SPA from one origin (no CORS headaches, one free-tier service).

Intentionally deferred: real-time CRDT/WebSocket co-editing, comments, version history, `.docx` parsing, unsharing/deletion, and full production auth.

## System Architecture

```mermaid
flowchart LR
  Browser["React 18 + TipTap SPA (client/)"]
  Express["Express 5 API + Static SPA (server/)"]
  Mongo["MongoDB Atlas (Mongoose)"]

  Browser -- "REST JSON + Bearer JWT" --> Express
  Browser -- "multipart/form-data (.txt/.md)" --> Express
  Express -- "Documents & Users" --> Mongo
```

- **Frontend (`client/`):** Vite 6, React 18, React Router 6, TipTap v2 (`StarterKit` + `Underline`), custom Material 3 stylesheet, inline SVG icons (zero icon-library bloat).
- **Backend (`server/`):** Express 5, Mongoose 8, `jsonwebtoken`, `multer` (memory storage, 1 MB cap), `marked`, `sanitize-html`, `dotenv`.
- **Testing:** Built-in `node:test` + `node:assert/strict` (no extra test framework dependencies).

## Data Model

- **`User`** (`server/src/models/User.js`)
  - `name` (String, required)
  - `email` (String, required, unique, lowercase)
- **`Document`** (`server/src/models/Document.js`)
  - `title` (String, default `'Untitled document'`, trimmed, max 120 chars)
  - `content` (String, sanitized HTML)
  - `owner` (ObjectId → `User`, required, indexed)
  - `sharedWith` (`ObjectId[]` → `User`)
  - `createdAt`, `updatedAt` (Mongoose `timestamps: true`)

## Key Engineering Decisions & Tradeoffs

### 1. HTML Sanitization Allowlist as a Single Contract
`server/src/utils/content.js` runs `sanitize-html` on both `PATCH /api/documents/:id` and Markdown imports:
- Allowed tags: `p`, `br`, `strong`, `em`, `u`, `s`, `h1`, `h2`, `h3`, `ul`, `ol`, `li`, `blockquote`, `code`, `pre`, `hr`.
- `allowedAttributes: {}` strips all inline styles and event handlers (preventing stored XSS).

**Frontend tradeoff:** The toolbar and menu bar deliberately expose *only* formatting controls that survive sanitization (plus view-only controls like zoom, ruler, and outline). Controls such as font color, highlight, or text alignment were excluded so users never apply formatting that silently disappears on reload.

### 2. Sequential Autosave Queue
`client/src/pages/EditorPage.jsx` batches changes with a 700 ms debounce and chains `PATCH` requests onto a `Promise` queue (`queue.current`):
- Guarantees an older slow request can never overwrite a newer edit.
- On failure, unsent fields are merged back into `pending.current` (preserving newer local edits) and a clickable **Retry save** pill appears.
- `Ctrl+S` flushes immediately; `beforeunload` warns if unsaved edits exist; unmount flushes pending edits when navigating away.
- Editor component is keyed by `doc._id` so switching documents cleanly resets local state and TipTap state.

### 3. Access Control & Predictable Errors
- `server/src/utils/access.js` centralizes `isOwner()` and `canAccess()` (handling both raw ObjectIds and populated user objects).
- `router.param('id', ...)` returns `404 Document not found` for both invalid IDs and unauthorized access so document existence is not leaked.
- Only owners may call `POST /api/documents/:id/share`; non-owners receive `403`.
- Multer memory storage avoids writing untrusted files to disk and enforces a 1 MB limit with a clear `400` error.

### 4. Lightweight Demo Authentication
Seeded users (`saurabh@demo.com`, `priya@demo.com`, `alex@demo.com`) authenticate with a shared `DEMO_PASSWORD` env var and receive a 1-day JWT. This keeps reviewer testing effortless without requiring account registration flows.

### 5. Single-Service Production Build
Express serves `client/dist/` directly with an Express 5 SPA fallback (`/{*path}`), so running `npm run build && npm start` runs the full app on one port with zero CORS configuration.

### 6. Known Limitations
- **Concurrency:** Last-write-wins at the document level; simultaneous edits from two tabs will overwrite each other.
- **No unshare / delete:** Sharing uses `$addToSet` (idempotent grant); revocation and deletion are next-sprint items.
- **Export format:** Client supports print-to-PDF (`@media print`), `.html`, and `.txt` export; `.md` export is not yet added.
