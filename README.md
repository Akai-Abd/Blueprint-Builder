<div align="center">
  <img src="./public/logo-clean.jpg" alt="Blueprint Builder Logo" width="112" height="112" style="border-radius: 20px;" />

  <h1>Blueprint Builder</h1>

  <p>
    <strong>Visual Software Architecture &amp; Specification Builder</strong><br />
    <sub>Local-first 6-step blueprint configurator • 182 curated stack options • Offline templates or BYOK 6-provider AI • Repo-ready export</sub>
  </p>

  <p>
    <a href="https://nextjs.org/"><img src="https://img.shields.io/badge/Next.js-16.2-000000?style=flat-square&logo=next.js&logoColor=white" alt="Next.js 16.2" /></a>
    <a href="https://react.dev/"><img src="https://img.shields.io/badge/React-19.2-149ECA?style=flat-square&logo=react&logoColor=white" alt="React 19.2" /></a>
    <a href="https://www.typescriptlang.org/"><img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript 5" /></a>
    <a href="https://docs.pmnd.rs/zustand/"><img src="https://img.shields.io/badge/Zustand-5.0-E67E22?style=flat-square" alt="Zustand 5" /></a>
    <a href="https://sdk.vercel.ai/"><img src="https://img.shields.io/badge/Vercel_AI_SDK-7.0-6D28D9?style=flat-square&logo=vercel&logoColor=white" alt="AI SDK 7" /></a>
    <a href="https://vitest.dev/"><img src="https://img.shields.io/badge/Vitest-60_Passing-6E9F18?style=flat-square&logo=vitest&logoColor=white" alt="60 Vitest tests passing" /></a>
    <a href="#contributing--license"><img src="https://img.shields.io/badge/License-All_Rights_Reserved-64748B?style=flat-square" alt="All Rights Reserved" /></a>
  </p>

  <p>
    <a href="#why-blueprint-builder">Overview</a> •
    <a href="#workflow">Workflow</a> •
    <a href="#key-capabilities">Capabilities</a> •
    <a href="#generated-documents">Documents</a> •
    <a href="#quick-start">Quick Start</a> •
    <a href="#project-structure">Architecture</a>
  </p>
</div>

---

## Why Blueprint Builder

Starting a software project from a blank page means rewriting the same architecture notes, database drafts, API specs, user stories, and AI context files before writing a single line of code.

**Blueprint Builder** replaces manual specification boilerplate with a structured, searchable, local-first workspace:

* **Zero login friction** — create, search, duplicate, import, and resume projects directly in browser `localStorage` with continuous auto-save.
* **Works 100% offline or with your own LLM key** — deterministic stack-aware generators work out of the box, or plug in a key for **Google Gemini**, **OpenAI**, **Anthropic**, **Mistral**, **Groq**, or **Cohere**.
* **Repo-ready output in one click** — export a clean `.zip` containing `README.md`, `AGENTS.md`, `.env.example`, `docs/*.md`, and `blueprint.json`.

---

## Workflow

```mermaid
flowchart LR
  A["Dashboard (/)"] -->|"New / 5 Presets / Import JSON / ?shared="| B["6-Step Builder (/builder)"]
  B -->|"Search (Ctrl+K) · Recommendations · Validation · AI Assistant"| C["Review Screen"]
  C -->|"0 Errors"| D["Generate 11 Docs (AI BYOK or Offline Templates)"]
  D --> E["Export (ZIP · Markdown · PDF · JSON · Share URL)"]
```

---

## Key Capabilities

| Capability | Details |
| :--- | :--- |
| **6-Step Guided Builder** | **Project Basics** (+ optional domain entities/constraints), **Platforms** (`10` targets), **Technology** (`14` layers, `87` options), **Features** (`30`), **Integrations** (`26`), **Quality** (`7` categories, `39` standards) |
| **5 Quick-Start Presets** | Launch pre-configured architectures for **SaaS Web App**, **Backend API**, **AI Assistant**, **Mobile App**, or **CLI Tool** |
| **Dynamic Filtering & Search** | Project-type scoping across `10` `ProjectType`s, inline section search + `Selected only` filters, and `Ctrl/Cmd+K` Fuse.js fuzzy search with **Favorites** & **Recently Used** |
| **Recommendations & Validation** | Stack compatibility badges (`compatibleWith` + pairing rules) and `13` validation rules (`Error`, `Warning`, `Info`) with one-click section jumps |
| **Contextual AI Assistant** | Slide-over chat with `5` instant local quick actions, multi-turn live LLM chat, and one-click option toggle chips extracted safely from replies |
| **Resilient Persistence & Export** | `500ms` debounced auto-save with `pagehide`/switch flush, schema normalization (`normalizeBlueprint`), quota-safe writes, and UTF-8 safe `?shared=` links |

<details>
<summary><b>Explore the 6 Builder Stages &amp; 182 Catalog Options</b></summary>
<br />

1. **Project Basics** — Name, description, optional domain entities/constraints (`domainNotes`), project type (`10`), category (`12`), industry (`16`), target audience, and business model (`9`).
2. **Platforms** — Multi-select targets (`website`, `web-app`, `android`, `ios`, `desktop`, `api`, `browser-extension`, `ai-product`, `cli`, `custom`).
3. **Technology (`87` options across `14` layers)** — Frontend, Backend, Mobile Frameworks, Desktop Frameworks, Database, ORM / Data Layer, Authentication, Hosting, Storage, CDN, Cache, Queue / Message Broker, Search, and Monitoring.
4. **Features (`30` options)** — Authentication, Dashboard, Payments, AI Features, Multi-Tenancy, RBAC, Audit Logging, Real-time Collaboration, Webhooks, and more.
5. **Integrations (`26` options)** — Stripe, Razorpay, Paddle, Lemon Squeezy, Supabase, Firebase, AWS, Cloudinary, OpenAI, Anthropic, Google AI, Resend, PostHog, and more.
6. **Quality (`39` options across `7` categories)** — Security, Performance, SEO, Accessibility, Testing, Monitoring, and Deployment.

</details>

<details>
<summary><b>Supported BYOK AI Providers (6 Providers via Vercel AI SDK v7)</b></summary>
<br />

| Provider | Included Models |
| :--- | :--- |
| **Google (Gemini)** | `gemini-3-flash-preview`, `gemini-3.5-flash`, `gemini-2.5-flash`, `gemini-flash-latest`, `gemini-pro-latest` |
| **OpenAI** | `gpt-4o`, `gpt-4o-mini` |
| **Anthropic** | `claude-4-6-sonnet-latest`, `claude-3-5-sonnet-20240620`, `claude-3-haiku-20240307` |
| **Mistral** | `mistral-large-latest`, `mistral-small-latest` |
| **Groq** | `llama-3-70b-versatile`, `llama3-8b-8192` |
| **Cohere** | `command-r-plus`, `command-r` |

API keys are entered in-browser (`localStorage`), sent per request, and never required—missing keys or offline environments automatically fall back to deterministic local generators.

</details>

---

## Generated Documents

Select any subset of **11 specification documents**, edit Markdown inline, regenerate with AI refinements, or bundle everything into a repo-ready `.zip`:

```text
my-project.zip
├── README.md                 # Badges, stack-specific install/dev/test/build commands
├── AGENTS.md                 # AI coding assistant context, conventions & domain constraints
├── .env.example              # Tailored environment variables from selected tech & integrations
├── blueprint.json            # Full normalized blueprint configuration
└── docs/
    ├── prd.md                # Product Requirements Document
    ├── api-spec.md           # REST API endpoints derived from selected features
    ├── database.md           # PostgreSQL / MySQL / SQLite / Document schema
    ├── user-stories.md       # Prioritized user stories + checklists
    ├── acceptance-criteria.md# Testable Given / When / Then specs
    ├── architecture.md       # Mermaid system diagram & stack breakdown
    ├── tasks.md              # Phased engineering implementation checklist
    ├── testing.md            # Stack-matched unit, integration, E2E & perf plan
    └── deployment.md         # Prerequisites, build verification & launch checklist
```

---

## Quick Start

### 1. Clone and install

```bash
git clone https://github.com/Akai-Abd/Blueprint-Builder.git
cd Blueprint-Builder
npm install
```

### 2. Optional server-side API keys

No environment file is required for local/BYOK use. Create `.env.local` **only** if you want server-hosted fallback keys enabled:

```env
ALLOW_SERVER_API_KEYS=true
GOOGLE_GENERATIVE_AI_API_KEY=your_google_api_key
OPENAI_API_KEY=your_openai_api_key
ANTHROPIC_API_KEY=your_anthropic_api_key
MISTRAL_API_KEY=your_mistral_api_key
GROQ_API_KEY=your_groq_api_key
COHERE_API_KEY=your_cohere_api_key
```

### 3. Run & verify

```bash
npm run dev       # Start dev server at http://localhost:3000
npm test          # Run 12 test files / 60 Vitest unit & UI tests
npx tsc --noEmit  # TypeScript strict check
npm run lint      # ESLint check
npm run build     # Production Next.js build
```

---

## Project Structure

```text
src/
├── app/
│   ├── page.tsx                  # Dashboard (CRUD, presets, search, status filter, JSON import)
│   ├── builder/page.tsx          # Workspace loader (?id=, ?shared=, debounced auto-save flush)
│   └── api/{chat,generate}/      # Request-scoped AI SDK v7 endpoints (50 KB blueprint cap)
├── components/
│   ├── layout/                   # 3-pane BuilderLayout, LeftNavigation, MainPanel, RightSummaryPanel
│   ├── sections/                 # 6 section views + shared OptionListSection
│   ├── questions/                # OptionCard, SingleSelect, TextInput, SectionFilterBar
│   └── ...                       # AIAssistantPanel, AISettingsControl, ReviewScreen,
│                                 # GenerationScreen, ExportModal, SearchModal, ErrorBoundary
├── data/
│   ├── presets.ts                # 5 starter blueprint templates
│   └── options/                  # platforms, technologies, features, integrations, quality
├── lib/                          # catalog, question, search, recommendation, validation, progress,
│                                 # autoSave, generation, export, aiModels, aiSettings, aiProvider, aiAssistant
├── stores/blueprintStore.ts      # Zustand global store
└── types/blueprint.ts            # Domain models, createEmptyBlueprint, normalizeBlueprint
```

---

## Contributing & License

Contributions are welcome: fork the repo, create a branch, keep changes verified with `npm test`, `npx tsc --noEmit`, and `npm run lint`, and open a Pull Request.

© 2026 **ABDURRAHMAN**. All rights reserved.

<hr />
<div align="center">
  <sub>Built by <b>ABDURRAHMAN</b> • Blueprint Builder • All Rights Reserved</sub>
</div>
