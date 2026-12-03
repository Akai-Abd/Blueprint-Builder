<div align="center">
  <img src="./public/logo-clean.jpg" alt="Blueprint Builder Logo" width="120" height="120" />

  <h1 style="margin: 0;">Blueprint Builder</h1>

  <p>
    <strong>Guided Software Architecture &amp; Specification Builder (Local-First + Optional BYOK AI)</strong>
  </p>

  <p>
    <a href="https://nextjs.org/"><img src="https://img.shields.io/badge/Next.js-16.2-000000?style=for-the-badge&logo=next.js" alt="Next.js" /></a>
    <a href="https://react.dev/"><img src="https://img.shields.io/badge/React-19.2-0A7EA4?style=for-the-badge&logo=react&logoColor=white" alt="React" /></a>
    <a href="https://www.typescriptlang.org/"><img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" /></a>
    <a href="https://sdk.vercel.ai/"><img src="https://img.shields.io/badge/AI_SDK-7.0-8A2BE2?style=for-the-badge&logo=vercel" alt="AI SDK" /></a>
    <a href="https://docs.pmnd.rs/zustand/getting-started/introduction"><img src="https://img.shields.io/badge/Zustand-5.0-F96F20?style=for-the-badge" alt="Zustand" /></a>
  </p>

  <p>
    <a href="#overview">Overview</a> •
    <a href="#key-features">Features</a> •
    <a href="#technology-stack">Tech Stack</a> •
    <a href="#project-structure">Structure</a> •
    <a href="#getting-started">Getting Started</a> •
    <a href="#testing--checks">Testing</a>
  </p>
</div>

---

## Overview

**Blueprint Builder** turns project ideas into structured architecture specs and implementation docs without starting from a blank page. Configure a project across 6 guided sections (or start from 5 built-in presets), validate stack compatibility in real time, and generate **11 implementation-ready Markdown documents** either offline via stack-aware templates or with your own LLM API key.

Everything drafts and persists locally in the browser (`localStorage`) with zero login friction, and exports directly into a repo-ready `.zip` bundle (`README.md`, `AGENTS.md`, `.env.example`, `docs/*.md`, `blueprint.json`), Markdown, printable PDF, JSON, or shareable URLs.

---

## Key Features

* **6-Step Guided Workflow & 5 Quick-Start Presets:** Configure **Project Basics** (including optional domain entities & constraints), **Platforms** (`10` targets), **Technology** (`14` categories, `87` options across web, mobile, desktop, backend, data, infra), **Features** (`30` options), **Integrations** (`26` options), and **Quality** (`7` categories, `39` options) — or launch from `SaaS Web App`, `Backend API`, `AI Assistant`, `Mobile App`, or `CLI Tool` presets.
* **Dynamic Filtering & Instant Search:** Automatically scopes categories and options to your chosen `ProjectType`, includes inline section search + `Selected only` filters, and provides global `Ctrl/Cmd+K` fuzzy search (`fuse.js`) with **Favorites** and **Recently Used** history.
* **Smart Recommendations & Validation:** Surfaces stack compatibility badges, detects missing layers/pairings across `13` rules (`Error`, `Warning`, `Info`), and tracks weighted completion progress per section.
* **Offline + BYOK Multi-Provider AI Assistant:** Slide-over assistant supporting **Google Gemini**, **OpenAI**, **Anthropic**, **Mistral**, **Groq**, and **Cohere** via Vercel AI SDK v7 (`@ai-sdk/*`), with one-click option chips, instant local quick actions, and automatic offline fallback.
* **11 Stack-Aware Generated Documents:** Produces **PRD**, **README**, **API Specification**, **Database Design**, **User Stories**, **Acceptance Criteria**, **Architecture Overview** (with Mermaid diagram), **Task Breakdown**, **Testing Plan**, **Deployment Guide**, and **AI Context File** (`AGENTS.md`) — with inline editing, single-doc AI refinement, and persistent saved drafts.
* **Repo-Ready Export & Share Links:** Export `.zip` archives via `jszip`, combined `.md`, printable HTML/PDF, `.json` backups, or UTF-8 safe `?shared=` URLs with automatic schema normalization on import.

---

## Technology Stack

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **Framework** | Next.js 16.2 (App Router), React 19.2 | Pages, API routes, and UI |
| **Language** | TypeScript 5 | Strict static typing |
| **State** | Zustand 5 | Blueprint store & `localStorage` auto-save |
| **Search & Export** | `fuse.js`, `jszip` | Fuzzy option search & ZIP bundling |
| **AI Integration** | Vercel AI SDK v7 (`ai`, `@ai-sdk/*`) | 6-provider chat & document generation |
| **Testing** | Vitest 4, React Testing Library | Unit & UI regression tests |

---

## Project Structure

```text
src/
├── app/
│   ├── page.tsx                  # Dashboard (CRUD, presets, search, status filter, JSON import)
│   ├── builder/page.tsx          # Workspace loader (?id=, ?shared=, debounced auto-save flush)
│   └── api/{chat,generate}/      # BYOK / opt-in server-key AI endpoints
├── components/
│   ├── layout/                   # 3-pane BuilderLayout, LeftNavigation, MainPanel, RightSummaryPanel
│   ├── sections/                 # 6 section views + shared OptionListSection
│   ├── questions/                # OptionCard, SingleSelect, TextInput, SectionFilterBar
│   └── ...                       # AIAssistantPanel, AISettingsControl, ReviewScreen, GenerationScreen, ExportModal, SearchModal
├── data/
│   ├── presets.ts                # 5 starter blueprint templates
│   └── options/                  # platforms, technologies, features, integrations, quality
├── lib/                          # catalog, question, search, recommendation, validation, progress,
│                                 # autoSave, generation, export, aiModels, aiSettings, aiProvider, aiAssistant
├── stores/blueprintStore.ts      # Zustand store actions & selectors
└── types/blueprint.ts            # Domain types, createEmptyBlueprint, normalizeBlueprint
```

---

## Getting Started

### 1. Clone and install

```bash
git clone https://github.com/Akai-Abd/Blueprint-Builder.git
cd Blueprint-Builder
npm install
```

### 2. Optional environment variables

By default, Blueprint Builder runs fully locally and lets users enter their own API key in the UI (`localStorage`, forwarded per request). Create `.env.local` **only** if you want server-hosted fallback keys enabled:

```env
ALLOW_SERVER_API_KEYS=true
GOOGLE_GENERATIVE_AI_API_KEY=your_google_api_key
OPENAI_API_KEY=your_openai_api_key
ANTHROPIC_API_KEY=your_anthropic_api_key
MISTRAL_API_KEY=your_mistral_api_key
GROQ_API_KEY=your_groq_api_key
COHERE_API_KEY=your_cohere_api_key
```

### 3. Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Testing & Checks

```bash
npm test          # Run Vitest unit & UI regression suite (12 files, 60 tests)
npm run test:watch
npx tsc --noEmit  # TypeScript check
npm run lint      # ESLint
npm run build     # Production build
```

---

## Contributing

1. Fork the repository and create a feature branch (`git checkout -b feature/your-feature`).
2. Keep changes minimal and covered by Vitest tests, `tsc --noEmit`, and `npm run lint`.
3. Open a Pull Request describing the change.

## License

Distributed under the MIT License. See [`LICENSE`](./LICENSE) for details.

<hr/>
<div align="center">
  <sub>Built by ABDURRAHMAN • Blueprint Builder</sub>
</div>
