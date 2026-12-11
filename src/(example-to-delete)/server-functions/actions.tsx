"use server";

import { getContext } from "dinou/server";

function detectRuntime(): string {
  const g = globalThis as Record<string, any>;
  if (typeof g.Bun !== "undefined") return "Bun";
  if (typeof g.Deno !== "undefined") return "Deno";
  if (typeof process !== "undefined" && process.versions?.node) {
    return `Node.js v${process.versions.node}`;
  }
  return "Edge Runtime";
}

// Server Function returning rendered JSX directly over React 19 Flight RPC.
export async function pingServer(clientClicks: number) {
  await new Promise((resolve) => setTimeout(resolve, 350));

  let method = "POST";
  try {
    const ctx = getContext();
    if (ctx?.req?.method) {
      method = ctx.req.method;
    }
  } catch {
    // Fallback if called outside an active HTTP request context
  }

  const timestamp = new Date().toISOString().slice(11, 19) + " UTC";
  const runtime = detectRuntime();

  return (
    <div className="rounded-xl border border-blue-200/80 bg-blue-50/70 p-3 text-xs text-slate-700">
      <div className="flex items-center justify-between gap-2">
        <span className="font-semibold text-blue-900">
          Flight JSX from {runtime}
        </span>
        <span className="rounded border border-blue-200/70 bg-white px-1.5 py-0.5 font-mono text-[10px] font-medium text-blue-700">
          {method}
        </span>
      </div>
      <p className="mt-1.5 text-[11px] leading-relaxed text-slate-600">
        Received <strong className="text-slate-900">{clientClicks}</strong>{" "}
        client click{clientClicks === 1 ? "" : "s"} at{" "}
        <span className="font-mono text-slate-800">{timestamp}</span>.
      </p>
    </div>
  );
}
