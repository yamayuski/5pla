import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 客の車の運転席周辺を模した、駐車場の小屋（x=-3〜3, z=0〜12）。客の車 sha, 代行伝票 dendai, 無線機 musen2, 自販機 jihan3, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#484850");
  const wall = b.mat("#606068");
  const ceil = b.mat("#202028");
  b.room("du", [0, 0, 6.0], 6, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#06060a"), { locked: true, interactive: false });
  b.register("sha", b.box("sha", [1.8, 1.4, 4.2], [-1.8, 0.7, 5], b.mat("#303848")));
  b.register("dendai", b.box("dendai", [0.4, 0.05, 0.3], [2.4, 0.95, 3], b.mat("#e8e0c0")));
  b.register("musen2", b.box("musen2", [0.4, 0.3, 0.3], [2.5, 0.9, 7], b.mat("#303030")));
  b.register("jihan3", b.box("jihan3", [0.8, 1.8, 0.7], [2.4, 0.9, 10], b.mat("#c03030")));
  b.sign("du-s", ["駐車場", "代行　待機中"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#404058", fg: "#f0f0ff" });
  b.lamp("du", [0, 2.8, 3.5999999999999996], "#ffd0a0", 0.09, 6, true);
  b.lamp("du", [0, 2.8, 8.399999999999999], "#ffd0a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kyaku-kage", [1.7, 0, 9.4], { ...fig, cloth: "#181820", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kyaku-kage2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
