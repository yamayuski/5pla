import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 森林鉄道の駅舎（x=-3〜3, z=0〜14）。切符鋏 hasami, 時刻表 jikoku, 信号灯 shingoutou, 客車 kyakusha, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#40503c");
  const wall = b.mat("#586a50");
  const ceil = b.mat("#222c20");
  b.room("kb", [0, 0, 7.0], 6, 14, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060a05"), { locked: true, interactive: false });
  b.register("hasami", b.box("hasami", [0.3, 0.2, 0.1], [-2.7, 1.0, 3], b.mat("#808888")));
  b.register("jikoku", b.box("jikoku", [0.8, 0.5, 0.05], [2.8, 1.8, 5], b.mat("#e8e0c0")));
  b.register("shingoutou", b.box("shingoutou", [0.2, 1.2, 0.2], [-2.7, 0.6, 9], b.mat("#c02020")));
  b.register("kyakusha", b.box("kyakusha", [1.0, 1.6, 3.0], [2.2, 0.8, 11], b.mat("#606850")));
  b.sign("kb-s", ["駅舎", "最終　二十時十分"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#304028", fg: "#f0f0c8" });
  b.lamp("kb", [0, 3.0, 4.2], "#e0e0a0", 0.09, 6, true);
  b.lamp("kb", [0, 3.0, 9.799999999999999], "#e0e0a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kisha-kyaku", [1.4, 0, 11], { ...fig, cloth: "#181c14", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kisha-kyaku2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
