import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * アパートの浴室と脱衣所。脱衣所（x=-1.5〜1.5, z=0〜2.5）、浴室（z=2.5〜6.5）。浴槽 tub は奥。
 * 給湯パネル panel（interact）、鏡 mirror、湯の水面 water。人影 bather は湯舟、standing は鏡の前。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const tile = b.mat("#c8d4d0", { specular: 0.5 });
  const wall = b.mat("#d8dcd8");
  const wood = b.mat("#8a6a48");
  const ceil = b.mat("#e0e4e0");
  b.room("dress", [0, 0, 1.25], 3, 2.5, 2.4, { floor: wood, wall, ceiling: ceil }, ["n"]);
  b.room("bath", [0, 0, 4.5], 3, 4, 2.4, { floor: tile, wall: tile, ceiling: ceil }, ["s"]);
  b.wallWithGap("bath-door", "x", [0, 0, 2.5], 3, 2.4, [0, 0.8, 2.0], wall);
  b.door("bathdoor", [-0.4, 0, 2.5], 0.8, 2.0, 0, b.mat("#e8e8e0"), { locked: false, interactive: false });
  b.box("tub", [1.4, 0.6, 2.0], [0.7, 0.3, 5.4], b.mat("#e8ece8"));
  b.box("water", [1.2, 0.04, 1.8], [0.7, 0.58, 5.4], b.mat("#8ab8c8", { alpha: 0.7, specular: 0.9 }), { collide: false }).isPickable = false;
  b.sign("mirror", ["　"], [0.9, 0.7], [-1.45, 1.5, 4.5], Math.PI / 2 * -1 + Math.PI, { bg: "#a8b8c0", fg: "#a8b8c0", glow: 0.5 });
  const pn = (n: string, t: string, col: string, on: boolean) => { const s = b.sign(n, ["給湯", t], [0.5, 0.3], [-0.9, 1.5, 6.45], Math.PI, { bg: "#101820", fg: col, glow: 0.8 }); s.setEnabled(on); };
  pn("panel", "40℃　追い焚き", "#a0e0ff", true);
  pn("panel2", "42℃　追い焚き中", "#ffc060", false);
  pn("panel3", "36.5℃", "#ff6060", false);
  b.lamp("room", [0, 2.2, 1.2], "#fff0d8", 0.5, 6, true);
  b.lamp("room", [0, 2.2, 4.5], "#fff0d8", 0.55, 6, true);
  const st = { skin: "#b0b0aa", cloth: "#d8d8d4", hair: "#050505", eyes: "#000000", height: 1.0, longHair: true };
  const a = b.figure("bather", [0.7, 0.2, 5.4], { ...st, height: 0.7 }, false);
  a.rotation.y = Math.PI;
  const s = b.figure("standing", [-0.6, 0, 3.2], st, false);
  s.rotation.y = Math.PI;
  return {};
};
