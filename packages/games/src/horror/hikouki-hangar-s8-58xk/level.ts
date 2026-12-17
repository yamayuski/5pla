import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 小型機格納庫（x=-6〜6, z=0〜20）。機体 kitai, 工具台 kougu, 燃料タンク nenryou, 整備記録台 kiroku, 格納庫扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#7a808a");
  const wall = b.mat("#8a909a");
  const ceil = b.mat("#2a303a");
  b.room("hg", [0, 0, 10.0], 12, 20, 7.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 12, 7.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#000102"), { locked: true, interactive: false });
  b.register("kitai", b.box("kitai", [2.4, 1.6, 6.0], [-2, 0.8, 8], b.mat("#d0d0d0")));
  b.register("kougu", b.box("kougu", [1.2, 0.9, 0.6], [3.5, 0.45, 5], b.mat("#a03030")));
  b.register("nenryou", b.box("nenryou", [1.0, 1.2, 1.0], [4.5, 0.6, 12], b.mat("#c0c030")));
  b.register("kiroku", b.box("kiroku", [1.0, 1.0, 0.6], [-5, 0.5, 3], b.mat("#706858")));
  b.sign("hg-s", ["格納庫", "夜間整備　搭乗者数　確認済み　（零名）"], [0.9, 0.45], [0, 2.3, 19.9], Math.PI, { bg: "#203060", fg: "#f0f8ff" });
  b.lamp("hg", [0, 6.8, 6.0], "#d0e8ff", 0.09, 6, true);
  b.lamp("hg", [0, 6.8, 14.0], "#d0e8ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hg-hito", [0.0, 0, 18.4], { ...fig, cloth: "#05060a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hg-hito2", [0, 0, 19.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
