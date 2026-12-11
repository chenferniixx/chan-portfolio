import type { GameStatus } from "@/lib/game/types";

type GameOverlayProps = {
  status: GameStatus;
  score: number;
  best: number;
  onPlay: () => void;
  onResume: () => void;
};

const BUTTON =
  "mt-6 rounded-full bg-white px-8 py-3.5 text-sm font-bold text-black transition hover:scale-105 hover:shadow-[0_0_40px_-4px_rgba(244,143,199,0.7)]";

export default function GameOverlay({ status, score, best, onPlay, onResume }: GameOverlayProps) {
  if (status === "playing") return null;

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/55 p-6 text-center backdrop-blur-[3px]">
      {status === "idle" && (
        <>
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-primary">Mini game</p>
          <h3 className="mt-3 text-3xl font-extrabold tracking-tight md:text-5xl">Shoot my tech stack.</h3>
          <p className="mt-3 max-w-md text-sm text-white/60 md:text-base">
            Move your mouse (or finger) to fly. Your ship fires automatically — hit a skill to
            collect it. Esc to pause.
          </p>
          <button type="button" className={BUTTON} onClick={onPlay}>Start game</button>
        </>
      )}
      {status === "paused" && (
        <>
          <h3 className="text-3xl font-extrabold tracking-tight md:text-4xl">Paused</h3>
          <button type="button" className={BUTTON} onClick={onResume}>Resume</button>
        </>
      )}
      {status === "over" && (
        <>
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-white/50">Game over</p>
          <h3 className="gradient-text mt-3 text-5xl font-extrabold tabular-nums md:text-7xl">{score}</h3>
          <p className="mt-2 text-sm text-white/60">Best: {best}</p>
          <button type="button" className={BUTTON} onClick={onPlay}>Play again</button>
        </>
      )}
    </div>
  );
}
