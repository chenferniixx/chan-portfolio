"use client";

import { useState } from "react";
import { NAV_LINKS, RESUME_URL } from "@/constants/site";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-black/50 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-6">
        <a href="#top" className="flex items-center gap-2" aria-label="Back to top">
          <div className="rounded-lg bg-primary p-1.5 text-white" aria-hidden>
            <span className="material-symbols-outlined text-[20px]!">terminal</span>
          </div>
          <span className="text-lg font-extrabold tracking-tight">CHAN.DEV</span>
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Main navigation">
          {NAV_LINKS.map((link) => (
            <a key={link.href} className="text-sm font-medium text-white/70 transition-colors hover:text-white" href={link.href}>
              {link.label}
            </a>
          ))}
          <a
            className="text-sm font-medium text-white/70 transition-colors hover:text-white"
            href={RESUME_URL}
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
          <a href={RESUME_URL} target="_blank" rel="noopener noreferrer" className="rounded-lg px-3 py-3 text-lg font-bold hover:bg-white/10">
            Resume
          </a>
        </nav>
      ) : null}
    </header>
  );
}
