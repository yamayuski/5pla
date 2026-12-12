import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 豚舎の通路（x=-3〜3, z=0〜14）。豚房 tonbou, 飼料槽 shiryousou, 換気扇 kanki, 消毒槽 shoudoku, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#706850");
  const wall = b.mat("#908868");
  const ceil = b.mat("#383020");
  b.room("tn2", [0, 0, 7.0], 6, 14, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0c0a06"), { locked: true, interactive: false });
  b.register("tonbou", b.box("tonbou", [1.8, 1.0, 1.4], [-2.0, 0.5, 3.5], b.mat("#807860")));
  b.register("shiryousou", b.box("shiryousou", [0.4, 0.4, 1.8], [2.6, 0.2, 5], b.mat("#606058")));
  b.register("kanki", b.box("kanki", [0.8, 0.8, 0.2], [0, 2.4, 13.9], b.mat("#a0a098")));
  b.register("shoudoku", b.box("shoudoku", [1.0, 0.2, 0.8], [-2.2, 0.1, 9], b.mat("#708880")));
  b.sign("tn2-s", ["豚舎", "夜間巡回　長靴着用"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#806040", fg: "#ffffff" });
  b.lamp("tn2", [0, 2.8, 4.2], "#ffe8c0", 0.09, 6, true);
  b.lamp("tn2", [0, 2.8, 9.799999999999999], "#ffe8c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hitoyou", [1.5, 0, 10.8], { ...fig, cloth: "#a09080", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hitoyou2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
