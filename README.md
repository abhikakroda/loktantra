# Loktantra (लोकतंत्र) — Election education

A **nonpartisan**, multipage web guide to **India’s electoral process**: registration, types of elections, history, glossary, FAQ, and a short quiz. The site is educational only; it does not endorse parties or candidates and is **not affiliated** with the Election Commission of India (ECI).

---

## What this project does


| Area          | Description                                                                                                                                   |
| ------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| **Audience**  | Anyone who wants clear, calm explanations of how Indian elections work.                                                                       |
| **Content**   | Static educational copy plus structured data in `src/lib/constants.ts` (and related modules).                                                 |
| **Languages** | English by default; Hindi UI strings and toggles where implemented via `LanguageContext`.                                                     |
| **Assistant** | Optional **Google Gemini**–powered chat widget (`ElectionAssistant`) backed by `POST /api/assistant`. Disabled until `GEMINI_API_KEY` is set. |


---

## Tech stack and tools


| Layer         | Choice                                                                                                                                                            |
| ------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Framework** | [Next.js](https://nextjs.org/) **16** (App Router, React Server Components where applicable).                                                                     |
| **UI**        | [React](https://react.dev/) 19, [Tailwind CSS](https://tailwindcss.com/) v4 (`@import "tailwindcss"` in `src/app/globals.css`), PostCSS (`@tailwindcss/postcss`). |
| **Language**  | TypeScript.                                                                                                                                                       |
| **AI**        | `[@google/generative-ai](https://www.npmjs.com/package/@google/generative-ai)` in `src/app/api/assistant/route.ts`.                                               |
| **Fonts**     | Google Fonts: Cormorant Garamond, DM Sans, Noto Serif Devanagari, Noto Sans, Space Mono (see `src/app/layout.tsx`).                                               |


**Tools you use to build and run this project**

1. **Node.js** (LTS recommended, e.g. 20.x) and **npm** — install dependencies and run scripts.
2. **Git** — version control.
3. **A modern browser** — Chrome, Firefox, Safari, or Edge for local testing at `http://localhost:3000`.
4. **Code editor** — e.g. VS Code or **Cursor** (optional); follow `AGENTS.md` / `CLAUDE.md` if your team uses agent rules for Next.js 16.
5. **Google AI Studio / Google Cloud** (optional) — create an API key for Gemini if you want the election assistant to work.
6. **Deployment host** (optional) — e.g. [Vercel](https://vercel.com/) or any Node-compatible platform for `next build` + `next start`.

No Docker or database is required for the default static experience.

---

## Repository layout (high level)

```
src/
├── app/
│   ├── layout.tsx          # Root layout: fonts, metadata, global CSS, wraps ClientShell
│   ├── globals.css         # Theme tokens, spectrum/tricolor utilities, layout helpers
│   ├── page.tsx            # Home: hero, stats, explore cards, CTA
│   ├── elections/page.tsx  # Election types + Lok Sabha table
│   ├── voter-registration/page.tsx
│   ├── timeline/page.tsx
│   ├── quiz/page.tsx
│   ├── faq/page.tsx
│   ├── glossary/page.tsx
│   ├── future-force-avr/page.tsx   # Concept / discussion page
│   └── api/assistant/route.ts      # Gemini streaming API
├── components/
│   ├── ClientShell.tsx       # Nav, footer, language + assistant hosts
│   ├── PageHero.tsx          # Shared inner-page hero (bilingual-aware)
│   ├── HomeExploreCards.tsx
│   ├── GatewayMotif.tsx      # Decorative SVG (spectrum / gateway motif)
│   ├── ElectionAssistant.tsx
│   ├── LanguageCornerSelector.tsx
│   └── …
├── context/LanguageContext.tsx
└── lib/
    ├── constants.ts          # FAQ, glossary, timeline, quiz, election data, languages
    └── homeDestinations.ts   # Home “Explore” card metadata
```

---

## How to execute (local development)

### 1. Prerequisites

- Node.js **18+** (20 LTS recommended).  
- npm (bundled with Node).

Verify:

```bash
node -v
npm -v
```

### 2. Install dependencies

From the project root (`election-education/`):

```bash
npm install
```

### 3. Environment variables (optional assistant)

To enable the **Election assistant** (Gemini):

1. Create a file named `**.env.local`** in the project root (same level as `package.json`).
2. Add:

```bash
GEMINI_API_KEY=your_key_here
```

Get a key from [Google AI Studio](https://aistudio.google.com/apikey) or your Google Cloud project, depending on how you provision Gemini.

If `GEMINI_API_KEY` is missing, the assistant API returns **503** and the UI should still load; the widget will show an error when sending a message.

> **Security:** Never commit `.env.local`. It is gitignored by default in Next.js projects.

### 4. Run the dev server

```bash
npm run dev
```

Open **[http://localhost:3000](http://localhost:3000)** in your browser.

### 5. Production build (smoke test)

```bash
npm run build
npm run start
```

`npm run build` runs TypeScript checks and produces an optimized build. `npm run start` serves it on port **3000** by default.

### 6. Lint

```bash
npm run lint
```

---

## NPM scripts


| Script      | Command         | Purpose                                          |
| ----------- | --------------- | ------------------------------------------------ |
| **Develop** | `npm run dev`   | Next.js dev server (Turbopack in this template). |
| **Build**   | `npm run build` | Production build.                                |
| **Start**   | `npm run start` | Serve the production build locally.              |
| **Lint**    | `npm run lint`  | ESLint (Next.js config).                         |


---

## Execution plan (what to do in order)

Use this as a checklist for onboarding or shipping.

1. **Clone** the repository and `cd` into it.
2. **Install** with `npm install`.
3. **Configure** `.env.local` if you need the Gemini assistant.
4. **Develop** with `npm run dev`; edit routes under `src/app/` and shared UI under `src/components/`.
5. **Verify** with `npm run build` before merging or deploying.
6. **Deploy** by pushing to your Git host and connecting to Vercel (or run `npm run build && npm run start` on your server). Set `GEMINI_API_KEY` in the host’s environment variables if the assistant should work in production.
7. **Content updates** — most copy and structured lists live in `src/lib/constants.ts` and `src/lib/homeDestinations.ts`; pages import those modules.

---

## Design and UX notes (short)

- **Visual direction:** Calm “parchment and ink” base with a **blue→warm spectrum** accent (inspired by contemporary Indian tech branding patterns such as Sarvam’s published spectrum language — not their assets).  
- **Accessibility:** Shared `.ui-focus` keyboard focus style in `globals.css`; prefer keeping interactive elements using it.  
- **Global CSS** must be imported from the **root server** `layout.tsx` (not from a client-only root layout) so Tailwind and tokens load correctly.

---

## Official references (for users, not automated)

- **NVSP (registration):** [https://www.nvsp.in](https://www.nvsp.in)  
- **ECI:** [https://eci.gov.in](https://eci.gov.in)

Data on the site is summarized from public sources; always verify current rules and dates on official portals.

---

## Agent / maintainer note (Next.js 16)

This repo’s `AGENTS.md` states that **Next.js 16** may differ from older docs. When changing routing, metadata, or APIs, check the in-repo Next guide under `node_modules/next/dist/docs/` or the official Next.js 16 release notes.

---

## License / usage

Project is `private` in `package.json`; adjust license and visibility to match your organisation. Educational use should stay **nonpartisan** and aligned with the assistant system prompt in `src/app/api/assistant/route.ts`.