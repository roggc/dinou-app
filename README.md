# Dinou Starter App

This project was bootstrapped with [`create-dinou`](https://github.com/roggc/dinou).

It is a full-stack **React 19** application powered by **Dinou**, featuring native React Server Components (RSC), progressive streaming SSR, end-to-end compile-time type-safe routing, 3D layered caching (layouts, `<DinouCacheSlot>`, and PPR), and universal "Deploy Everywhere" portability with reversible `eject` / `uneject`.

---

## 🚀 Getting Started

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see your application.

> **Port collision handling:** If port `3000` (or its HMR port `3001`) is already in use, Dinou automatically prompts an interactive port selector to launch on the next available port pair (e.g. `3002`).

Start editing by modifying `src/page.tsx`. When you're ready for a blank slate, delete the single `src/(example-to-delete)/` folder and replace the contents of `src/page.tsx` (`src/layout.tsx` requires no changes).

---

## 📂 Project Structure

Dinou uses a **file-system router** under `src/` with compile-time type safety. Only folders containing a `page.*` file become URL routes:

```text
.
├── public/                        # Unhashed static assets served at root URL (favicon, manifest, robots.txt)
├── src/
│   ├── (example-to-delete)/       # Self-contained starter route group (delete this folder to start blank)
│   │   ├── assets/                # Bundled & fingerprinted logos
│   │   ├── components/            # Starter UI & Async Server Component cards
│   │   ├── guide/[topic]/         # Dynamic route (/guide/:topic — group omitted from URL)
│   │   ├── server-functions/      # Example "use server" Flight RPC action
│   │   └── my-page.tsx            # Server Component rendered by src/page.tsx
│   ├── globals.css                # Tailwind CSS v4 entry
│   ├── layout.tsx                 # Clean root layout (zero imports from the starter folder)
│   └── page.tsx                   # Home route (/)
├── .dinou/                        # Build outputs, generated types & contextual "./dinou" modules
├── dinou-env.d.ts                 # Ambient asset & environment TypeScript declarations
├── dinou.config.ts                # Plugins, onRequest middleware, storage, PPR/ISG & compiler config
├── package.json
└── tsconfig.json
```

### Routing Conventions
- `src/page.tsx` → `/`
- `src/about/page.tsx` → `/about`
- `src/blog/[slug]/page.tsx` → `/blog/:slug` (`{ slug: string }`)
- `src/shop/[[category]]/page.tsx` → `/shop` or `/shop/:category` (`{ category?: string }`)
- `src/docs/[...slug]/page.tsx` → `/docs/*` (`{ slug: string[] }`)
- `src/files/[[...path]]/page.tsx` → `/files` or `/files/*` (`{ path: string[] }`)
- `src/(marketing)/pricing/page.tsx` → `/pricing` (route group omitted from URL)
- `src/dashboard/@analytics/page.tsx` → parallel slot passed as `analytics` prop into `src/dashboard/layout.tsx`
- `src/_archived/` → underscore-prefixed folders are **completely excluded** from routing, bundlers, and Server Functions.

---

## 🔒 End-to-End Type-Safe Routing

Dinou scans `src/` automatically in dev and production builds (or manually via `npm run typegen`), generating `.dinou/types/routes.d.ts` and route-contextual `.dinou/routes/<dir>/dinou.{js,d.ts}` modules with **zero runtime overhead**:

```tsx
// src/(example-to-delete)/guide/[topic]/page.tsx (Server Component)
import { Link, type PageProps } from "./dinou";

export default function GuideTopicPage({ params }: PageProps) {
  // params.topic is inferred automatically as string
  return (
    <article>
      <h1>{params.topic}</h1>
      <Link href="/">Back home</Link>
    </article>
  );
}
```

---

## 🛠️ Scripts & Commands

Dinou is **bundler-agnostic**, supporting **Esbuild** (default), **Rollup**, and **Webpack** with full feature parity. Core scripts are in `package.json`, and every bundler/runtime/binary target is available directly via `npx dinou <command>`:

### Core Scripts (`package.json`)
```bash
npm run dev              # Development server (Esbuild + in-memory VFS + HMR)
npm run build            # Production build + SSG (Node.js)
npm start                # Start production Node.js server (.dinou/node/server.mjs)
npm run export-static    # Pre-render static pages & .rsc payloads into out/
npm run typegen          # Regenerate route types & contextual "./dinou" modules
npm run eject            # Copy framework source into ./dinou (reversible with `npx dinou uneject`)
```

### Alternative Bundlers
Append `:esbuild`, `:rollup`, or `:webpack` to any `dinou` command:

```bash
npx dinou dev:rollup
npx dinou dev:webpack
npx dinou build:node:rollup  && npx dinou start:node:rollup
npx dinou build:node:webpack && npx dinou start:node:webpack
npx dinou export-static:rollup
```

### Universal Deployment Targets ("Deploy Everywhere")
- **Netlify Functions v2:** `npx dinou build:netlify`
- **Cloudflare Workers (Wrangler + Static Assets + KV):** `npx dinou build:cloudflare`
- **Deno / Deno Deploy:** `npx dinou build:deno` · `npx dinou start:deno` · `npx dinou build:deno:compile`
- **Bun:** `npx dinou build:bun` (or `build:bun:pure`) · `npx dinou start:bun` · `npx dinou build:bun:compile`
- **Standalone Node.js Native Binary:** `npx dinou build:node:compile` (supports `:linux`, `:linux_arm`, `:mac`, `:win`)

---

## ⚡ Optional Companion: `react-enhanced-suspense`

This starter uses **100% native React 19** (`<Suspense>`, `use()`, Server Components, and Server Functions) with zero extra dependencies.

If you invoke Server Functions declaratively from Client Components and want built-in **caching, automatic retries, integrated error boundaries, and `cacheVersion` invalidation** (the [Dinou Pattern](https://dinou.dev/docs/pattern)), you can optionally install [`react-enhanced-suspense`](https://github.com/roggc/react-enhanced-suspense):

```bash
npm install react-enhanced-suspense
```

---

## 📚 Learn More

- [Dinou Documentation](https://dinou.dev) — Official guides, patterns, and API reference.
- [Dinou GitHub Repository](https://github.com/roggc/dinou) — Source code, issues, and releases.
- [LLM Reference](https://dinou.dev/llms.txt) · [Full LLM Reference](https://dinou.dev/llms-full.txt) — Markdown documentation for AI coding assistants.
