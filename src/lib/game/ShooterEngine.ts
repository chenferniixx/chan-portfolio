import { COLORS, HEIGHT, TUNING, WIDTH } from "./constants";
import { drawScene } from "./draw";
import type {
  Bullet,
  Enemy,
  EngineEvents,
  GameStatus,
  Particle,
  Player,
  Star,
} from "./types";

const rand = (min: number, max: number) => min + Math.random() * (max - min);
const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

/**
 * A tiny canvas shooter. The ship follows the pointer, fires automatically,
 * and enemies are labelled with skills. Framework-agnostic: React only mounts
 * it and listens to the events.
 */
export class ShooterEngine {
  private status: GameStatus = "idle";
  private readonly ctx: CanvasRenderingContext2D;
  private readonly fontFamily: string;
  private raf = 0;
  private last = 0;
  private time = 0;

  private player: Player = this.initialPlayer();
  private bullets: Bullet[] = [];
  private enemies: Enemy[] = [];
  private particles: Particle[] = [];
  private stars: Star[] = this.createStars();

  private score = 0;
  private lives: number = TUNING.startLives;
  private kills = 0;
  private fireCooldown = 0;
  private spawnCooldown = 0.6;

  constructor(
    private readonly canvas: HTMLCanvasElement,
    private readonly skills: readonly string[],
    private readonly events: EngineEvents,
  ) {
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("2D canvas is not supported");
    this.ctx = ctx;
    this.fontFamily = getComputedStyle(canvas).fontFamily || "sans-serif";

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = WIDTH * dpr;
    canvas.height = HEIGHT * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  // ───────── lifecycle ─────────

  mount() {
    this.canvas.addEventListener("pointermove", this.onPointer);
    this.canvas.addEventListener("pointerdown", this.onPointer);
    window.addEventListener("keydown", this.onKey);
    document.addEventListener("visibilitychange", this.onVisibility);
    this.raf = requestAnimationFrame(this.frame);
  }

  destroy() {
    cancelAnimationFrame(this.raf);
    this.canvas.removeEventListener("pointermove", this.onPointer);
    this.canvas.removeEventListener("pointerdown", this.onPointer);
    window.removeEventListener("keydown", this.onKey);
    document.removeEventListener("visibilitychange", this.onVisibility);
  }

  start() {
    this.score = 0;
    this.kills = 0;
    this.lives = TUNING.startLives;
    this.bullets = [];
    this.enemies = [];
    this.particles = [];
    this.fireCooldown = 0;
    this.spawnCooldown = 0.6;
    this.player.invuln = 0;
    this.emitStats();
    this.setStatus("playing");
  }

  pause() {
    if (this.status === "playing") this.setStatus("paused");
  }

  resume() {
    if (this.status === "paused") this.setStatus("playing");
  }

  private setStatus(status: GameStatus) {
    this.status = status;
    this.events.onStatus(status);
  }

  private get level() {
    return 1 + Math.floor(this.kills / TUNING.killsPerLevel);
  }

  private emitStats() {
    this.events.onStats({ score: this.score, lives: this.lives, level: this.level });
  }

  // ───────── input ─────────

  private onPointer = (e: PointerEvent) => {
    const rect = this.canvas.getBoundingClientRect();
    // On touch screens keep the ship above the finger so it stays visible
    const touchLift = e.pointerType === "touch" ? 70 : 0;
    this.player.tx = clamp(((e.clientX - rect.left) / rect.width) * WIDTH, 24, WIDTH - 24);
    this.player.ty = clamp(((e.clientY - rect.top) / rect.height) * HEIGHT - touchLift, 40, HEIGHT - 24);
  };

  private onKey = (e: KeyboardEvent) => {
    if (e.key === "Escape") this.pause();
  };

  private onVisibility = () => {
    if (document.hidden) this.pause();
  };

  // ───────── loop ─────────

  private frame = (now: number) => {
    const dt = Math.min(TUNING.maxDt, (now - this.last) / 1000 || 0);
    this.last = now;
    this.time += dt;

    this.updateAmbient(dt);
    if (this.status === "playing") this.updateGameplay(dt);

    drawScene(this.ctx, {
      status: this.status,
      time: this.time,
      player: this.player,
      bullets: this.bullets,
      enemies: this.enemies,
      particles: this.particles,
      stars: this.stars,
      fontFamily: this.fontFamily,
    });
    this.raf = requestAnimationFrame(this.frame);
  };

  /** Things that animate even before the game starts. */
  private updateAmbient(dt: number) {
    const k = 1 - Math.exp(-TUNING.followSmoothing * dt);
    this.player.x += (this.player.tx - this.player.x) * k;
    this.player.y += (this.player.ty - this.player.y) * k;

    const drift = this.status === "playing" ? 1 + this.level * 0.15 : 0.5;
    for (const s of this.stars) {
      s.y += s.speed * drift * dt;
      if (s.y > HEIGHT) {
        s.y = -4;
        s.x = rand(0, WIDTH);
      }
    }

    if (this.status !== "paused") {
      for (const p of this.particles) {
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.life -= dt;
      }
      this.particles = this.particles.filter((p) => p.life > 0);
    }
  }

  private updateGameplay(dt: number) {
    const { player } = this;
    player.invuln = Math.max(0, player.invuln - dt);

    // auto-fire (double shot from level 3)
    this.fireCooldown -= dt;
    if (this.fireCooldown <= 0) {
      this.fireCooldown = TUNING.fireInterval;
      if (this.level >= 3) {
        this.bullets.push({ x: player.x - 9, y: player.y - 14 }, { x: player.x + 9, y: player.y - 14 });
      } else {
        this.bullets.push({ x: player.x, y: player.y - 20 });
      }
    }
    for (const b of this.bullets) b.y -= TUNING.bulletSpeed * dt;
    this.bullets = this.bullets.filter((b) => b.y > -20);

    // spawn
    this.spawnCooldown -= dt;
    if (this.spawnCooldown <= 0) {
      this.spawnCooldown = Math.max(0.32, 0.95 - (this.level - 1) * 0.07);
      this.spawnEnemy();
    }

    for (const e of this.enemies) {
      e.age += dt;
      e.flash = Math.max(0, e.flash - dt);
      e.y += e.vy * dt;
      if (e.kind === "zigzag") {
        e.x = clamp(e.baseX + Math.sin(e.age * 2.2 + e.seed) * 80, e.w / 2, WIDTH - e.w / 2);
      }
    }

    this.resolveBulletHits();
    this.resolvePlayerHits();
    this.enemies = this.enemies.filter((e) => e.y - e.h / 2 < HEIGHT);
  }

  // ───────── spawning & collisions ─────────

  private spawnEnemy() {
    const label = this.skills[Math.floor(Math.random() * this.skills.length)];
    const roll = Math.random();
    const kind = roll < 0.15 && this.level >= 2 ? "tank" : roll < 0.5 ? "zigzag" : "drifter";

    this.ctx.font = `700 ${kind === "tank" ? 17 : 15}px ${this.fontFamily}`;
    const textW = this.ctx.measureText(label).width;
    const w = textW + (kind === "tank" ? 44 : 32);
    const h = kind === "tank" ? 42 : 32;
    const x = rand(w / 2 + 10, WIDTH - w / 2 - 10);
    const speed = (85 + this.level * 12 + rand(0, 30)) * (kind === "tank" ? 0.6 : 1);
    const hp = kind === "tank" ? 3 : 1;

    this.enemies.push({
      kind, label, x, baseX: x, y: -h, w, h, vy: speed, hp, maxHp: hp,
      age: 0, seed: rand(0, Math.PI * 2), flash: 0,
    });
  }

  private resolveBulletHits() {
    for (const e of this.enemies) {
      if (e.hp <= 0) continue;
      this.bullets = this.bullets.filter((b) => {
        const hit =
          Math.abs(b.x - e.x) < e.w / 2 + 3 && Math.abs(b.y - e.y) < e.h / 2 + 6;
        if (!hit || e.hp <= 0) return true; // miss, or target already destroyed this frame
        e.hp -= 1;
        e.flash = 0.08;
        this.burst(b.x, b.y, 3, COLORS.white, 90);
        if (e.hp <= 0) this.destroyEnemy(e);
        return false;
      });
    }
    this.enemies = this.enemies.filter((e) => e.hp > 0);
  }

  private destroyEnemy(e: Enemy) {
    this.score += 10 * e.maxHp;
    this.kills += 1;
    this.burst(e.x, e.y, 22, e.kind === "zigzag" ? COLORS.pink : COLORS.blue, 220);
    this.events.onSkill(e.label);
    this.emitStats();
  }

  private resolvePlayerHits() {
    const { player } = this;
    if (player.invuln > 0) return;
    for (const e of this.enemies) {
      // circle vs rectangle
      const nx = clamp(player.x, e.x - e.w / 2, e.x + e.w / 2);
      const ny = clamp(player.y, e.y - e.h / 2, e.y + e.h / 2);
      if (Math.hypot(player.x - nx, player.y - ny) > TUNING.playerRadius) continue;

      e.hp = 0;
      this.lives -= 1;
      player.invuln = TUNING.invulnerableFor;
      this.burst(player.x, player.y, 30, COLORS.pink, 260);
      this.emitStats();
      if (this.lives <= 0) {
        this.setStatus("over");
        this.events.onGameOver(this.score);
      }
      break;
    }
  }

  private burst(x: number, y: number, count: number, color: string, speed: number) {
    for (let i = 0; i < count; i++) {
      const a = rand(0, Math.PI * 2);
      const v = rand(speed * 0.3, speed);
      const life = rand(0.35, 0.8);
      this.particles.push({
        x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v,
        life, max: life, size: rand(2, 4.5), color,
      });
    }
  }

  // ───────── setup helpers ─────────

  private initialPlayer(): Player {
    return { x: WIDTH / 2, y: HEIGHT - 80, tx: WIDTH / 2, ty: HEIGHT - 80, invuln: 0 };
  }

  private createStars(): Star[] {
    return Array.from({ length: 70 }, () => ({
      x: rand(0, WIDTH), y: rand(0, HEIGHT), speed: rand(20, 90), size: rand(1, 2.2),
    }));
  }
}
