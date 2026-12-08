import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 平屋の一軒家。玄関ホール(z=0〜4)から廊下(z=4〜14)、突き当たりに分電盤。
 * 西にリビング、東に和室。灯り group は kitchen / living / washitsu。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a4a3a");
  const wall = b.mat("#c8bfa8");
  const tatami = b.mat("#7a8450");
  const ceil = b.mat("#d8d0bc");
  const m = { floor, wall, ceiling: ceil };

  b.room("hall", [0, 0, 7], 2.4, 14, 2.5, m, ["e", "w", "s"]);
  b.wallWithGap("hall-w", "z", [-1.2, 0, 7], 14, 2.5, [-3, 1.0, 2.1], wall);
  b.wallWithGap("hall-e", "z", [1.2, 0, 7], 14, 2.5, [3, 1.0, 2.1], wall);
  b.room("living", [-4.2, 0, 4], 6, 5, 2.5, { floor, wall, ceiling: ceil }, ["e"]);
  b.room("washitsu", [4.2, 0, 10], 6, 5, 2.5, { floor: tatami, wall, ceiling: ceil }, ["w"]);
  b.box("panel", [0.5, 0.7, 0.15], [0, 1.4, 13.9], b.mat("#6a6a68"), { collide: false });
  const brk1 = b.sign("brk1", ["台所", "OFF"], [0.14, 0.2], [-0.15, 1.4, 13.8], 0, { bg: "#202020", fg: "#f0c040", glow: 0.3 });
  const brk2 = b.sign("brk2", ["居間", "OFF"], [0.14, 0.2], [0, 1.4, 13.8], 0, { bg: "#202020", fg: "#f0c040", glow: 0.3 });
  const brk3 = b.sign("brk3", ["和室", "OFF"], [0.14, 0.2], [0.15, 1.4, 13.8], 0, { bg: "#202020", fg: "#f0c040", glow: 0.3 });
  void brk1; void brk2; void brk3;
  const on = (n: string, t: string) => b.sign(`${n}-on`, [t, "ON"], [0.14, 0.2], [n === "brk1" ? -0.15 : n === "brk2" ? 0 : 0.15, 1.4, 13.79], 0, { bg: "#103018", fg: "#80ff90", glow: 0.5 });
  on("brk1", "台所").setEnabled(false);
  on("brk2", "居間").setEnabled(false);
  on("brk3", "和室").setEnabled(false);
  b.box("sofa", [2.2, 0.6, 0.9], [-4.6, 0.3, 1.8], b.mat("#3a3040"));
  b.box("table", [1.6, 0.45, 1.0], [-4.2, 0.22, 4.8], b.mat("#4a3a2a"));
  b.box("chabudai", [1.1, 0.35, 1.1], [4.4, 0.17, 10], b.mat("#3a2a1c"));
  b.sign("calendar", ["12月", "（　）"], [0.5, 0.6], [-1.17, 1.5, 9], Math.PI / 2 * -1, { bg: "#eee8d8", fg: "#331", glow: 0.1 });

  b.lamp("kitchen", [0, 2.3, 4], "#ffe0a0", 0.7, 8, true).light.setEnabled(false);
  b.lamp("living", [-4.2, 2.3, 4], "#ffe0a0", 0.7, 7, true).light.setEnabled(false);
  b.lamp("washitsu", [4.2, 2.3, 10], "#ffe0a0", 0.6, 7, true).light.setEnabled(false);

  const fig = { skin: "#bdb7aa", cloth: "#38303a", hair: "#080808", eyes: "#000000", height: 1.0 };
  const a = b.figure("sitter-l", [-4.6, 0.3, 4.9], { ...fig, longHair: true, height: 0.85 }, false);
  a.rotation.y = Math.PI;
  const c = b.figure("sitter-w", [4.4, 0, 10.8], { ...fig, cloth: "#c8c0b0", height: 0.85 }, false);
  c.rotation.y = Math.PI;
  b.figure("stand-h", [0, 0, 4.2], { ...fig, cloth: "#202028" }, false);
  return {};
};
