import { NAV_LINKS, RESUME_URL } from "@/constants/site";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#e5e7eb] dark:border-[#283039] bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md">
      <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="bg-primary p-1.5 rounded-lg text-white" aria-hidden>
            <span className="material-symbols-outlined text-[20px]!">
              terminal
            </span>
          </div>
          <h1 className="text-lg font-extrabold tracking-tight">CHAN.DEV</h1>
        </div>
        <nav
          className="hidden md:flex items-center gap-8"
          aria-label="Main navigation"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              className="text-sm font-medium hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded"
              href={link.href}
            >
              {link.label}
            </a>
          ))}
          <a
            className="bg-primary text-white text-xs font-bold px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open resume (opens in new tab)"
          >
            RESUME
          </a>
        </nav>
        <button
          type="button"
          className="md:hidden text-2xl p-2 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          aria-label="Open menu"
        >
          <span className="material-symbols-outlined" aria-hidden>
            menu
          </span>
        </button>
      </div>
    </header>
  );
}
