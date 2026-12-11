"use client";

import { useEffect, useRef, useState } from "react";
import { SKILLS } from "@/constants/skills";
import { TUNING } from "@/lib/game/constants";
import { ShooterEngine } from "@/lib/game/ShooterEngine";
import type { GameStats, GameStatus } from "@/lib/game/types";
import GameOverlay from "./GameOverlay";
import SkillCollection from "./SkillCollection";

const BEST_KEY = "chan-portfolio:best-score";

function readBest(): number {
  try {
    return Number(localStorage.getItem(BEST_KEY)) || 0;
  } catch {
    return 0;
  }
}

export default function ArcadeGame() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const engineRef = useRef<ShooterEngine | null>(null);

  const [status, setStatus] = useState<GameStatus>("idle");
  const [stats, setStats] = useState<GameStats>({ score: 0, lives: TUNING.startLives, level: 1 });
  const [best, setBest] = useState(0);
  const [found, setFound] = useState<ReadonlySet<string>>(new Set());

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const engine = new ShooterEngine(canvas, SKILLS, {
      onStatus: setStatus,
      onStats: setStats,
      onSkill: (label) => setFound((prev) => (prev.has(label) ? prev : new Set(prev).add(label))),
      onGameOver: (score) => {
        const next = Math.max(readBest(), score);
        try {
          localStorage.setItem(BEST_KEY, String(next));
        } catch {
          /* storage unavailable (private mode) — best score just won't persist */
        }
        setBest(next);
      },
    });
    engine.mount();
    engineRef.current = engine;

    // Don't keep shooting while the player is looking at something else
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) engine.pause();
    }, { threshold: 0.25 });
    io.observe(canvas);

    return () => {
      io.disconnect();
      engine.destroy();
      engineRef.current = null;
    };
  }, []);

  function play() {
    setBest(readBest());
    engineRef.current?.start();
  }

  const playing = status === "playing";

  return (
    <div className="space-y-6">
      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-surface-deep shadow-[0_0_80px_-30px_rgba(244,143,199,0.5)]">
        <canvas
          ref={canvasRef}
          className={`block aspect-[16/9] w-full ${playing ? "cursor-none touch-none" : ""}`}
          role="img"
          aria-label="Mini space shooter game. Move your mouse to fly the ship and shoot the skills."
        />

        {/* HUD */}
        <div className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between p-4 text-xs font-bold uppercase tracking-[0.2em] md:p-6">
          <div className="space-y-1">
            <p className="text-white/50">Score</p>
            <p className="text-2xl tabular-nums text-white md:text-3xl">{stats.score}</p>
          </div>
          <p className="rounded-full border border-white/10 bg-black/30 px-3 py-1 text-white/70 backdrop-blur">
            Level {stats.level}
          </p>
          <div className="space-y-1 text-right">
            <p className="text-white/50">Lives</p>
            <p className="text-2xl tracking-widest md:text-3xl" aria-label={`${stats.lives} lives left`}>
              {Array.from({ length: TUNING.startLives }, (_, i) => (
                <span key={i} className={i < stats.lives ? "text-primary" : "text-white/15"}>♥</span>
              ))}
            </p>
          </div>
        </div>

        <GameOverlay
          status={status}
          score={stats.score}
          best={best}
          onPlay={play}
          onResume={() => engineRef.current?.resume()}
        />
      </div>

      <SkillCollection found={found} />
    </div>
  );
}
