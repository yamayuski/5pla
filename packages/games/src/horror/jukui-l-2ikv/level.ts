import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 学習塾の自習室（x=-3〜3, z=0〜12）。個別ブース buusu, 黒板 kokuban, 答案の束 toan, 時計 tokei, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#808878");
  const wall = b.mat("#68705a");
  const ceil = b.mat("#30382c");
  b.room("jk", [0, 0, 6.0], 6, 12, 3, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020201"), { locked: true, interactive: false });
  b.register("buusu", b.box("buusu", [1.6, 1.4, 0.6], [-1.8, 0.7, 3], b.mat("#8a9080")));
  b.register("kokuban", b.box("kokuban", [0.2, 1.2, 2.4], [-2.9, 1.4, 7], b.mat("#203828")));
  b.register("toan", b.box("toan", [0.5, 0.1, 0.4], [1.6, 0.8, 5.5], b.mat("#f0f0e0")));
  b.register("tokei", b.box("tokei", [0.5, 0.5, 0.1], [1.5, 2.3, 11.9], b.mat("#e0e0d0")));
  b.sign("jk-s", ["自習室", "制限時間　あと　わずか　鉛筆を　置くな"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#30382c", fg: "#f0f8d8" });
  b.lamp("jk", [0, 2.8, 3.5999999999999996], "#f0f8d8", 0.09, 6, true);
  b.lamp("jk", [0, 2.8, 8.399999999999999], "#f0f8d8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("jk-hito", [0.0, 0, 10.4], { ...fig, cloth: "#060804", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("jk-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
