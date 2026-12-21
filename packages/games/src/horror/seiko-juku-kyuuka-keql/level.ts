import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 学習塾の自習室（x=-3〜3, z=0〜12）。自習ブース buusu, 黒板 kokuban2, 成績表 seiseki, 時計 tokei4, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#c8c8b8");
  const wall = b.mat("#a0a090");
  const ceil = b.mat("#b0b0a0");
  b.room("jk", [0, 0, 6.0], 6, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040404"), { locked: true, interactive: false });
  b.register("buusu", b.box("buusu", [1.4, 1.4, 0.8], [-2.0, 0.7, 4], b.mat("#8a8a7a")));
  b.register("kokuban2", b.box("kokuban2", [2.4, 1.2, 0.1], [0.0, 1.8, 11.8], b.mat("#2a4a3a")));
  b.register("seiseki", b.box("seiseki", [1.0, 1.4, 0.1], [2.9, 1.6, 5], b.mat("#e8e0c8")));
  b.register("tokei4", b.box("tokei4", [0.5, 0.5, 0.1], [-2.9, 2.4, 8], b.mat("#f0f0e0")));
  b.sign("jk-s", ["自習室", "自習室　二十二時閉室"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#6a7a5a", fg: "#ffffff" });
  b.lamp("jk", [0, 2.8, 3.5999999999999996], "#f0f0d0", 0.09, 6, true);
  b.lamp("jk", [0, 2.8, 8.399999999999999], "#f0f0d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("seito", [-1.6, 0, 9.4], { ...fig, cloth: "#1a1a28", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("seito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
