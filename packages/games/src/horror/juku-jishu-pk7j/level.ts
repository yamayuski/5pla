import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 学習塾の自習室（x=-3〜3, z=0〜11）。答案 toan, 席札 sekifuda, ホワイトボード board, 時計 tokei3, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a9098");
  const wall = b.mat("#c0c8d0");
  const ceil = b.mat("#d0d8e0");
  b.room("js", [0, 0, 5.5], 6, 11, 2.7, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.7, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#506068"), { locked: true, interactive: false });
  b.register("toan", b.box("toan", [0.5, 0.05, 0.4], [-2.0, 0.8, 4], b.mat("#f0f0f0")));
  b.register("sekifuda", b.box("sekifuda", [0.3, 0.2, 0.05], [2.0, 0.9, 6], b.mat("#e0e0a0")));
  b.register("board", b.box("board", [2.0, 1.2, 0.05], [0, 1.6, 10.85], b.mat("#f4f4f0")));
  b.register("tokei3", b.cylinder("tokei3", 0.3, 0.05, [2.95, 2.2, 5], b.mat("#e8e8e0")));
  b.sign("js-s", ["合格まで　あと　○日", "最後まで　諦めない"], [0.9, 0.5], [0, 2.3, 10.9], Math.PI, { bg: "#2050a0", fg: "#ffffff" });
  b.lamp("js", [0, 2.5, 4], "#f0f8ff", 0.2, 6, true);
  b.lamp("js", [0, 2.5, 8], "#e8f0f8", 0.18, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("seito", [1.8, 0, 8.5], { ...fig, cloth: "#505860", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("seito2", [0, 0, 10.0], { ...fig, cloth: "#181c20", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
