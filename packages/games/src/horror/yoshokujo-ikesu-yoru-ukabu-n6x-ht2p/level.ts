import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 夜の山間の養魚場（x=-4〜4, z=0〜16）。生簀 ikesu, 餌の袋 esa, 小屋 koya2, 網 ami, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a5848");
  const wall = b.mat("#304038");
  const ceil = b.mat("#0c1418");
  b.room("yu", [0, 0, 8.0], 8, 16, 4.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 8, 4.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#02040a"), { locked: true, interactive: false });
  b.register("ikesu", b.box("ikesu", [3.0, 0.3, 5.0], [-2.0, 0.15, 8], b.mat("#406070")));
  b.register("esa", b.box("esa", [0.6, 0.5, 0.4], [2.8, 0.25, 3], b.mat("#b09860")));
  b.register("koya2", b.box("koya2", [1.6, 2.2, 1.6], [3.0, 1.1, 10], b.mat("#706048")));
  b.register("ami", b.box("ami", [1.0, 0.05, 1.0], [0, 0.03, 5], b.mat("#808878")));
  b.sign("yu-s", ["養魚場", "夜間給餌　要　注意"], [0.9, 0.45], [0, 2.3, 15.9], Math.PI, { bg: "#304038", fg: "#d0f0e0" });
  b.lamp("yu", [0, 3.8, 4.8], "#a0d0c0", 0.09, 6, true);
  b.lamp("yu", [0, 3.8, 11.2], "#a0d0c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("yu-hito", [2.4, 0, 13.4], { ...fig, cloth: "#080c10", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("yu-hito2", [0, 0, 15.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
