export default function Skills() {
  const skills = [
    "TypeScript",
    "JavaScript",
    "React.js / Next.js",
    "Vue.js",
    "CSS",
    "Git",
    "GitHub",
    "Tailwind CSS",
  ];

  return (
    <section className="grid grid-cols-1 md:grid-cols-3 gap-4" id="skills">
      <div className="md:col-span-3 bg-white dark:bg-[#1a242f] border border-[#e5e7eb] dark:border-[#283039] rounded-xl p-8">
        <h2 className="text-2xl font-extrabold mb-6">Skills</h2>
        <div className="flex flex-wrap gap-3">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="flex items-center gap-2 px-4 py-2 bg-background-light dark:bg-[#283039] rounded-lg border border-[#e5e7eb] dark:border-[#3b4754] group hover:border-primary transition-colors cursor-default"
            >
              <span className="material-symbols-outlined text-primary text-sm">
                check_circle
              </span>
              <span className="text-sm font-bold">{skill}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

