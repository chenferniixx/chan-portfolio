export type GameStatus = "idle" | "playing" | "paused" | "over";

export type EnemyKind = "drifter" | "zigzag" | "tank";

export type Enemy = {
  kind: EnemyKind;
  label: string;
  x: number;
  y: number;
  baseX: number;
  w: number;
  h: number;
  vy: number;
  hp: number;
  maxHp: number;
  age: number;
  seed: number;
  /** seconds of hit-flash remaining */
  flash: number;
};

export type Bullet = { x: number; y: number };

export type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  max: number;
  size: number;
  color: string;
};

export type Star = { x: number; y: number; speed: number; size: number };

export type Player = { x: number; y: number; tx: number; ty: number; invuln: number };

/** Everything the renderer needs — a read-only view of the engine state. */
export type Scene = {
  status: GameStatus;
  time: number;
  player: Player;
  bullets: Bullet[];
  enemies: Enemy[];
  particles: Particle[];
  stars: Star[];
  fontFamily: string;
};

export type GameStats = { score: number; lives: number; level: number };

export type EngineEvents = {
  onStatus: (status: GameStatus) => void;
  onStats: (stats: GameStats) => void;
  /** Fired every time an enemy is destroyed (label = skill name) */
  onSkill: (label: string) => void;
  onGameOver: (score: number) => void;
};
