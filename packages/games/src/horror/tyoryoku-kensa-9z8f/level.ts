import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 耳鼻科の防音検査室（x=-2〜2, z=0〜8）。検査椅子 isu6、ヘッドホン headphone、押しボタン oshi、聴力表 chart、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#d8d8d0");
  const wall = b.mat("#f0f0e8");
  const ceil = b.mat("#b8b8b0");
  b.room("ty", [0, 0, 4.0], 4, 8, 2.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#383838"), { locked: true, interactive: false });
  b.register("isu6", b.box("isu6", [0.6, 0.9, 0.6], [0, 0.45, 3], b.mat("#506070")));
  b.register("headphone", b.box("headphone", [0.3, 0.2, 0.2], [0.8, 1.0, 3], b.mat("#202020")));
  b.register("oshi", b.box("oshi", [0.2, 0.1, 0.2], [-0.8, 0.9, 3], b.mat("#c03030")));
  b.register("chart", b.box("chart", [1.0, 0.7, 0.05], [1.9, 1.4, 5], b.mat("#f0f0e0")));
  b.sign("ty-s", ["検査中", "入室しないでください"], [0.9, 0.45], [0, 2.3, 7.9], Math.PI, { bg: "#c04040", fg: "#ffffff" });
  b.lamp("ty", [0, 2.1999999999999997, 2.4], "#ffffff", 0.09, 6, true);
  b.lamp("ty", [0, 2.1999999999999997, 5.6], "#ffffff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kensashi", [0.8, 0, 6.8], { ...fig, cloth: "#e0e0e0", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kensashi2", [0, 0, 7.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
