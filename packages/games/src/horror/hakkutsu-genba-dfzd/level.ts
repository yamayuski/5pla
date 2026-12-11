import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 発掘現場のテント（x=-3〜3, z=0〜12）。トレンチ trench, 遺物台 ibutsu, 測量杭 kui, 調査日誌 nisshi2, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a6048");
  const wall = b.mat("#8a8060");
  const ceil = b.mat("#3a3420");
  b.room("hk2", [0, 0, 6.0], 6, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0e0c06"), { locked: true, interactive: false });
  b.register("trench", b.box("trench", [2.4, 0.2, 3.0], [-1.2, 0.1, 5], b.mat("#5a4a30")));
  b.register("ibutsu", b.box("ibutsu", [1.2, 0.8, 0.6], [2.4, 0.4, 4], b.mat("#a09070")));
  b.register("kui", b.box("kui", [0.1, 1.0, 0.1], [-2.8, 0.5, 9], b.mat("#d0a020")));
  b.register("nisshi2", b.box("nisshi2", [0.4, 0.05, 0.3], [2.4, 0.95, 8], b.mat("#e0d8b0")));
  b.sign("hk2-s", ["調査区", "立入禁止　発掘調査中"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#a08020", fg: "#201800" });
  b.lamp("hk2", [0, 2.8, 3.5999999999999996], "#e8dca0", 0.09, 6, true);
  b.lamp("hk2", [0, 2.8, 8.399999999999999], "#e8dca0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ibito", [-1.2, 0, 9.0], { ...fig, cloth: "#4a4030", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ibito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
