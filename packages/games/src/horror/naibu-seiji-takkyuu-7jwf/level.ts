import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 町の卓球場（x=-3〜3, z=0〜12）。卓球台 takkyu, ラケット racket, ネット net, 得点板 tokuten, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a8a6a");
  const wall = b.mat("#4a6a4a");
  const ceil = b.mat("#3a5a3a");
  b.room("tk", [0, 0, 6.0], 7, 12, 3.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 7, 3.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040604"), { locked: true, interactive: false });
  b.register("takkyu", b.box("takkyu", [1.5, 0.8, 2.8], [0.0, 0.4, 5.5], b.mat("#2a5a8a")));
  b.register("racket", b.box("racket", [0.2, 0.05, 0.3], [-2.4, 0.9, 4], b.mat("#c03020")));
  b.register("net", b.box("net", [1.8, 0.2, 0.05], [0.0, 0.9, 5.5], b.mat("#e0e0e0")));
  b.register("tokuten", b.box("tokuten", [1.0, 0.6, 0.1], [2.8, 1.6, 8], b.mat("#203020")));
  b.sign("tk-s", ["卓球場", "一時間　五百円"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#4a7a4a", fg: "#ffffff" });
  b.lamp("tk", [0, 3.3, 3.5999999999999996], "#e0f0d0", 0.09, 6, true);
  b.lamp("tk", [0, 3.3, 8.399999999999999], "#e0f0d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("senshu", [0, 0, 9.4], { ...fig, cloth: "#c8c8c8", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("senshu2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
