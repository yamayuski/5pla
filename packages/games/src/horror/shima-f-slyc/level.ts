import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 小さな島の浜辺と洞窟入口（x=-3〜3, z=0〜12）。流木 ryuuboku, 焚き火跡 takibi, 救難信号の旗 hata, 岩の裂け目 iwa, 岩場の出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a8068");
  const wall = b.mat("#6a604a");
  const ceil = b.mat("#242018");
  b.room("sm", [0, 0, 6.0], 6, 12, 3, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010100"), { locked: true, interactive: false });
  b.register("ryuuboku", b.box("ryuuboku", [1.6, 0.4, 0.4], [-1.8, 0.2, 3.0], b.mat("#7a6a50")));
  b.register("takibi", b.box("takibi", [0.8, 0.2, 0.8], [1.0, 0.1, 5.5], b.mat("#2a2018")));
  b.register("hata", b.box("hata", [0.1, 2.0, 0.1], [-2.0, 1.0, 7.5], b.mat("#c04030")));
  b.register("iwa", b.box("iwa", [0.8, 2.0, 0.3], [2.0, 1.0, 10.5], b.mat("#403830")));
  b.sign("sm-s", ["浜辺", "私は　三日目で　もう　ここを出た"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#242018", fg: "#ffe0a0" });
  b.lamp("sm", [0, 2.8, 3.5999999999999996], "#ffe0a0", 0.09, 6, true);
  b.lamp("sm", [0, 2.8, 8.399999999999999], "#ffe0a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sm-hito", [0.0, 0, 10.4], { ...fig, cloth: "#080604", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sm-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
