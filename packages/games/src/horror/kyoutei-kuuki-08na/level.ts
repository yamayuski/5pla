import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 高速道路のSAの休憩室（x=-3〜3, z=0〜10）。自販機 jihanki、窓際の席 madogiwa、地図 chizu、仮眠ベンチ bench4、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#506068");
  const wall = b.mat("#708890");
  const ceil = b.mat("#304048");
  b.room("kk", [0, 0, 5.0], 6, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#101820"), { locked: true, interactive: false });
  b.register("jihanki", b.box("jihanki", [0.8, 1.8, 0.6], [-2.5, 0.9, 3], b.mat("#c03030")));
  b.register("madogiwa", b.box("madogiwa", [2.0, 0.9, 0.6], [0, 0.45, 9.4], b.mat("#404850")));
  b.register("chizu", b.box("chizu", [0.8, 0.6, 0.05], [2.9, 1.5, 5], b.mat("#d0d0b0")));
  b.register("bench4", b.box("bench4", [0.6, 0.4, 2.0], [2.2, 0.2, 7], b.mat("#606870")));
  b.sign("kk-s", ["休憩室", "仮眠は　三十分まで"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#2060c0", fg: "#ffffff" });
  b.lamp("kk", [0, 2.4, 3.0], "#d0f0ff", 0.09, 6, true);
  b.lamp("kk", [0, 2.4, 7.0], "#d0f0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("untenshu3", [-1.4, 0, 8.0], { ...fig, cloth: "#202428", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("untenshu4", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
