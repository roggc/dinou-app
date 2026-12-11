import { Suspense, version as reactVersion } from "react";
import { Link } from "dinou";
import { StarterShell } from "./components/starter-shell";
import {
  ServerStreamCard,
  ServerStreamCardFallback,
} from "./components/server-stream-card";
import { ServerActionCard } from "./components/server-action-card";

const GUIDE_LINKS = [
  {
    topic: "routing",
    label: "Type-Safe Routing",
    hint: 'Contextual "./dinou", (groups) & [param]',
  },
  {
    topic: "caching",
    label: "3D Layered Caching",
    hint: "layouts, <DinouCacheSlot> & ppr",
  },
  {
    topic: "server-functions",
    label: "Server Functions",
    hint: '"use server", getContext() & Dinou Pattern',
  },
] as const;

// Server Component imported by `src/page.tsx`.
// Delete `src/(example-to-delete)/` and edit `src/page.tsx` to start from a blank slate.
export default function MyPage() {
  return (
    <StarterShell>
      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col justify-between px-4 py-10 sm:px-6 sm:py-14">
        <div>
          {/* Hero */}
          <section className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-600 shadow-2xs">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
              <span>Full-Stack React {reactVersion} Framework</span>
            </div>

            <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Start building with Dinou
            </h1>

            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              Native React Server Components, progressive streaming SSR,
              compile-time type-safe routing, and universal multi-runtime
              builds. Edit{" "}
              <code className="rounded-md border border-slate-200 bg-white px-1.5 py-0.5 font-mono text-xs font-semibold text-slate-900 shadow-2xs">
                src/page.tsx
              </code>{" "}
              and save to see instant HMR.
            </p>
          </section>

          {/* Three live capability cards */}
          <section className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
            {/* 1. Pure Async Server Component streamed with Suspense */}
            <Suspense fallback={<ServerStreamCardFallback />}>
              <ServerStreamCard />
            </Suspense>

            {/* 2. Interactive Client Component + "use server" Flight JSX */}
            <ServerActionCard />

            {/* 3. End-to-End Type-Safe Routing via route group + "./dinou" */}
            <div className="flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
              <div>
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-violet-700">
                    <span className="h-2 w-2 rounded-full bg-violet-500" />
                    Type-Safe Router
                  </span>
                  <span className="rounded-full border border-violet-200 bg-violet-50 px-2 py-0.5 font-mono text-[11px] font-medium text-violet-700">
                    ./dinou
                  </span>
                </div>

                <h2 className="text-base font-semibold text-slate-900">
                  File-System Routes &amp; Caching
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  Navigate to dynamic routes inside a{" "}
                  <code className="rounded bg-slate-100 px-1 py-0.5 font-mono text-[11px] text-slate-800">
                    (group)
                  </code>{" "}
                  with compile-time checked{" "}
                  <code className="rounded bg-slate-100 px-1 py-0.5 font-mono text-[11px] text-slate-800">
                    params
                  </code>
                  .
                </p>

                <ul className="mt-4 space-y-2">
                  {GUIDE_LINKS.map((item) => (
                    <li key={item.topic}>
                      <Link
                        href="/guide/[topic]"
                        params={{ topic: item.topic }}
                        className="group flex items-center justify-between rounded-xl border border-slate-200/80 bg-slate-50/70 px-3 py-2 text-xs transition hover:border-violet-300 hover:bg-violet-50/50"
                      >
                        <div>
                          <span className="block font-semibold text-slate-800 group-hover:text-violet-900">
                            {item.label}
                          </span>
                          <span className="text-[11px] text-slate-500">
                            {item.hint}
                          </span>
                        </div>
                        <span
                          aria-hidden="true"
                          className="text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-violet-600"
                        >
                          →
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="mt-4 border-t border-slate-100 pt-3 font-mono text-[11px] text-slate-400">
                (example-to-delete)/guide/[topic]/page.tsx
              </p>
            </div>
          </section>
        </div>

        {/* Footer resources */}
        <footer className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/80 pt-5 text-xs text-slate-500">
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="https://dinou.dev"
              target="_blank"
              rel="noreferrer"
              className="font-medium text-slate-700 transition hover:text-slate-950"
            >
              Documentation ↗
            </a>
            <a
              href="https://dinou.dev/llms.txt"
              target="_blank"
              rel="noreferrer"
              className="font-medium text-slate-700 transition hover:text-slate-950"
            >
              llms.txt (AI Reference) ↗
            </a>
            <a
              href="https://github.com/roggc/dinou"
              target="_blank"
              rel="noreferrer"
              className="font-medium text-slate-700 transition hover:text-slate-950"
            >
              GitHub ↗
            </a>
          </div>
          <span className="text-[11px] text-slate-400">
            Delete{" "}
            <code className="font-mono text-slate-600">
              src/(example-to-delete)/
            </code>{" "}
            and edit{" "}
            <code className="font-mono text-slate-600">src/page.tsx</code> to
            start clean.
          </span>
        </footer>
      </main>
    </StarterShell>
  );
}
