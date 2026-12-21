import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 無人駅の待合室（x=-3〜3, z=0〜10）。時刻表 timetable、改札 gate、券売機 ticket、ベンチ bench、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#706a5a");
  const wall = b.mat("#8a8272");
  const ceil = b.mat("#5a5448");
  b.room("eki", [0, 0, 5.0], 6, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#304050"), { locked: true, interactive: false });
  b.register("timetable", b.box("timetable", [1.2, 0.8, 0.05], [0, 1.6, 9.9], b.mat("#e8e0c8")));
  b.register("gate", b.box("gate", [0.1, 1.0, 1.2], [-2.5, 0.5, 3], b.mat("#606870")));
  b.register("ticket", b.box("ticket", [0.6, 1.2, 0.4], [2.5, 0.6, 4], b.mat("#405060")));
  b.register("bench", b.box("bench", [1.8, 0.45, 0.5], [2.4, 0.22, 7.5], b.mat("#6a4a30")));
  b.sign("clock", ["最終　下り", "２３：４０"], [0.8, 0.4], [-2.95, 2.0, 7], Math.PI / 2, { bg: "#101010", fg: "#ffd060" });
  b.lamp("eki", [0, 2.5, 3.5], "#fff0c0", 0.25, 7, true);
  b.lamp("eki", [0, 2.5, 7.5], "#ffe8b0", 0.2, 7, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("stationmaster", [0, 0, 8.8], { ...fig, cloth: "#2a3a5a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("passenger", [0, 0, 9.4], { ...fig, cloth: "#403830", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
