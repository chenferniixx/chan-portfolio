export default function Footer() {
  const socialLinks = [
    { name: "Github", href: "https://github.com/chenferniixx" },
    { name: "LinkedIn", href: "https://www.linkedin.com/in/chan-boonpituck-882863363" },
  ];

  return (
    <footer className="max-w-[1200px] mx-auto px-6 py-12 border-t border-[#e5e7eb] dark:border-[#283039] mt-20">
      <div className="flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-sm text-[#9dabb9]">
          © 2026 Chan.Dev — Designed with Passion.
        </p>
        <div className="flex gap-6">
          {socialLinks.map((link, index) => (
            <a
              key={index}
              className="text-[#9dabb9] hover:text-primary transition-colors font-bold text-xs uppercase"
              href={link.href}
            >
              {link.name}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}

