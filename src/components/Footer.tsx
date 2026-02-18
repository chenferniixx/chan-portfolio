import { SOCIAL_LINKS } from "@/constants/site";

export default function Footer() {
  return (
    <footer className="max-w-[1200px] mx-auto px-6 py-12 border-t border-[#e5e7eb] dark:border-[#283039] mt-20">
      <div className="flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-sm text-[#9dabb9]">
          © 2026 Chan.Dev — Designed with Passion.
        </p>
        <div className="flex gap-6">
          {SOCIAL_LINKS.map((link) => (
            <a
              key={link.href}
              className="text-[#9dabb9] hover:text-primary transition-colors font-bold text-xs uppercase focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded"
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={link.ariaLabel}
            >
              {link.name}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
