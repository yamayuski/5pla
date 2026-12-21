import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 醤油蔵の仕込み場（x=-3〜3, z=0〜12）。木桶 okeoke, 櫂 kai, 温度札 ondo, 麹棚 koji, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a3828");
  const wall = b.mat("#5a4630");
  const ceil = b.mat("#201810");
  b.room("sy", [0, 0, 6.0], 6, 12, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060404"), { locked: true, interactive: false });
  b.register("okeoke", b.box("okeoke", [1.8, 1.8, 1.8], [-1.8, 0.9, 4], b.mat("#5a3c20")));
  b.register("kai", b.box("kai", [0.1, 2.0, 0.1], [0.4, 1.0, 3], b.mat("#8a6a40")));
  b.register("ondo", b.box("ondo", [0.3, 0.4, 0.05], [2.8, 1.4, 6], b.mat("#e0d0a0")));
  b.register("koji", b.box("koji", [0.6, 1.6, 2.0], [2.6, 0.8, 8.5], b.mat("#6a5030")));
  b.sign("sy-s", ["醤油蔵", "櫂入れ　夜番"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#382818", fg: "#ffe8c8" });
  b.lamp("sy", [0, 3.0, 3.5999999999999996], "#d09060", 0.09, 6, true);
  b.lamp("sy", [0, 3.0, 8.399999999999999], "#d09060", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("moromi-hito", [1.6, 0, 9.5], { ...fig, cloth: "#1c1410", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("moromi-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
