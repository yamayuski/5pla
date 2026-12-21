import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 南極観測基地の食料庫（x=-3〜3, z=0〜10）。缶詰棚 kanzume、在庫表 zaiko、冷凍庫 reitou、無線機 musen9、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#9aa4a8");
  const wall = b.mat("#c0ccd0");
  const ceil = b.mat("#7c888c");
  b.room("nk", [0, 0, 5.0], 6, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#2c3438"), { locked: true, interactive: false });
  b.register("kanzume", b.box("kanzume", [2.0, 1.8, 0.5], [-2.5, 0.9, 4], b.mat("#808890")));
  b.register("zaiko", b.box("zaiko", [0.5, 0.04, 0.4], [0.5, 0.9, 3], b.mat("#e8e8e0")));
  b.register("reitou", b.box("reitou", [1.2, 1.1, 0.7], [2.3, 0.55, 6.5], b.mat("#d0d8dc")));
  b.register("musen9", b.box("musen9", [0.4, 0.3, 0.2], [-2.7, 1.3, 8], b.mat("#303030")));
  b.sign("nk-s", ["食料庫", "越冬隊　在庫管理"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#2060a0", fg: "#ffffff" });
  b.lamp("nk", [0, 2.4, 3.0], "#c8e0f0", 0.09, 6, true);
  b.lamp("nk", [0, 2.4, 7.0], "#c8e0f0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("taiin", [1.8, 0, 8.4], { ...fig, cloth: "#a02820", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("taiin2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
