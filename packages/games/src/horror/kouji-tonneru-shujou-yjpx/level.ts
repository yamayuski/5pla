import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 作業員宿舎の食堂と廊下（x=-3〜3, z=0〜12）。点呼表 tenko2, 作業着のロッカー locker3, 食堂のテーブル shokudo2, 宿舎の戸 yado, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a8a78");
  const wall = b.mat("#6a6a58");
  const ceil = b.mat("#5a5a48");
  b.room("kt2", [0, 0, 6.0], 6, 12, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040404"), { locked: true, interactive: false });
  b.register("tenko2", b.box("tenko2", [1.0, 1.2, 0.1], [-2.9, 1.4, 4], b.mat("#e0d8c0")));
  b.register("locker3", b.box("locker3", [1.0, 1.8, 0.5], [2.6, 0.9, 5], b.mat("#5a6a5a")));
  b.register("shokudo2", b.box("shokudo2", [1.8, 0.7, 0.8], [-1.5, 0.35, 8], b.mat("#7a5a38")));
  b.register("yado", b.box("yado", [1.0, 2.0, 0.1], [1.5, 1.0, 10.8], b.mat("#6a4a30")));
  b.sign("kt2-s", ["宿舎", "点呼　二十一時"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#8a8a5a", fg: "#202020" });
  b.lamp("kt2", [0, 2.5999999999999996, 3.5999999999999996], "#e8e0b0", 0.09, 6, true);
  b.lamp("kt2", [0, 2.5999999999999996, 8.399999999999999], "#e8e0b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sagyoin2", [1.6, 0, 9.4], { ...fig, cloth: "#c0b020", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sagyoin3", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
