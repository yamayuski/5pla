import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 山間の検問所のボックス（x=-2〜2, z=0〜11）。受付窓口 madoguchi, 通行証の棚 tana, 遮断機の操作盤 sousa, 監視モニター monitor, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#606858");
  const wall = b.mat("#707868");
  const ceil = b.mat("#2c3028");
  b.room("ks", [0, 0, 5.5], 4, 11, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020201"), { locked: true, interactive: false });
  b.register("madoguchi", b.box("madoguchi", [1.6, 0.2, 0.3], [-1.4, 1.0, 3], b.mat("#505850")));
  b.register("tana", b.box("tana", [0.4, 1.6, 1.4], [1.7, 0.8, 5], b.mat("#7a6a4a")));
  b.register("sousa", b.box("sousa", [0.6, 0.9, 0.5], [-1.6, 0.45, 7.5], b.mat("#404848")));
  b.register("monitor", b.box("monitor", [0.8, 0.6, 0.1], [1.8, 1.6, 9.5], b.mat("#101818")));
  b.sign("ks-s", ["検問所", "通行証なき者は　通すな　通した者は　通れ"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#303828", fg: "#f0f0c0" });
  b.lamp("ks", [0, 2.5999999999999996, 3.3], "#e8e8b0", 0.09, 6, true);
  b.lamp("ks", [0, 2.5999999999999996, 7.699999999999999], "#e8e8b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ks-hito", [0.0, 0, 9.6], { ...fig, cloth: "#080808", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ks-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
