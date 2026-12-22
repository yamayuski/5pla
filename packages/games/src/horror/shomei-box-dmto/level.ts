import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 夜の駅裏コンコース（x=-3〜3, z=0〜12）。証明写真機 booth, 自販機 jihanki, ベンチ bench, 時刻表 jikoku, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a8e8a");
  const wall = b.mat("#5a5e5a");
  const ceil = b.mat("#0e100e");
  b.room("sb", [0, 0, 6.0], 6, 12, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010101"), { locked: true, interactive: false });
  b.register("booth", b.box("booth", [1.2, 2.2, 1.2], [-2.2, 1.1, 3.2], b.mat("#2a4a6a")));
  b.register("jihanki", b.box("jihanki", [0.9, 1.8, 0.7], [2.4, 0.9, 5.0], b.mat("#c03030")));
  b.register("bench", b.box("bench", [1.8, 0.5, 0.6], [-2.2, 0.25, 7.4], b.mat("#6a6a5a")));
  b.register("jikoku", b.box("jikoku", [1.4, 1.0, 0.1], [2.8, 1.6, 9.0], b.mat("#e0e0d0")));
  b.sign("sb-s", ["駅裏", "写真機　故障中　ではありません"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#0e100e", fg: "#d8f0e0" });
  b.lamp("sb", [0, 3.1999999999999997, 3.5999999999999996], "#d8f0e0", 0.09, 6, true);
  b.lamp("sb", [0, 3.1999999999999997, 8.399999999999999], "#d8f0e0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sb-hito", [0.0, 0, 10.4], { ...fig, cloth: "#040504", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sb-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
