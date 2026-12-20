import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 高速バスターミナルの待合と乗り場（x=-3〜3, z=0〜12）。電光掲示板 keiji, 券売機 kenbaiki, ベンチ bench, 荷物棚 nimotsu, 乗り場ゲート exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a8a90");
  const wall = b.mat("#6a6a70");
  const ceil = b.mat("#08080e");
  b.room("yk", [0, 0, 6.0], 6, 12, 3.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#000004"), { locked: true, interactive: false });
  b.register("keiji", b.box("keiji", [2.0, 0.6, 0.2], [0.0, 2.6, 2.4], b.mat("#101830")));
  b.register("kenbaiki", b.box("kenbaiki", [0.8, 1.6, 0.6], [-2.4, 0.8, 4.4], b.mat("#608090")));
  b.register("bench", b.box("bench", [2.0, 0.5, 0.6], [1.6, 0.25, 6.4], b.mat("#404048")));
  b.register("nimotsu", b.box("nimotsu", [1.2, 1.4, 0.6], [-2.2, 0.7, 8.4], b.mat("#505058")));
  b.sign("yk-s", ["待合所", "夜行便　乗車券　お持ちの方のみ　乗車"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#08080e", fg: "#d0e0ff" });
  b.lamp("yk", [0, 3.4, 3.5999999999999996], "#d0e0ff", 0.09, 6, true);
  b.lamp("yk", [0, 3.4, 8.399999999999999], "#d0e0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("yk-hito", [0.0, 0, 10.4], { ...fig, cloth: "#010104", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("yk-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
