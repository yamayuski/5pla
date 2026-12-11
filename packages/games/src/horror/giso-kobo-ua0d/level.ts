import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 義肢工房（x=-3〜3, z=0〜12）。石膏型 sekko, 義足の棚 gisoku, 作業台 sagyo, 採寸台 saisun, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a8a090");
  const wall = b.mat("#c8c0b0");
  const ceil = b.mat("#807868");
  b.room("gk", [0, 0, 6.0], 6, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#1a1814"), { locked: true, interactive: false });
  b.register("sekko", b.box("sekko", [0.8, 0.8, 0.8], [-2.3, 0.4, 4], b.mat("#e8e4d8")));
  b.register("gisoku", b.box("gisoku", [0.5, 1.6, 2.0], [2.7, 0.8, 4], b.mat("#6a5848")));
  b.register("sagyo", b.box("sagyo", [1.6, 0.9, 0.8], [-2.0, 0.45, 8], b.mat("#8a7050")));
  b.register("saisun", b.box("saisun", [0.8, 0.4, 1.8], [2.2, 0.2, 8.5], b.mat("#b0a898")));
  b.sign("gk-s", ["義肢工房", "納品　明日朝一番"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#5a6a4a", fg: "#ffffff" });
  b.lamp("gk", [0, 2.8, 3.5999999999999996], "#fff0d0", 0.09, 6, true);
  b.lamp("gk", [0, 2.8, 8.399999999999999], "#fff0d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kyaku5", [1.8, 0, 10.0], { ...fig, cloth: "#686058", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kyaku6", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
