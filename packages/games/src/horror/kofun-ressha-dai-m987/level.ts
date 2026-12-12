import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 冷凍倉庫の庫内（x=-3〜3, z=0〜13）。霜の棚 shimo, フォークリフト fork, 温度計 ondo3, 段ボールの山 danboru, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8aa0b0");
  const wall = b.mat("#aac0d0");
  const ceil = b.mat("#6a8090");
  b.room("rt", [0, 0, 6.5], 6, 13, 3.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0c1418"), { locked: true, interactive: false });
  b.register("shimo", b.box("shimo", [0.5, 2.4, 2.4], [-2.6, 1.2, 4], b.mat("#b0c8d8")));
  b.register("fork", b.box("fork", [1.0, 1.2, 1.8], [2.2, 0.6, 5], b.mat("#c0a020")));
  b.register("ondo3", b.box("ondo3", [0.3, 0.4, 0.1], [2.8, 1.4, 9], b.mat("#d0d0c0")));
  b.register("danboru", b.box("danboru", [1.2, 1.0, 1.0], [-1.8, 0.5, 10], b.mat("#a08850")));
  b.sign("rt-s", ["冷凍庫", "マイナス二十五度　長時間入庫禁止"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#2a6aa0", fg: "#ffffff" });
  b.lamp("rt", [0, 3.5999999999999996, 3.9], "#e0f4ff", 0.09, 6, true);
  b.lamp("rt", [0, 3.5999999999999996, 9.1], "#e0f4ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kori", [1.6, 0, 11.0], { ...fig, cloth: "#c8e0f0", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kori2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
