import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 警察署の取調フロア（x=-3〜3, z=0〜11）。検知器 kenchiki, 取調机 torishirabe, マジックミラー mirror3, 留置の扉 ryuchi, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a7078");
  const wall = b.mat("#8a9098");
  const ceil = b.mat("#3a4048");
  b.room("sk3", [0, 0, 5.5], 6, 11, 2.7, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.7, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0a0c10"), { locked: true, interactive: false });
  b.register("kenchiki", b.box("kenchiki", [0.3, 0.2, 0.2], [2.4, 0.95, 3.5], b.mat("#404850")));
  b.register("torishirabe", b.box("torishirabe", [1.2, 0.8, 0.8], [-0.5, 0.4, 6], b.mat("#7a7a70")));
  b.register("mirror3", b.box("mirror3", [2.0, 1.2, 0.05], [0, 1.6, 10.8], b.mat("#6a8090")));
  b.register("ryuchi", b.box("ryuchi", [0.1, 2.0, 0.9], [-2.95, 1.0, 8], b.mat("#505860")));
  b.sign("sk3-s", ["取調フロア", "夜間　留置中　一名"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#2a4a7a", fg: "#ffffff" });
  b.lamp("sk3", [0, 2.5, 3.3], "#e0f0ff", 0.09, 6, true);
  b.lamp("sk3", [0, 2.5, 7.699999999999999], "#e0f0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("yogisha", [-1.6, 0, 8.6], { ...fig, cloth: "#2a3038", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("yogisha2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
