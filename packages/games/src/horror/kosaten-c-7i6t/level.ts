import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 郊外の交差点の歩道と待機所（x=-2.5〜2.5, z=0〜12）。計数器 keisu, 折り畳み椅子 isu, 信号柱 shingo, 白線 sen, 待機所の戸 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#707080");
  const wall = b.mat("#404048");
  const ceil = b.mat("#04040a");
  b.room("ks", [0, 0, 6.0], 5, 12, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#000004"), { locked: true, interactive: false });
  b.register("keisu", b.box("keisu", [0.3, 0.1, 0.2], [-1.2, 0.95, 2.4], b.mat("#c0c0c0")));
  b.register("isu", b.box("isu", [0.5, 0.5, 0.5], [-1.2, 0.25, 2.4], b.mat("#404850")));
  b.register("shingo", b.box("shingo", [0.2, 3.0, 0.2], [2.0, 1.5, 6.0], b.mat("#303030")));
  b.register("sen", b.box("sen", [3.0, 0.02, 0.6], [0, 0.01, 8.0], b.mat("#e8e8e8")));
  b.sign("ks-s", ["調査所", "交通量　調査　中　午前　二時　から　四時"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#04040a", fg: "#c8d0ff" });
  b.lamp("ks", [0, 3.0, 3.5999999999999996], "#c8d0ff", 0.09, 6, true);
  b.lamp("ks", [0, 3.0, 8.399999999999999], "#c8d0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ks-hito", [0.0, 0, 10.4], { ...fig, cloth: "#010104", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ks-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
