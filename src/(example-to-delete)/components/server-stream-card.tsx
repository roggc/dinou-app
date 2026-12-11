import { version as reactVersion } from "react";

function detectRuntime(): string {
  const g = globalThis as Record<string, any>;
  if (typeof g.Bun !== "undefined") {
    return `Bun ${g.Bun.version ?? ""}`.trim();
  }
  if (typeof g.Deno !== "undefined") {
    return `Deno ${g.Deno.version?.deno ?? ""}`.trim();
  }
  if (typeof process !== "undefined" && process.versions?.node) {
    return `Node.js v${process.versions.node}`;
  }
  return "Web / Edge Runtime";
}

// Pure Async Server Component: executes only on the server (0 KB client JS)
// and streams into the enclosing <Suspense> boundary.
export async function ServerStreamCard() {
  if (typeof process !== "undefined" && process.env?.DINOU_DEV === "true") {
    await new Promise((resolve) => setTimeout(resolve, 120));
  }

  const runtime = detectRuntime();
  const renderedAt = new Date().toISOString().slice(11, 19) + " UTC";

  return (
    <div className="flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
      <div>
        <div className="mb-3 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-700">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            Server Component
          </span>
          <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-700">
            0 KB client JS
          </span>
        </div>

        <h2 className="text-base font-semibold text-slate-900">
          Native RSC &amp; Streaming
        </h2>
        <p className="mt-1 text-xs leading-relaxed text-slate-600">
          Rendered on the server inside a React 19{" "}
          <code className="rounded bg-slate-100 px-1 py-0.5 font-mono text-[11px] text-slate-800">
            &lt;Suspense&gt;
          </code>{" "}
          boundary and streamed inline over Web Streams.
        </p>

        <dl className="mt-4 space-y-2 rounded-xl border border-slate-200/80 bg-slate-50/80 p-3 text-xs">
          <div className="flex items-center justify-between gap-2">
            <dt className="text-slate-500">Runtime</dt>
            <dd className="font-mono font-medium text-slate-800">{runtime}</dd>
          </div>
          <div className="flex items-center justify-between gap-2">
            <dt className="text-slate-500">React</dt>
            <dd className="font-mono font-medium text-slate-800">
              v{reactVersion}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-2">
            <dt className="text-slate-500">Rendered at</dt>
            <dd className="font-mono font-medium text-slate-800">
              {renderedAt}
            </dd>
          </div>
        </dl>
      </div>

      <p className="mt-4 border-t border-slate-100 pt-3 font-mono text-[11px] text-slate-400">
        (example-to-delete)/components/server-stream-card.tsx
      </p>
    </div>
  );
}

export function ServerStreamCardFallback() {
  return (
    <div className="flex h-full min-h-[250px] animate-pulse flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
      <div className="space-y-3">
        <div className="h-4 w-28 rounded bg-slate-200" />
        <div className="h-5 w-44 rounded bg-slate-200" />
        <div className="h-3 w-full rounded bg-slate-100" />
        <div className="mt-4 h-24 rounded-xl bg-slate-100" />
      </div>
      <div className="h-3 w-40 rounded bg-slate-100" />
    </div>
  );
}
