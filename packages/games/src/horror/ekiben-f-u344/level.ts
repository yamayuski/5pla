import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 地方駅のホームと待合室（x=-2.5〜2.5, z=0〜12）。ワゴン wagon, 時刻表 jikoku, ベンチ bench, 自販機 jihanki, 改札 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a8a80");
  const wall = b.mat("#6a6a60");
  const ceil = b.mat("#08080c");
  b.room("eb", [0, 0, 6.0], 5, 12, 3.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 3.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#000004"), { locked: true, interactive: false });
  b.register("wagon", b.box("wagon", [0.7, 1.0, 0.7], [-1.8, 0.5, 2.8], b.mat("#9a6a3a")));
  b.register("jikoku", b.box("jikoku", [1.4, 0.9, 0.1], [1.2, 1.6, 5.0], b.mat("#d8d8d0")));
  b.register("bench", b.box("bench", [1.6, 0.5, 0.5], [-1.6, 0.25, 6.8], b.mat("#506050")));
  b.register("jihanki", b.box("jihanki", [0.9, 1.8, 0.7], [2.0, 0.9, 8.8], b.mat("#3050a0")));
  b.sign("eb-s", ["ホーム", "最終列車　発車済み　改札　閉鎖"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#08080c", fg: "#d8e8ff" });
  b.lamp("eb", [0, 3.4, 3.5999999999999996], "#d8e8ff", 0.09, 6, true);
  b.lamp("eb", [0, 3.4, 8.399999999999999], "#d8e8ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("eb-hito", [0.0, 0, 10.4], { ...fig, cloth: "#010104", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("eb-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
