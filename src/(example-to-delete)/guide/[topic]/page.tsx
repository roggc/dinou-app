import { Link, type PageProps } from "./dinou";
import { StarterShell } from "../../components/starter-shell";

type TopicKey = "routing" | "caching" | "server-functions";

interface TopicDoc {
  title: string;
  badge: string;
  summary: string;
  fileHint: string;
  snippet: string;
  note: string;
}

const TOPICS: Record<TopicKey, TopicDoc> = {
  routing: {
    title: "End-to-End Type-Safe Routing & Route Groups",
    badge: "Contextual ./dinou",
    summary:
      'Every route directory gets a generated contextual "./dinou" module via tsconfig rootDirs—giving you pre-bound PageProps, LayoutProps, PageFunctions, Link, and useRouter. Route groups like (example-to-delete) organize files without appearing in the URL.',
    fileHint: "src/(example-to-delete)/guide/[topic]/page.tsx",
    snippet: `import { Link, type PageProps } from "./dinou";

export default async function BlogPost({ params }: PageProps) {
  // params.slug is inferred automatically as string
  return (
    <article>
      <h1>Post: {params.slug}</h1>
      <Link href="/">Back home</Link>
    </article>
  );
}`,
    note: "This page lives in src/(example-to-delete)/guide/[topic]/page.tsx, yet its URL is /guide/routing—deleting src/(example-to-delete)/ removes the entire starter in one step.",
  },
  caching: {
    title: "3D Layered Caching",
    badge: "Layouts · Slots · PPR",
    summary:
      "Dinou structures caching across three dimensions: persistent layouts (horizontal), <DinouCacheSlot> subtrees (vertical), and Partial Prerendering with revalidate (temporal). Surgical invalidation works across FileSystem, Redis, Cloudflare KV, and Deno KV.",
    fileHint: "src/products/[id]/page_functions.ts",
    snippet: `import type { PageFunctions } from "./dinou";

export const revalidate: PageFunctions["revalidate"] = 60; // ISR (seconds)
export const ppr: PageFunctions["ppr"] = true;             // Static shell + Suspense holes

export const getStaticPaths: PageFunctions["getStaticPaths"] = async () => [
  "starter-kit",
];`,
    note: "Invalidate on demand from Server Functions using revalidatePage(), revalidateLayout(), revalidatePath(), or revalidateTag() from 'dinou/server'.",
  },
  "server-functions": {
    title: "Server Functions & the Dinou Pattern",
    badge: '"use server" + Flight RPC',
    summary:
      'Mark server modules or functions with "use server" to invoke backend logic directly from Client Components, access synchronous request context via getContext(), and stream back data or rendered React JSX.',
    fileHint: "src/actions/todos.tsx",
    snippet: `"use server";

import { getContext, revalidatePath } from "dinou/server";

export async function createTodo(title: string) {
  const { req } = getContext();
  // Persist to your database, then invalidate or stream JSX back
  await revalidatePath("/");
  return { ok: true, from: req.path, title };
}`,
    note: "Optional companion: pair Server Functions with `react-enhanced-suspense` for declarative client caching, automatic retries, error boundaries, and cacheVersion invalidation (the Dinou Pattern).",
  },
};

const TOPIC_KEYS: TopicKey[] = ["routing", "caching", "server-functions"];

function isTopicKey(value: string): value is TopicKey {
  return value in TOPICS;
}

// Dynamic Server Component route inside route group `(example-to-delete)`:
// URL is "/guide/[topic]" (group segment omitted) and `params.topic` is typed via `./dinou`.
export default function GuideTopicPage({ params }: PageProps) {
  const activeKey: TopicKey = isTopicKey(params.topic)
    ? params.topic
    : "routing";
  const doc = TOPICS[activeKey];

  return (
    <StarterShell>
      <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-10 sm:px-6 sm:py-12">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 transition hover:text-slate-900"
          >
            <span aria-hidden="true">←</span>
            Back to Home
          </Link>

          <div className="flex flex-wrap items-center gap-1.5">
            {TOPIC_KEYS.map((key) => {
              const active = key === activeKey;
              return (
                <Link
                  key={key}
                  href="/guide/[topic]"
                  params={{ topic: key }}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                    active
                      ? "bg-slate-900 text-white shadow-xs"
                      : "border border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900"
                  }`}
                >
                  {key}
                </Link>
              );
            })}
          </div>
        </div>

        <article className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="rounded-full border border-violet-200 bg-violet-50 px-2.5 py-0.5 text-xs font-medium text-violet-700">
              {doc.badge}
            </span>
            <span className="font-mono text-xs text-slate-400">
              params.topic = &quot;{params.topic}&quot;
            </span>
          </div>

          <h1 className="mt-4 text-2xl font-bold tracking-tight text-slate-900">
            {doc.title}
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            {doc.summary}
          </p>

          <div className="mt-6 overflow-hidden rounded-xl border border-slate-200 bg-slate-950">
            <div className="flex items-center justify-between border-b border-slate-800 px-4 py-2 font-mono text-[11px] text-slate-400">
              <span>{doc.fileHint}</span>
              <span>TypeScript</span>
            </div>
            <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-slate-100">
              <code>{doc.snippet}</code>
            </pre>
          </div>

          <p className="mt-5 rounded-xl border border-slate-200/80 bg-slate-50 px-4 py-3 text-xs leading-relaxed text-slate-600">
            <strong className="text-slate-800">Tip:</strong> {doc.note}
          </p>
        </article>
      </main>
    </StarterShell>
  );
}
