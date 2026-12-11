"use client";

import { useState } from "react";
import { NAV_LINKS } from "@/constants/navigation";
import { SITE } from "@/constants/site";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-black/50 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-6">
        <a href="#top" className="group flex items-center gap-3.5" aria-label="Chan.Dev — back to top">
          <span
            className="relative flex size-10 items-center justify-center rounded-full border border-white/20 bg-linear-to-b from-white/10 to-transparent transition-colors duration-500 group-hover:border-primary/70"
            aria-hidden
          >
            <span className="absolute inset-[3px] rounded-full border border-primary/30" />
            <span className="font-[family-name:var(--font-serif)] text-[24px] font-semibold leading-none text-[#ff9fd2] pr-px">
              C
            </span>
          </span>
          <span className="flex flex-col leading-none">
            <span className="text-[15px] font-semibold uppercase tracking-[0.42em] text-white">Chan</span>
            <span className="mt-1.5 flex items-center gap-2 text-[9px] font-medium uppercase tracking-[0.5em] text-white/40">
              <span className="h-px w-5 bg-primary/70" />
              Developer
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Main navigation">
          {NAV_LINKS.map((link) => (
            <a key={link.href} className="text-sm font-medium text-white/70 transition-colors hover:text-white" href={link.href}>
              {link.label}
            </a>
          ))}
          <a
            className="text-sm font-medium text-white/70 transition-colors hover:text-white"
            href={SITE.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open resume (opens in new tab)"
          >
            Resume
          </a>
          <a className="rounded-full bg-white px-5 py-2 text-xs font-bold text-black transition hover:scale-105" href="#contact">
            Hire me
          </a>
        </nav>

        <button
          type="button"
          className="rounded p-2 md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="material-symbols-outlined" aria-hidden>{open ? "close" : "menu"}</span>
        </button>
      </div>

      {open ? (
        <nav id="mobile-nav" className="flex flex-col gap-1 border-t border-white/10 px-6 py-4 md:hidden" aria-label="Mobile navigation">
          {[...NAV_LINKS, { href: "#contact", label: "Hire me" }].map((link) => (
            <a key={link.href + link.label} href={link.href} onClick={() => setOpen(false)} className="rounded-lg px-3 py-3 text-lg font-bold hover:bg-white/10">
              {link.label}
            </a>
          ))}
          <a href={SITE.resumeUrl} target="_blank" rel="noopener noreferrer" className="rounded-lg px-3 py-3 text-lg font-bold hover:bg-white/10">
            Resume
          </a>
        </nav>
      ) : null}
    </header>
  );
}
