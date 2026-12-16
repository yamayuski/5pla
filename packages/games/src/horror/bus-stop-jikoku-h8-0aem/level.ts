import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 山間の終点バス停（x=-3〜3, z=0〜11）。時刻表 jikoku, ベンチ benchi, 待合小屋の窓 mado, 屑籠 kuzu, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#303830");
  const wall = b.mat("#404840");
  const ceil = b.mat("#181e18");
  b.room("bs", [0, 0, 5.5], 6, 11, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010201"), { locked: true, interactive: false });
  b.register("jikoku", b.box("jikoku", [0.7, 1.0, 0.05], [-2.8, 1.5, 3], b.mat("#e0e0d0")));
  b.register("benchi", b.box("benchi", [1.8, 0.5, 0.6], [0, 0.25, 5], b.mat("#705830")));
  b.register("mado", b.box("mado", [1.0, 0.8, 0.05], [2.9, 1.4, 6.5], b.mat("#202830")));
  b.register("kuzu", b.box("kuzu", [0.4, 0.6, 0.4], [-2.2, 0.3, 8.5], b.mat("#505850")));
  b.sign("bs-s", ["終点バス停", "最終便　二十三時五十九分　（乗車の方は　先頭へ）"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#283028", fg: "#e0f8e8" });
  b.lamp("bs", [0, 2.5999999999999996, 3.3], "#c8e8d0", 0.09, 6, true);
  b.lamp("bs", [0, 2.5999999999999996, 7.699999999999999], "#c8e8d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("bs-hito", [0.0, 0, 9.6], { ...fig, cloth: "#040604", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("bs-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
