import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** コインランドリーの店内（x=-3〜3, z=0〜10）。洗濯機 wash、乾燥機 dryer2、畳み台 fold、貼り紙 notice、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#505860");
  const wall = b.mat("#c8d0d4");
  const ceil = b.mat("#d0d8dc");
  b.room("ldr", [0, 0, 5.0], 6, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#305068"), { locked: true, interactive: false });
  b.register("wash", b.box("wash", [0.9, 1.0, 0.8], [-2.5, 0.5, 3], b.mat("#e0e8ec")));
  b.register("dryer2", b.box("dryer2", [0.9, 1.0, 0.8], [-2.5, 0.5, 6], b.mat("#d0d8dc")));
  b.register("fold", b.box("fold", [1.4, 0.9, 0.8], [2.4, 0.45, 5], b.mat("#8a9098")));
  b.register("notice", b.box("notice", [0.6, 0.4, 0.05], [2.95, 1.6, 8], b.mat("#f0e090")));
  b.sign("coin", ["乾燥　１００円", "２２：３０ 完了"], [0.8, 0.4], [0, 2.0, 9.9], Math.PI, { bg: "#101820", fg: "#80ff90" });
  b.lamp("ldr", [0, 2.5, 3.5], "#f0fff8", 0.25, 7, true);
  b.lamp("ldr", [0, 2.5, 7.5], "#e0f8f0", 0.2, 7, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("customer", [2.4, 0, 6.8], { ...fig, cloth: "#404860", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("dryerman", [0, 0, 9.4], { ...fig, cloth: "#303840", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
