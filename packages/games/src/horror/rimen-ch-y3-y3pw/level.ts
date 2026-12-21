import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 路面電車の車庫（x=-3.5〜3.5, z=0〜13）。電車の車体 sharyou, 運転台の表示 unten, 点検ピット pit, 時刻表 jikoku, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#606858");
  const wall = b.mat("#707868");
  const ceil = b.mat("#2c3028");
  b.room("rc", [0, 0, 6.5], 7, 13, 3.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 7, 3.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010201"), { locked: true, interactive: false });
  b.register("sharyou", b.box("sharyou", [1.8, 2.4, 4.0], [-2.2, 1.2, 4.5], b.mat("#486848")));
  b.register("unten", b.box("unten", [0.8, 0.5, 0.1], [-1.2, 1.4, 2.5], b.mat("#202820")));
  b.register("pit", b.box("pit", [1.0, 0.05, 3.0], [2.4, 0.03, 7], b.mat("#101010")));
  b.register("jikoku", b.box("jikoku", [0.8, 1.0, 0.1], [3.4, 1.6, 10], b.mat("#e0d8c0")));
  b.sign("rc-s", ["車庫", "出庫予定なし　無人の電車を　動かすな"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#303828", fg: "#f0e8b8" });
  b.lamp("rc", [0, 3.4, 3.9], "#e0d8a8", 0.09, 6, true);
  b.lamp("rc", [0, 3.4, 9.1], "#e0d8a8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("rc-hito", [0.0, 0, 11.6], { ...fig, cloth: "#080a08", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("rc-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
