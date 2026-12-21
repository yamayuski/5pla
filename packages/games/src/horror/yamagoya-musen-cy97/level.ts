import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 山小屋の無線室（x=-3〜3, z=0〜11）。無線機 musen2, 薪ストーブ stove2, 登山記録 touzan, 毛布の山 moufu, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#7a6a58");
  const wall = b.mat("#9a8a74");
  const ceil = b.mat("#4a3c2c");
  b.room("ym", [0, 0, 5.5], 6, 11, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#14100a"), { locked: true, interactive: false });
  b.register("musen2", b.box("musen2", [0.8, 0.5, 0.5], [-2.3, 0.95, 4], b.mat("#404840")));
  b.register("stove2", b.box("stove2", [0.7, 1.0, 0.7], [2.3, 0.5, 4], b.mat("#303030")));
  b.register("touzan", b.box("touzan", [0.5, 0.05, 0.4], [-2.4, 0.95, 7.5], b.mat("#d8d0b0")));
  b.register("moufu", b.box("moufu", [1.2, 0.5, 1.0], [2.2, 0.25, 8.5], b.mat("#8a4a3a")));
  b.sign("ym-s", ["山小屋", "無線　毎時〇〇分に交信"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#6a4a2a", fg: "#fff0d0" });
  b.lamp("ym", [0, 2.4, 3.3], "#ffd8a0", 0.09, 6, true);
  b.lamp("ym", [0, 2.4, 7.699999999999999], "#ffd8a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("izoku", [-1.6, 0, 9.4], { ...fig, cloth: "#9aa0a8", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("izoku2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
