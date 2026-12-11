"use client";

import { Suspense, use, useState, type ReactNode } from "react";
import { pingServer } from "../server-functions/actions";

function ServerResult({ promise }: { promise: Promise<ReactNode> }) {
  return <>{use(promise)}</>;
}

// Demonstrates calling a "use server" function from a Client Component
// using native React 19 <Suspense> + use() (zero extra dependencies).
// Tip: For built-in caching, retries, and declarative invalidation on client
// Server Functions (the Dinou Pattern), you can optionally add `react-enhanced-suspense`.
export function ServerActionCard() {
  const [clicks, setClicks] = useState(0);
  const [callCount, setCallCount] = useState(0);
  const [isPending, setIsPending] = useState(false);
  const [resultPromise, setResultPromise] =
    useState<Promise<ReactNode> | null>(null);

  const handleInvoke = () => {
    setIsPending(true);
    setCallCount((n) => n + 1);
    const p = pingServer(clicks);
    p.finally(() => setIsPending(false));
    setResultPromise(p);
  };

  return (
    <div className="flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
      <div>
        <div className="mb-3 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-blue-700">
            <span className="h-2 w-2 rounded-full bg-blue-500" />
            Server Function
          </span>
          <span className="rounded-full border border-blue-200 bg-blue-50 px-2 py-0.5 text-[11px] font-medium text-blue-700">
            &quot;use server&quot;
          </span>
        </div>

        <h2 className="text-base font-semibold text-slate-900">
          Flight RPC &amp; Non-Blocking UI
        </h2>
        <p className="mt-1 text-xs leading-relaxed text-slate-600">
          Call server code directly from the client and stream back rendered JSX
          without freezing local state.
        </p>

        {/* Live response viewport */}
        <div className="mt-4 min-h-[76px]">
          {resultPromise ? (
            <Suspense
              key={callCount}
              fallback={
                <div className="flex h-[76px] items-center justify-center gap-2 rounded-xl border border-blue-200/80 bg-blue-50/40 text-xs font-medium text-blue-700">
                  <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-blue-600 border-t-transparent" />
                  <span>Streaming JSX from server...</span>
                </div>
              }
            >
              <ServerResult promise={resultPromise} />
            </Suspense>
          ) : (
            <div className="flex h-[76px] items-center justify-center rounded-xl border border-dashed border-slate-200 bg-slate-50/60 px-3 text-center text-xs text-slate-500">
              Click <strong className="mx-1 text-slate-700">Run Action</strong>{" "}
              to stream JSX from{" "}
              <code className="ml-1 font-mono text-[11px] text-slate-700">
                pingServer()
              </code>
            </div>
          )}
        </div>

        {/* Interactive controls */}
        <div className="mt-3 flex items-center gap-2">
          <button
            type="button"
            onClick={handleInvoke}
            disabled={isPending}
            className="flex-1 cursor-pointer rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-slate-800 disabled:cursor-wait disabled:opacity-60"
          >
            {isPending ? "Streaming..." : "Run Action →"}
          </button>
          <button
            type="button"
            onClick={() => setClicks((c) => c + 1)}
            className="cursor-pointer rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-slate-50 active:scale-95"
            title="Stays responsive while the Server Function streams"
          >
            Clicks: {clicks}
          </button>
        </div>
      </div>

      <p className="mt-4 border-t border-slate-100 pt-3 font-mono text-[11px] text-slate-400">
        (example-to-delete)/server-functions/actions.tsx
      </p>
    </div>
  );
}
