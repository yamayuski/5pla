import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 旅館の貸切風呂の脱衣所（x=-3〜3, z=0〜12）。使用中の札 fuda, 脱衣籠 kago, 湯船の戸 yufune, 洗い場の桶 oke, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a5a48");
  const wall = b.mat("#8a7050");
  const ceil = b.mat("#5a4a38");
  b.room("ro", [0, 0, 6.0], 5, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0a0806"), { locked: true, interactive: false });
  b.register("fuda", b.box("fuda", [0.4, 0.6, 0.05], [-2.0, 1.5, 3.5], b.mat("#c8a050")));
  b.register("kago", b.box("kago", [0.6, 0.4, 0.6], [2.0, 0.2, 5], b.mat("#a08050")));
  b.register("yufune", b.box("yufune", [1.6, 0.6, 1.8], [-1.5, 0.3, 8], b.mat("#7a5a3a")));
  b.register("oke", b.box("oke", [0.4, 0.25, 0.4], [2.0, 0.12, 9], b.mat("#c8a878")));
  b.sign("ro-s", ["貸切風呂", "貸切　四十五分"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#5a3a2a", fg: "#f0e0c0" });
  b.lamp("ro", [0, 2.8, 3.5999999999999996], "#f0d8a0", 0.09, 6, true);
  b.lamp("ro", [0, 2.8, 8.399999999999999], "#f0d8a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kyaku3", [1.4, 0, 9.6], { ...fig, cloth: "#c8c0b0", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kyaku4", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
