"use client";

import { useState } from "react";

const sections = [
  { id: "features", label: "المزايا" },
  { id: "image", label: "تحرير الصور" },
  { id: "video", label: "تحسين الفيديو" },
  { id: "assistant", label: "المساعد الذكي" },
  { id: "updates", label: "التحديثات" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-slate-950/80 border-b border-white/10">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="relative h-10 w-10 overflow-hidden rounded-xl border border-cyan-400/40 bg-cyan-500/20">
            <div className="absolute inset-0 animate-pulse bg-cyan-400/30" />
            <span className="relative block text-center text-xs font-bold tracking-tight text-cyan-100">
              Ali
              <br />
              Mohmed
              <br />
              AI
            </span>
          </div>
          <div className="flex flex-col leading-tight">
            <span className="text-sm font-semibold uppercase text-cyan-300">
              منصة التحرير الذكي
            </span>
            <span className="text-lg font-bold text-white">
              Ali Mohmed AI
            </span>
          </div>
        </div>
        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white transition hover:border-cyan-300/60 hover:bg-white/10 lg:hidden"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle navigation"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            className="h-5 w-5"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
        <div className="hidden items-center gap-8 lg:flex">
          {sections.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              className="text-sm font-medium text-slate-200 transition hover:text-cyan-300"
            >
              {section.label}
            </a>
          ))}
          <a
            href="#assistant"
            className="rounded-full border border-cyan-400/60 bg-cyan-500/20 px-4 py-2 text-sm font-semibold text-cyan-100 shadow-[0_0_25px_rgba(14,165,233,0.45)] transition hover:bg-cyan-500/30"
          >
            جرب الآن
          </a>
        </div>
      </nav>
      {open ? (
        <div className="border-t border-white/10 bg-slate-950/90 px-6 py-4 lg:hidden">
          <div className="flex flex-col gap-4 text-right text-sm font-medium text-slate-100">
            {sections.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                onClick={() => setOpen(false)}
                className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 transition hover:border-cyan-300/60 hover:text-cyan-200"
              >
                {section.label}
              </a>
            ))}
            <a
              href="#assistant"
              onClick={() => setOpen(false)}
              className="rounded-xl border border-cyan-400/60 bg-cyan-500/20 px-4 py-3 text-center text-sm font-semibold text-cyan-100 shadow-[0_0_18px_rgba(14,165,233,0.45)] transition hover:bg-cyan-500/30"
            >
              اطلب تأثيراً ذكياً
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}
