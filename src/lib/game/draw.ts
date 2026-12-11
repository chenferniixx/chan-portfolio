import { COLORS, HEIGHT, WIDTH } from "./constants";
import type { Enemy, EnemyKind, Scene } from "./types";

const KIND_COLOR: Record<EnemyKind, string> = {
  drifter: COLORS.blue,
  zigzag: COLORS.pink,
  tank: COLORS.lavender,
};

export function drawScene(ctx: CanvasRenderingContext2D, scene: Scene) {
  ctx.clearRect(0, 0, WIDTH, HEIGHT);
  drawStars(ctx, scene);
  drawBullets(ctx, scene);
  scene.enemies.forEach((e) => drawEnemy(ctx, e, scene.fontFamily));
  drawParticles(ctx, scene);
  drawPlayer(ctx, scene);
}

function drawStars(ctx: CanvasRenderingContext2D, { stars }: Scene) {
  for (const s of stars) {
    ctx.globalAlpha = 0.25 + s.size * 0.25;
    ctx.fillStyle = COLORS.white;
    ctx.fillRect(s.x, s.y, s.size, s.size);
  }
  ctx.globalAlpha = 1;
}

function drawBullets(ctx: CanvasRenderingContext2D, { bullets }: Scene) {
  ctx.save();
  ctx.shadowColor = COLORS.pink;
  ctx.shadowBlur = 12;
  ctx.fillStyle = COLORS.white;
  for (const b of bullets) ctx.fillRect(b.x - 1.5, b.y - 10, 3, 16);
  ctx.restore();
}

function drawEnemy(ctx: CanvasRenderingContext2D, e: Enemy, fontFamily: string) {
  const color = KIND_COLOR[e.kind];
  const x = e.x - e.w / 2;
  const y = e.y - e.h / 2;

  ctx.save();
  ctx.shadowColor = color;
  ctx.shadowBlur = 14;
  ctx.fillStyle = e.flash > 0 ? "rgba(255,255,255,0.9)" : COLORS.panel;
  ctx.strokeStyle = color;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(x, y, e.w, e.h, e.h / 2);
  ctx.fill();
  ctx.stroke();
  ctx.shadowBlur = 0;

  ctx.fillStyle = e.flash > 0 ? "#0a0d18" : COLORS.white;
  ctx.font = `700 ${e.kind === "tank" ? 17 : 15}px ${fontFamily}`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(e.label, e.x, e.y + 1);

  if (e.maxHp > 1) {
    const pad = e.h / 2;
    const barW = e.w - pad;
    ctx.fillStyle = "rgba(255,255,255,0.15)";
    ctx.fillRect(e.x - barW / 2, y + e.h + 5, barW, 3);
    ctx.fillStyle = color;
    ctx.fillRect(e.x - barW / 2, y + e.h + 5, barW * (e.hp / e.maxHp), 3);
  }
  ctx.restore();
}

function drawParticles(ctx: CanvasRenderingContext2D, { particles }: Scene) {
  for (const p of particles) {
    ctx.globalAlpha = Math.max(0, p.life / p.max);
    ctx.fillStyle = p.color;
    ctx.fillRect(p.x - p.size / 2, p.y - p.size / 2, p.size, p.size);
  }
  ctx.globalAlpha = 1;
}

function drawPlayer(ctx: CanvasRenderingContext2D, { player, time }: Scene) {
  // blink while invulnerable
  if (player.invuln > 0 && Math.floor(time * 12) % 2 === 0) return;

  ctx.save();
  ctx.translate(player.x, player.y);

  // engine flame
  const flame = 12 + Math.sin(time * 40) * 5;
  const fg = ctx.createLinearGradient(0, 8, 0, 8 + flame);
  fg.addColorStop(0, COLORS.blue);
  fg.addColorStop(1, "rgba(90,174,255,0)");
  ctx.fillStyle = fg;
  ctx.beginPath();
  ctx.moveTo(-6, 9);
  ctx.lineTo(0, 9 + flame + 6);
  ctx.lineTo(6, 9);
  ctx.fill();

  // hull
  ctx.shadowColor = COLORS.pink;
  ctx.shadowBlur = 18;
  const hull = ctx.createLinearGradient(0, -22, 0, 16);
  hull.addColorStop(0, COLORS.white);
  hull.addColorStop(0.5, COLORS.pink);
  hull.addColorStop(1, COLORS.lavender);
  ctx.fillStyle = hull;
  ctx.beginPath();
  ctx.moveTo(0, -22);
  ctx.lineTo(16, 15);
  ctx.lineTo(0, 8);
  ctx.lineTo(-16, 15);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}
