import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** ゴルフ練習場の打席（x=-3〜3, z=0〜13）。ボールカゴ kago, 打席マット matto, スコア表 score, 自販機 jihanki, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#304830");
  const wall = b.mat("#486050");
  const ceil = b.mat("#1c2818");
  b.room("gf", [0, 0, 6.5], 6, 13, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060a06"), { locked: true, interactive: false });
  b.register("kago", b.box("kago", [0.7, 0.5, 0.5], [-2.4, 0.25, 3], b.mat("#c0c0b0")));
  b.register("matto", b.box("matto", [1.4, 0.05, 1.4], [2.0, 0.03, 4.5], b.mat("#30a040")));
  b.register("score", b.box("score", [0.9, 0.7, 0.1], [-2.8, 1.5, 7], b.mat("#e8e8d8")));
  b.register("jihanki", b.box("jihanki", [0.8, 1.8, 0.7], [2.4, 0.9, 9], b.mat("#2060a0")));
  b.sign("gf-s", ["練習場", "閉場　午後十時"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#305830", fg: "#ffffff" });
  b.lamp("gf", [0, 3.1999999999999997, 3.9], "#d8f0b0", 0.09, 6, true);
  b.lamp("gf", [0, 3.1999999999999997, 9.1], "#d8f0b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("suburi", [-1.6, 0, 10.5], { ...fig, cloth: "#a0a890", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("suburi2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
