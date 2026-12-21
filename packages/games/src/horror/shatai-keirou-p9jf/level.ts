import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 社宅の一階廊下の管理室（x=-2.5〜2.5, z=0〜10）。空き部屋の鍵 akibeya、掲示板 keiji2、テレビの光の窓 mado16、ブレーカー breaker2、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#585048");
  const wall = b.mat("#78706a");
  const ceil = b.mat("#403830");
  b.room("st", [0, 0, 5.0], 5, 10, 2.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#181410"), { locked: true, interactive: false });
  b.register("akibeya", b.box("akibeya", [1.2, 0.9, 0.15], [-2.4, 1.4, 4], b.mat("#484038")));
  b.register("keiji2", b.box("keiji2", [1.0, 0.8, 0.04], [2.45, 1.5, 4.5], b.mat("#785830")));
  b.register("mado16", b.box("mado16", [2.0, 1.0, 0.05], [0, 1.5, 9.85], b.mat("#4060a0")));
  b.register("breaker2", b.box("breaker2", [0.5, 0.7, 0.2], [2.3, 1.4, 7], b.mat("#505850")));
  b.sign("st-s", ["社宅　管理室", "空室　全戸"], [0.8, 0.4], [0, 2.1, 9.9], Math.PI, { bg: "#d8d0b8", fg: "#403828" });
  b.lamp("st", [0, 2.3, 3], "#d8c8a0", 0.1, 5, true);
  b.lamp("st", [0, 2.3, 7], "#d0c098", 0.08, 5, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hitokage", [1.7, 0, 8.6], { ...fig, cloth: "#383028", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hitokage2", [0, 0, 9.2], { ...fig, cloth: "#0c0c10", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
