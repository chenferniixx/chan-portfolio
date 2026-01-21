export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#e5e7eb] dark:border-[#283039] bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md">
      <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="bg-primary p-1.5 rounded-lg text-white">
            <span className="material-symbols-outlined text-[20px]!">
              terminal
            </span>
          </div>
          <h1 className="text-lg font-extrabold tracking-tight">
            CHAN.DEV
          </h1>
        </div>
        <nav className="hidden md:flex items-center gap-8">
          <a
            className="text-sm font-medium hover:text-primary transition-colors"
            href="#projects"
          >
            Projects
          </a>
          <a
            className="text-sm font-medium hover:text-primary transition-colors"
            href="#skills"
          >
            Stack
          </a>
          <a
            className="text-sm font-medium hover:text-primary transition-colors"
            href="#contact"
          >
            Connect
          </a>
          <a
            className="bg-primary text-white text-xs font-bold px-4 py-2 rounded-lg hover:bg-primary/90 transition-all"
            href="https://drive.google.com/file/d/1CxEr0buBKzw1SSPmVZMB9WHR3afySS2L/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open resume (Google Drive)"
          >
            RESUME
          </a>
        </nav>
        <button className="md:hidden text-2xl" aria-label="Menu">
          <span className="material-symbols-outlined">menu</span>
        </button>
      </div>
    </header>
  );
}
