"use client";

import { version as reactVersion } from "react";
import { Link, usePathname } from "dinou";
import dinouLogo from "../assets/dinou.png";
import reactLogo from "../assets/react-logo.svg";

export function NavHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const isGuide = pathname.startsWith("/guide");

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200/80 bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        {/* Brand + live React version */}
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="group flex items-center gap-2 text-slate-900 no-underline"
          >
            <img
              src={dinouLogo}
              alt="Dinou"
              className="h-6 w-6 transition-transform group-hover:scale-105"
            />
            <span className="text-base font-bold tracking-tight">Dinou</span>
          </Link>

          <span className="hidden h-4 w-px bg-slate-200 sm:block" />

          <a
            href="https://react.dev"
            target="_blank"
            rel="noreferrer"
            className="hidden items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-xs font-medium text-slate-600 transition hover:border-slate-300 hover:text-slate-900 sm:inline-flex"
          >
            <img
              src={reactLogo}
              alt="React"
              className="h-3.5 w-3.5 animate-[spin_12s_linear_infinite]"
            />
            <span>React {reactVersion}</span>
          </a>
        </div>

        {/* Type-safe SPA navigation */}
        <nav className="flex items-center gap-1 text-xs font-medium">
          <Link
            href="/"
            className={`rounded-lg px-3 py-1.5 transition ${
              isHome
                ? "bg-slate-900 text-white shadow-xs"
                : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
            }`}
          >
            Home
          </Link>
          <Link
            href="/guide/[topic]"
            params={{ topic: "routing" }}
            className={`rounded-lg px-3 py-1.5 transition ${
              isGuide
                ? "bg-slate-900 text-white shadow-xs"
                : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
            }`}
          >
            Guide
          </Link>
          <span className="mx-1 hidden h-4 w-px bg-slate-200 sm:block" />
          <a
            href="https://dinou.dev"
            target="_blank"
            rel="noreferrer"
            className="hidden items-center gap-1 rounded-lg px-2.5 py-1.5 text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 sm:inline-flex"
          >
            Docs
            <span aria-hidden="true" className="text-slate-400">
              ↗
            </span>
          </a>
          <a
            href="https://github.com/roggc/dinou"
            target="_blank"
            rel="noreferrer"
            className="hidden items-center gap-1 rounded-lg px-2.5 py-1.5 text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 sm:inline-flex"
          >
            GitHub
            <span aria-hidden="true" className="text-slate-400">
              ↗
            </span>
          </a>
        </nav>
      </div>
    </header>
  );
}
