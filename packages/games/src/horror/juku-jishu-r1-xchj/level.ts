import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 学習塾の自習室（x=-3.5〜3.5, z=0〜12）。ブース buusu, 時計 tokei, 答案ファイル fairu, 自販機 jihanki, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#c8c8b8");
  const wall = b.mat("#d8d8c8");
  const ceil = b.mat("#6a6a5a");
  b.room("jj", [0, 0, 6.0], 7, 12, 2.7, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 7, 2.7, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#050504"), { locked: true, interactive: false });
  b.register("buusu", b.box("buusu", [1.6, 1.2, 0.6], [-2.0, 0.6, 3], b.mat("#a09070")));
  b.register("tokei", b.box("tokei", [0.5, 0.5, 0.05], [0, 2.1, 0.3], b.mat("#e0e0e0")));
  b.register("fairu", b.box("fairu", [0.8, 0.5, 0.4], [2.6, 0.9, 6], b.mat("#304060")));
  b.register("jihanki", b.box("jihanki", [0.9, 1.8, 0.7], [-3.0, 0.9, 9], b.mat("#b03030")));
  b.sign("jj-s", ["自習室", "自習室　私語・離席　厳禁"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#505040", fg: "#fffff0" });
  b.lamp("jj", [0, 2.5, 3.5999999999999996], "#fffff0", 0.09, 6, true);
  b.lamp("jj", [0, 2.5, 8.399999999999999], "#fffff0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("jj-hito", [0.0, 0, 10.8], { ...fig, cloth: "#0a0a08", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("jj-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
