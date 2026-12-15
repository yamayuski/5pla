import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 駅前の歩道（x=-2.5〜2.5, z=0〜16）。点字ブロック tenji, 信号機 shingo, ベンチ benchi, バス停 basu, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a5a60");
  const wall = b.mat("#4a4a54");
  const ceil = b.mat("#202024");
  b.room("tj", [0, 0, 8.0], 5, 16, 5.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 5.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010102"), { locked: true, interactive: false });
  b.register("tenji", b.box("tenji", [0.5, 0.05, 3.0], [0, 0.03, 3], b.mat("#e0c020")));
  b.register("shingo", b.box("shingo", [0.2, 3.0, 0.2], [2.2, 1.5, 6], b.mat("#505860")));
  b.register("benchi", b.box("benchi", [1.6, 0.5, 0.5], [-2.0, 0.25, 9], b.mat("#706850")));
  b.register("basu", b.box("basu", [0.1, 2.2, 1.0], [2.3, 1.1, 12], b.mat("#a0a8b0")));
  b.sign("tj-s", ["歩道", "この先　工事中　迂回"], [0.9, 0.45], [0, 2.3, 15.9], Math.PI, { bg: "#505020", fg: "#fff8c0" });
  b.lamp("tj", [0, 4.8, 4.8], "#e0e0a0", 0.09, 6, true);
  b.lamp("tj", [0, 4.8, 11.2], "#e0e0a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("tj-hito", [0.0, 0, 14.0], { ...fig, cloth: "#08080a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("tj-hito2", [0, 0, 15.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
