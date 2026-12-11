import type { System } from "@/types/system";

type SystemRowProps = { system: System; index: number };

export default function SystemRow({ system, index }: SystemRowProps) {
  const number = String(index + 1).padStart(2, "0");

  return (
    <li className="system-row group relative border-b border-white/10">
      <div className="grid items-center gap-x-8 gap-y-3 py-7 md:grid-cols-[4rem_1fr_auto] md:py-9">
        <span className="text-sm font-bold tabular-nums text-white/30 transition-colors group-hover:text-primary">
          {number}
        </span>

        <div>
          <h3 className="text-2xl font-extrabold tracking-tight transition-transform duration-500 group-hover:translate-x-2 md:text-4xl">
            {system.title}
          </h3>
          <p className="mt-2 max-w-xl text-sm text-white/50 md:text-base">{system.summary}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2 md:justify-end">
          {system.scope ? (
            <span className="rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-xs font-bold text-primary">
              {system.scope}
            </span>
          ) : null}
          <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-bold text-white/70">
            {system.domain}
          </span>
        </div>
      </div>

      {/* accent line that sweeps across on hover */}
      <span className="system-sweep" aria-hidden />
    </li>
  );
}
