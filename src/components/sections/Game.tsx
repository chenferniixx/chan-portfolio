import ArcadeGame from "@/components/game/ArcadeGame";
import Reveal from "@/components/ui/Reveal";

export default function Game() {
  return (
    <section className="mx-auto max-w-[1100px] px-6 py-24" id="play" aria-labelledby="game-heading">
      <Reveal className="mb-10 text-center">
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-primary">Take a break</p>
        <h2 id="game-heading" className="mt-3 text-4xl font-extrabold tracking-tight md:text-6xl">
          Play a <span className="gradient-text">little.</span>
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-white/60">
          Built from scratch with the Canvas API — no game engine, no libraries. Same attention to
          detail, just more lasers.
        </p>
      </Reveal>
      <Reveal delay={120}>
        <ArcadeGame />
      </Reveal>
    </section>
  );
}
