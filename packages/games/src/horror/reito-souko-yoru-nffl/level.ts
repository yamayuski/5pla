import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 冷凍倉庫（x=-3〜3, z=0〜12）。段ボールの山 danbo2, 温度表示 ondo4, 冷凍機 reitoki, 防寒着 bokan, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8aa0b0");
  const wall = b.mat("#b0c8d8");
  const ceil = b.mat("#506878");
  b.room("rs", [0, 0, 6.0], 6, 12, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0a1016"), { locked: true, interactive: false });
  b.register("danbo2", b.box("danbo2", [1.6, 1.6, 1.2], [-2.0, 0.8, 4], b.mat("#b0a080")));
  b.register("ondo4", b.box("ondo4", [0.4, 0.2, 0.05], [2.8, 1.8, 5], b.mat("#202830")));
  b.register("reitoki", b.box("reitoki", [1.0, 1.6, 1.0], [2.3, 0.8, 8], b.mat("#708090")));
  b.register("bokan", b.box("bokan", [0.5, 1.4, 0.3], [-2.6, 0.8, 8.5], b.mat("#c04030")));
  b.sign("rs-s", ["冷凍庫", "庫内　マイナス二十五度"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#3a7aa0", fg: "#ffffff" });
  b.lamp("rs", [0, 3.1999999999999997, 3.5999999999999996], "#d0ecff", 0.09, 6, true);
  b.lamp("rs", [0, 3.1999999999999997, 8.399999999999999], "#d0ecff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("tojita", [1.8, 0, 9.4], { ...fig, cloth: "#a8c8d8", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("tojita2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
