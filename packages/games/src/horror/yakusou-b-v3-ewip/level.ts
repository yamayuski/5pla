import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 薬草園のガラス温室（x=-3〜3, z=0〜12）。鉢の棚 hachi, 散水栓 sansui, 作業台 sagyou, 温度計 ondo, 出入口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#709070");
  const wall = b.mat("#80a080");
  const ceil = b.mat("#304030");
  b.room("yb", [0, 0, 6.0], 6, 12, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010201"), { locked: true, interactive: false });
  b.register("hachi", b.box("hachi", [0.6, 1.0, 2.4], [-2.4, 0.5, 3.5], b.mat("#708050")));
  b.register("sansui", b.box("sansui", [0.2, 0.8, 0.2], [2.6, 0.4, 5], b.mat("#608090")));
  b.register("sagyou", b.box("sagyou", [1.6, 0.9, 0.7], [-2.0, 0.45, 8], b.mat("#907850")));
  b.register("ondo", b.box("ondo", [0.2, 0.5, 0.1], [2.9, 1.4, 9.5], b.mat("#c0c0a0")));
  b.sign("yb-s", ["温室", "夜間の鉢は　名前を呼ばない"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#304030", fg: "#e0f8d0" });
  b.lamp("yb", [0, 3.1999999999999997, 3.5999999999999996], "#e0ffd0", 0.09, 6, true);
  b.lamp("yb", [0, 3.1999999999999997, 8.399999999999999], "#e0ffd0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("yb-hito", [0.0, 0, 10.4], { ...fig, cloth: "#060a06", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("yb-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
