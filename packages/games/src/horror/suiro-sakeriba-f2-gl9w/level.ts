import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 川沿いの孵化場の飼育棟（x=-3〜3, z=0〜12）。稚魚水槽 suisou, 水温計 suion, 給餌機 kyuji, 長靴の棚 nagagutsu, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#7a8a8a");
  const wall = b.mat("#8a9a9a");
  const ceil = b.mat("#3a4a4a");
  b.room("sr", [0, 0, 6.0], 6, 12, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020406"), { locked: true, interactive: false });
  b.register("suisou", b.box("suisou", [2.0, 0.8, 1.0], [-1.5, 0.4, 3.5], b.mat("#406878")));
  b.register("suion", b.box("suion", [0.3, 0.3, 0.1], [2.9, 1.4, 5], b.mat("#e0e0d0")));
  b.register("kyuji", b.box("kyuji", [0.5, 0.8, 0.5], [2.2, 0.4, 7.5], b.mat("#a0a8a0")));
  b.register("nagagutsu", b.box("nagagutsu", [1.2, 0.8, 0.4], [-2.5, 0.4, 9.5], b.mat("#304030")));
  b.sign("sr-s", ["飼育棟", "夜間　水温　8度を　保つこと"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#305058", fg: "#d8f4f4" });
  b.lamp("sr", [0, 2.5999999999999996, 3.5999999999999996], "#d8f0f0", 0.09, 6, true);
  b.lamp("sr", [0, 2.5999999999999996, 8.399999999999999], "#d8f0f0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sr-hito", [0.0, 0, 10.8], { ...fig, cloth: "#060a0c", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sr-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
