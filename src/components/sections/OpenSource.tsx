"use client";

import { useState } from "react";
import { CLONE_COMMAND, SITE } from "@/constants/site";
import Reveal from "@/components/ui/Reveal";

export default function OpenSource() {
  const [copied, setCopied] = useState<"cmd" | "link" | null>(null);

  async function copy(text: string, which: "cmd" | "link") {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(which);
      setTimeout(() => setCopied(null), 2000);
    } catch {
      /* clipboard blocked — nothing to do */
    }
  }

  async function share() {
    const data = {
      title: "Chan Boonpituck — Frontend Developer",
      text: "Check out this portfolio — the scroll animations are 🔥",
      url: window.location.href,
    };
    if (navigator.share) {
      try {
        await navigator.share(data);
        return;
      } catch {
        /* user cancelled */
      }
    }
    copy(data.url, "link");
  }

  return (
    <section className="mx-auto max-w-[1200px] px-6 py-24" aria-labelledby="oss-heading">
      <Reveal>
        <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-linear-to-br from-surface-raised to-surface-deep p-8 md:p-16">
          <div className="oss-glow" aria-hidden />
          <div className="relative grid items-center gap-12 md:grid-cols-2">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.3em] text-primary">Open source</p>
              <h2 id="oss-heading" className="mt-3 text-4xl font-extrabold leading-tight tracking-tight md:text-6xl">
                Like what you see?
                <br />
                <span className="gradient-text">Take it.</span>
              </h2>
              <p className="mt-5 max-w-md text-white/60">
                This whole site is open source. Clone it, restyle it, make it yours — every scroll effect
                is plain CSS + a tiny hook, no animation library.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={SITE.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-black transition hover:scale-[1.04]"
                >
                  <span className="material-symbols-outlined text-base!" aria-hidden>star</span>
                  Star / fork on GitHub
                </a>
                <button
                  type="button"
                  onClick={share}
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-bold transition hover:bg-white/10"
                >
                  <span className="material-symbols-outlined text-base!" aria-hidden>ios_share</span>
                  {copied === "link" ? "Link copied!" : "Share this site"}
                </button>
              </div>
            </div>

            {/* terminal */}
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-black/60 shadow-2xl">
              <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3" aria-hidden>
                <span className="size-3 rounded-full bg-[#ff5f57]" />
                <span className="size-3 rounded-full bg-[#febc2e]" />
                <span className="size-3 rounded-full bg-[#28c840]" />
                <span className="ml-3 text-xs text-white/40">~/my-next-portfolio</span>
              </div>
              <div className="space-y-3 p-5 font-mono text-sm">
                <p className="break-all text-white/90">
                  <span className="text-emerald-400">$ </span>
                  {CLONE_COMMAND}
                </p>
                <p className="text-white/90">
                  <span className="text-emerald-400">$ </span>npm install &amp;&amp; npm run dev
                </p>
                <p className="text-white/40"># → http://localhost:3000 ✨</p>
                <button
                  type="button"
                  onClick={() => copy(CLONE_COMMAND, "cmd")}
                  className="mt-2 inline-flex items-center gap-2 rounded-lg bg-white/10 px-3 py-2 text-xs font-bold transition hover:bg-white/20"
                >
                  <span className="material-symbols-outlined text-sm!" aria-hidden>
                    {copied === "cmd" ? "check" : "content_copy"}
                  </span>
                  {copied === "cmd" ? "Copied!" : "Copy clone command"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
