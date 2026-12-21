import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** ドーム型の投影室と通路（x=-3〜3, z=0〜11）。投影機 toueiki, 座席 seki, 解説パネル panel, 操作盤 sosa, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#303048");
  const wall = b.mat("#202038");
  const ceil = b.mat("#0a0a18");
  b.room("pl", [0, 0, 5.5], 6, 11, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#000004"), { locked: true, interactive: false });
  b.register("toueiki", b.box("toueiki", [0.8, 1.0, 0.8], [0.0, 0.5, 5.5], b.mat("#202030")));
  b.register("seki", b.box("seki", [2.0, 0.6, 0.6], [-1.8, 0.3, 3.0], b.mat("#303050")));
  b.register("panel", b.box("panel", [1.2, 0.8, 0.1], [2.8, 1.4, 8.0], b.mat("#102040")));
  b.register("sosa", b.box("sosa", [1.0, 0.5, 0.6], [-2.2, 0.9, 9.0], b.mat("#202028")));
  b.sign("pl-s", ["投影室", "本日の星空　解説は　終了しました"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#0a0a18", fg: "#a0b0ff" });
  b.lamp("pl", [0, 3.1999999999999997, 3.3], "#a0b0ff", 0.09, 6, true);
  b.lamp("pl", [0, 3.1999999999999997, 7.699999999999999], "#a0b0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("pl-hito", [0.0, 0, 9.8], { ...fig, cloth: "#030308", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("pl-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
