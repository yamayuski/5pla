import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 運動会前夜の校庭（x=-4〜4, z=0〜18）。ライン引き liner, 石灰の袋 sekkai, ゴールテープ tape, 来賓テント tent, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a7a58");
  const wall = b.mat("#304050");
  const ceil = b.mat("#0c1018");
  b.room("un", [0, 0, 9.0], 8, 18, 6.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 8, 6.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#02040a"), { locked: true, interactive: false });
  b.register("liner", b.box("liner", [0.4, 0.6, 0.8], [-1.0, 0.3, 2], b.mat("#e0e0e0")));
  b.register("sekkai", b.box("sekkai", [0.5, 0.4, 0.3], [3.0, 0.2, 4], b.mat("#f8f8f0")));
  b.register("tape", b.box("tape", [3.0, 0.05, 0.05], [0, 0.9, 12], b.mat("#d04040")));
  b.register("tent", b.box("tent", [2.0, 2.2, 1.6], [-3.0, 1.1, 9], b.mat("#d0d0e0")));
  b.sign("un-s", ["校庭", "明日　運動会　実施"], [0.9, 0.45], [0, 2.3, 17.9], Math.PI, { bg: "#203040", fg: "#f0f8ff" });
  b.lamp("un", [0, 5.8, 5.3999999999999995], "#f0f8ff", 0.09, 6, true);
  b.lamp("un", [0, 5.8, 12.6], "#f0f8ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("un-hito", [0.0, 0, 15.0], { ...fig, cloth: "#0a0c10", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("un-hito2", [0, 0, 17.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
