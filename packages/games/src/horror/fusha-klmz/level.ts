import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 風力発電機の塔内ナセル（x=-1.5〜1.5, z=0〜16）。足元側 z=0 に点検口、z=16 のハブ室へ続く。
 * ブレーキレバー brake1〜3 を interact。ハブ室の影 hub は z=15.5。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a6e72", { specular: 0.4 });
  const wall = b.mat("#c8ccd0");
  const ceil = b.mat("#b0b4b8");
  const red = b.mat("#a82020", { emissive: "#400808" });
  b.room("nacelle", [0, 0, 8], 3, 16, 2.6, { floor, wall, ceiling: ceil }, ["n"]);
  b.wallWithGap("hub-wall", "x", [0, 0, 16], 3, 2.6, [0, 1.0, 2.1], wall);
  b.door("hub-door", [-0.5, 0, 16], 1.0, 2.1, 0, b.mat("#505860"), { locked: true, interactive: false });
  b.room("hub", [0, 0, 18.4], 3.6, 4.8, 3, { floor, wall: b.mat("#8a8e92"), ceiling: ceil }, ["s"]);
  b.cylinder("shaft", 2.6, 0.45, [0.9, 1.3, 9], b.mat("#404448", { specular: 0.7 }));
  b.box("gen", [1.0, 1.4, 3.0], [-0.8, 0.7, 5], b.mat("#8a9096"));
  b.sign("brk1", ["ブレーキ ①", "解除"], [0.4, 0.25], [-1.47, 1.5, 4], Math.PI / 2, { bg: "#201010", fg: "#ff6050", glow: 0.5 });
  b.sign("brk2", ["ブレーキ ②", "解除"], [0.4, 0.25], [-1.47, 1.5, 9], Math.PI / 2, { bg: "#201010", fg: "#ff6050", glow: 0.5 });
  b.sign("brk3", ["ブレーキ ③", "解除"], [0.4, 0.25], [-1.47, 1.5, 14], Math.PI / 2, { bg: "#201010", fg: "#ff6050", glow: 0.5 });
  b.sign("warn", ["回転中 立入禁止"], [0.9, 0.22], [0, 2.1, 1.0], 0, { bg: "#f0c820", fg: "#222", glow: 0.3 });
  b.box("stripe", [3, 0.02, 0.2], [0, 0.01, 7], red, { collide: false });
  b.lamp("nac", [0, 2.4, 3], "#fff4d8", 0.5, 8, true);
  b.lamp("nac", [0, 2.4, 11], "#fff4d8", 0.5, 8, true);
  b.lamp("hub", [0, 2.7, 18.4], "#ff5030", 0.6, 7, true).light.setEnabled(false);
  const f = b.figure("hub-fig", [0, 0, 19.2], { skin: "#aeb2ac", cloth: "#d86020", hair: "#050505", eyes: "#000000", height: 1.1 }, false);
  f.rotation.y = Math.PI;
  const w = b.figure("worker", [0, 0, 13.6], { skin: "#aeb2ac", cloth: "#d86020", hair: "#050505", eyes: "#000000", height: 1.0 }, false);
  w.rotation.y = Math.PI;
  return {};
};
