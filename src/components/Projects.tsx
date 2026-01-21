export default function Projects() {
  const projects = [
    {
      id: 1,
      title: "Nexus SaaS Dashboard",
      year: "2024",
      description:
        "A high-performance analytics platform built for scalability and real-time monitoring.",
      tags: ["React", "D3.js", "Tailwind"],
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuCnet2hPT2m7CA9b4tz3G0UUJ5u2BR4F3B-kLb-YxYmqd_uKMy-dWLoAcMD2vWbGJSUPCeyWhF-j0zNRLSUBtd0UGsaUvA7bvlKi9JBfiffL6vx9A2RF2QLHGJJMcjxVIzYovh_IfQKAcB-iih-WSrh7-0iBx2xLVhR3M-TcermsukVKaL6y5hWa0OwvRfkcWTRl-lX0AfPR032mJTcEsdfRGWAtwC2PWnji7iz357KBygVLKj6tPsS-B5wCzIoM80mV1XXncfIlNMF",
      alt: "Sleek dashboard interface with data visualizations",
    },
    {
      id: 2,
      title: "Zenith Pay App",
      year: "2023",
      description:
        "Fintech mobile application focused on micro-transactions and borderless payments.",
      tags: ["TypeScript", "React Native", "Redux"],
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuBB9Bh8ExjEqiRUBky57axgF2sWPOAA5loysWQMoNTsBiIOlKjXj0Y14WMaDzMoO8fC2rLn1LExLGxLeC34IDBKvgJRaet4luaTbGX8SHpKg13g5Ois5DNi-Qvna7CJslnpr4t06Edgnb-uxrRUfN9LYsLnMFHjlmE7Yl395Z8pmb3WB11FZvcdpwvwO6YoSfI39yDBRu-ZglHwywukgogP7zoSFLagPWNb8pHnVR_cDPTUCrDZsRo6UEGlR3YOpken_byJ7NZ263lV",
      alt: "Minimalist mobile app interface for payments",
    },
    {
      id: 3,
      title: "EcoStream Platform",
      year: "2023",
      description:
        "A content management system for eco-conscious non-profits with global scale.",
      tags: ["Next.js", "GraphQL", "Sanity"],
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuCjKjxaHPjn-U9Q8WirINDqRqa0JOe4OpvT3ffMX3hoJWGM6n4ZrHLUEiUAgUyjdaTIezXTa3ZI0oy2Gk5fOdWR2gqdIe6jPyV7Pb_zuIEOlR0QhBch-C5hhdA862lp4IOJuZND9i5A9PiI_dMnYaXDLeRQKc7NcNqhtdzJcMgbEJf7WnLhYf1OhoA4_-d8u89Iig2UwVt2aQV8kqLB-aBgr88eJQVZZft4NcuoEbdMldJDC5c-kV1KEuvTo_Qtp3rcfiaSQtghsTCm",
      alt: "Corporate website with elegant typography and whitespace",
    },
  ];

  return (
    <section className="space-y-6" id="projects">
      <div className="flex items-end justify-between px-2">
        <div>
          <p className="text-primary font-bold text-xs tracking-[0.2em] uppercase mb-2">
            Portfolio
          </p>
          <h2 className="text-2xl md:text-3xl font-extrabold">
            Selected Works
          </h2>
        </div>
        <div className="flex gap-2">
          <button
            className="size-10 rounded-full border border-[#e5e7eb] dark:border-[#283039] flex items-center justify-center hover:bg-primary/10 transition-colors"
            aria-label="Previous projects"
          >
            <span className="material-symbols-outlined">chevron_left</span>
          </button>
          <button
            className="size-10 rounded-full border border-[#e5e7eb] dark:border-[#283039] flex items-center justify-center hover:bg-primary/10 transition-colors"
            aria-label="Next projects"
          >
            <span className="material-symbols-outlined">chevron_right</span>
          </button>
        </div>
      </div>
      <div className="flex overflow-x-auto gap-6 pb-4 no-scrollbar">
        {projects.map((project) => (
          <div
            key={project.id}
            className="min-w-[320px] md:min-w-[450px] bg-white dark:bg-[#1a242f] border border-[#e5e7eb] dark:border-[#283039] rounded-xl overflow-hidden flex flex-col group"
          >
            <div
              className="h-64 bg-cover bg-center overflow-hidden"
              style={{ backgroundImage: `url('${project.image}')` }}
              aria-label={project.alt}
            >
              <div className="w-full h-full bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-[2px]">
                <button className="bg-white text-black text-sm font-bold px-6 py-2 rounded-full">
                  View Case Study
                </button>
              </div>
            </div>
            <div className="p-6">
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-xl font-extrabold">{project.title}</h3>
                <span className="text-[10px] font-bold bg-primary/10 text-primary px-2 py-1 rounded">
                  {project.year}
                </span>
              </div>
              <p className="text-[#4a5568] dark:text-[#9dabb9] text-sm mb-4">
                {project.description}
              </p>
              <div className="flex gap-2 flex-wrap">
                {project.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="text-[10px] px-2 py-1 bg-[#f0f4f8] dark:bg-[#283039] rounded text-primary font-bold"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

