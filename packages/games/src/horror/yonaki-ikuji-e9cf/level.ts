import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 子守部屋と廊下（x=-2.5〜2.5, z=0〜12）。ベビーベッド beddo、オルゴール orugoru、ベビーモニター bm、洋服ダンス yofuku、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#c8b8b0");
  const wall = b.mat("#e0d0c8");
  const ceil = b.mat("#f0e8e0");
  b.room("yn", [0, 0, 6.0], 5, 12, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#a89080"), { locked: true, interactive: false });
  b.register("beddo", b.box("beddo", [1.0, 0.9, 0.6], [-2.0, 0.45, 4], b.mat("#e8e0d0")));
  b.register("orugoru", b.box("orugoru", [0.3, 0.25, 0.3], [2.2, 0.9, 6], b.mat("#c8a0b0")));
  b.register("bm", b.box("bm", [0.25, 0.3, 0.1], [-2.3, 1.0, 8], b.mat("#d8d8d8")));
  b.register("yofuku", b.box("yofuku", [1.2, 2.0, 0.5], [0, 1.0, 11.7], b.mat("#a89078")));
  b.sign("yn-s", ["ねんねの", "おへや"], [0.8, 0.4], [2.45, 2.0, 9], -Math.PI / 2, { bg: "#f0d8e0", fg: "#a04060" });
  b.lamp("yn", [0, 2.3, 4], "#ffd8c0", 0.1, 6, true);
  b.lamp("yn", [0, 2.3, 9], "#ffd0b8", 0.09, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("haha", [-1.6, 0, 9], { ...fig, cloth: "#785860", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kageko", [0, 0, 10.8], { ...fig, cloth: "#282028", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
