import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 郷土資料館の展示室（x=-3〜3, z=0〜12）。農具の展示 nougu, 人物写真 shashin, 年表 nenpyo, ガラスケース case, 非常口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#908878");
  const wall = b.mat("#a09888");
  const ceil = b.mat("#504838");
  b.room("sr", [0, 0, 6.0], 6, 12, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030303"), { locked: true, interactive: false });
  b.register("nougu", b.box("nougu", [1.4, 0.8, 0.5], [-2.0, 0.4, 3.0], b.mat("#705030")));
  b.register("shashin", b.box("shashin", [0.8, 1.0, 0.05], [2.9, 1.6, 5.0], b.mat("#c0c0b0")));
  b.register("nenpyo", b.box("nenpyo", [1.2, 0.8, 0.05], [-2.9, 1.6, 7.5], b.mat("#e0e0d0")));
  b.register("case", b.box("case", [1.0, 1.2, 0.6], [2.0, 0.6, 9.5], b.mat("#909080")));
  b.sign("sr-s", ["資料館", "展示物には　お手を　触れないで　ください"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#304030", fg: "#f0f0e0" });
  b.lamp("sr", [0, 3.0, 3.5999999999999996], "#f0e8d0", 0.09, 6, true);
  b.lamp("sr", [0, 3.0, 8.399999999999999], "#f0e8d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sr-hito", [0.0, 0, 10.4], { ...fig, cloth: "#08080a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sr-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
