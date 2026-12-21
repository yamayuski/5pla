import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 斎場の控室（x=-3〜3, z=0〜12）。芳名帳 houmei、遺影 ei、線香台 senko、座布団の列 zabuton、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a6a64");
  const wall = b.mat("#8a8a82");
  const ceil = b.mat("#3c3c38");
  b.room("sg", [0, 0, 6.0], 6, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0e0e0c"), { locked: true, interactive: false });
  b.register("houmei", b.box("houmei", [0.5, 0.05, 0.4], [-2.4, 0.95, 2.5], b.mat("#f0f0e8")));
  b.register("ei", b.box("ei", [0.6, 0.8, 0.1], [0, 1.4, 11.8], b.mat("#e0e0e0")));
  b.register("senko", b.box("senko", [0.4, 0.9, 0.4], [1.8, 0.45, 9], b.mat("#403028")));
  b.register("zabuton", b.box("zabuton", [2.4, 0.1, 0.6], [-1.5, 0.05, 7], b.mat("#303040")));
  b.sign("sg-s", ["通夜", "故　　　儀　通夜式場"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#303030", fg: "#ffffff" });
  b.lamp("sg", [0, 2.8, 3.5999999999999996], "#f0e8d0", 0.09, 6, true);
  b.lamp("sg", [0, 2.8, 8.399999999999999], "#f0e8d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sanretsu", [1.8, 0, 8.4], { ...fig, cloth: "#101010", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sanretsu2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
