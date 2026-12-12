import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 夜の水田と農小屋（x=-3〜3, z=0〜12）。水口 mizuguchi、農小屋の道具 dogu、案山子の杭 kui、揚水ポンプ pump、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#3a4a30");
  const wall = b.mat("#586a48");
  const ceil = b.mat("#2a3220");
  b.room("sm", [0, 0, 6.0], 6, 12, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080c06"), { locked: true, interactive: false });
  b.register("mizuguchi", b.box("mizuguchi", [0.8, 0.5, 0.6], [-2.2, 0.25, 4], b.mat("#6a7a70")));
  b.register("dogu", b.box("dogu", [0.6, 1.2, 1.4], [2.6, 0.6, 3.5], b.mat("#7a6040")));
  b.register("kui", b.box("kui", [0.15, 1.6, 0.15], [-2.5, 0.8, 7.5], b.mat("#6a5030")));
  b.register("pump", b.box("pump", [0.7, 0.7, 0.7], [2.2, 0.35, 8], b.mat("#3a6a4a")));
  b.sign("sm-s", ["水田", "水利組合　夜間当番"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#4a6a3a", fg: "#ffffff" });
  b.lamp("sm", [0, 3.0, 3.5999999999999996], "#c8e0a0", 0.09, 6, true);
  b.lamp("sm", [0, 3.0, 8.399999999999999], "#c8e0a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("noufu", [1.8, 0, 9.6], { ...fig, cloth: "#4a4a3a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("noufu2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
