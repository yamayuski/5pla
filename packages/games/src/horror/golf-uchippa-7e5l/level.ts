import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** ゴルフ練習場の打席棟（x=-4〜4, z=0〜12）。球数メーター meter、ボール機 feeder、ネット越しの窓 net、ロッカー rack、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#3a4a38");
  const wall = b.mat("#789068");
  const ceil = b.mat("#506048");
  b.room("dk", [0, 0, 6.0], 8, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 8, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#283828"), { locked: true, interactive: false });
  b.register("meter", b.box("meter", [0.5, 0.4, 0.1], [-3.9, 1.5, 4], b.mat("#202820")));
  b.register("feeder", b.box("feeder", [0.8, 1.0, 0.8], [-3.2, 0.5, 6], b.mat("#586858")));
  b.register("net", b.box("net", [6, 2.2, 0.05], [0, 1.6, 11.8], b.mat("#a8b8a0")));
  b.register("rack", b.box("rack", [0.4, 1.2, 1.4], [3.7, 0.6, 8], b.mat("#785838")));
  b.sign("tama", ["残り球数", "００００"], [0.8, 0.4], [0, 2.3, 11.8], Math.PI, { bg: "#081008", fg: "#ff5040" });
  b.lamp("dk", [0, 2.8, 3.5], "#f0ffd8", 0.3, 9, true);
  b.lamp("dk", [0, 2.8, 8.5], "#e0f8d0", 0.25, 9, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("golfer", [-2.5, 0, 7], { ...fig, cloth: "#484038", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("shadow2", [0, 0, 11.2], { ...fig, cloth: "#181c18", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
