function formatContributions(n: number): string {
  if (n >= 1000) return `${(n / 1000).toFixed(1)}k`;
  return String(n);
}

type HeroProps = {
  githubProjects?: number;
  contributions?: number;
};

export default function Hero({ githubProjects, contributions }: HeroProps) {
  return (
    <section className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-4" aria-labelledby="hero-heading">
      {/* Main Bio Tile */}
      <div className="md:col-span-3 md:row-span-1 bg-white dark:bg-[#1a242f] border border-[#e5e7eb] dark:border-[#283039] rounded-xl p-8 flex flex-col justify-center">
        <div className="flex items-center gap-2 mb-4">
          <span className="inline-block w-2 h-2 rounded-full bg-green-500" aria-hidden />
          <p className="text-xs font-bold tracking-widest text-primary uppercase">
            Available for work
          </p>
        </div>
        <h2 id="hero-heading" className="text-3xl md:text-5xl font-extrabold leading-tight tracking-tight">
          Frontend Developer building{" "}
          <span className="text-primary">fast</span>, accessible, and polished
          web experiences.
        </h2>
        <p className="mt-6 text-[#4a5568] dark:text-[#9dabb9] max-w-xl text-lg">
          I turn product goals into clean, maintainable UI—balancing performance,
          usability, and pixel-level detail.
        </p>
      </div>
      {/* Profile Photo Tile */}
      <div className="md:col-span-1 md:row-span-1 bg-white dark:bg-[#1a242f] border border-[#e5e7eb] dark:border-[#283039] rounded-xl overflow-hidden relative group">
        <div
          role="img"
          className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-500"
          style={{
            backgroundImage: "url('/images/profile.jpg')",
          }}
          aria-label="Close up portrait of Chan Boonpituck, frontend developer"
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent"></div>
        <div className="absolute bottom-4 left-4 right-4">
          <div className="bg-linear-to-t from-black/70 via-black/60 to-transparent rounded-lg p-3 -mx-3 -mb-3">
            <p className="text-white text-sm font-bold">Chan Boonpituck</p>
            <p className="text-white/70 text-xs">Frontend Developer</p>
          </div>
        </div>
      </div>
      {/* Stat Tile 1 */}
      <div className="md:col-span-1 bg-white dark:bg-[#1a242f] border border-[#e5e7eb] dark:border-[#283039] rounded-xl p-6 flex flex-col justify-between">
        <span className="material-symbols-outlined text-primary text-3xl!" aria-hidden>
          code_blocks
        </span>
        <div>
          <p className="text-3xl font-extrabold">06+</p>
          <p className="text-xs font-medium text-[#4a5568] dark:text-[#9dabb9] uppercase tracking-wider">
            Years Experience
          </p>
        </div>
      </div>
      {/* Stat Tile 2 */}
      <div className="md:col-span-1 bg-white dark:bg-[#1a242f] border border-[#e5e7eb] dark:border-[#283039] rounded-xl p-6 flex flex-col justify-between">
        <span className="material-symbols-outlined text-primary text-3xl!" aria-hidden>
          rocket_launch
        </span>
        <div>
          <p className="text-3xl font-extrabold">
            {githubProjects ?? "—"}
          </p>
          <p className="text-xs font-medium text-[#4a5568] dark:text-[#9dabb9] uppercase tracking-wider">
            GitHub Projects
          </p>
        </div>
      </div>
      {/* Stat Tile 3 — contributions from GitHub */}
      <div className="md:col-span-1 bg-white dark:bg-[#1a242f] border border-[#e5e7eb] dark:border-[#283039] rounded-xl p-6 flex flex-col justify-between">
        <span className="material-symbols-outlined text-primary text-3xl!" aria-hidden>
          coffee
        </span>
        <div>
          <p className="text-3xl font-extrabold">
            {contributions != null ? formatContributions(contributions) : "—"}
          </p>
          <p className="text-xs font-medium text-[#4a5568] dark:text-[#9dabb9] uppercase tracking-wider">
            Contributions (1y)
          </p>
        </div>
      </div>
      {/* CTA Tile */}
      <a
        className="md:col-span-1 bg-primary rounded-xl p-6 flex flex-col justify-between text-white group hover:bg-primary/90 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
        href="#projects"
        aria-label="Jump to portfolio projects"
      >
        <div className="flex justify-between items-start">
          <span className="material-symbols-outlined text-3xl!" aria-hidden>chat</span>
          <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform" aria-hidden>
            arrow_forward
          </span>
        </div>
        <div>
          <p className="text-lg font-bold">Explore my work</p>
          <p className="text-white/80 text-sm">Jump to my featured projects.</p>
        </div>
      </a>
    </section>
  );
}

