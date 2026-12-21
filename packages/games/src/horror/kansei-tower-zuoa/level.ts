import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 空港の管制塔（x=-3〜3, z=0〜11）。レーダー radar, 無線機 musen4, 風向計 kazamuki, 窓 mado2, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#406060");
  const wall = b.mat("#608080");
  const ceil = b.mat("#203838");
  b.room("kt", [0, 0, 5.5], 6, 11, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060c0c"), { locked: true, interactive: false });
  b.register("radar", b.box("radar", [1.2, 0.9, 0.6], [0, 0.45, 2.5], b.mat("#101c1c")));
  b.register("musen4", b.box("musen4", [0.6, 0.4, 0.4], [2.4, 0.95, 4.5], b.mat("#304040")));
  b.register("kazamuki", b.box("kazamuki", [0.4, 0.8, 0.1], [-2.8, 1.4, 6], b.mat("#c0a040")));
  b.register("mado2", b.box("mado2", [2.0, 1.2, 0.05], [0, 1.6, 10.8], b.mat("#102030")));
  b.sign("kt-s", ["管制塔", "夜間　発着予定なし"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#2a6a6a", fg: "#ffffff" });
  b.lamp("kt", [0, 2.5999999999999996, 3.3], "#a0f0e0", 0.09, 6, true);
  b.lamp("kt", [0, 2.5999999999999996, 7.699999999999999], "#a0f0e0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kisho", [-1.2, 0, 8.8], { ...fig, cloth: "#1c2828", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kisho2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
