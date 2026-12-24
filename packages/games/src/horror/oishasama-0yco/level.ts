import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 夜間飛行の機内（x=-2〜2, z=0〜14）。座席 seat, 機内図 zumen, カート cart, 非常口 hijouguchi, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a0a8b0");
  const wall = b.mat("#606870");
  const ceil = b.mat("#08090c");
  b.room("os", [0, 0, 7.0], 4, 14, 2.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010101"), { locked: true, interactive: false });
  b.register("seat", b.box("seat", [0.9, 0.9, 0.5], [-1.4, 0.45, 3.0], b.mat("#304060")));
  b.register("zumen", b.box("zumen", [0.6, 0.4, 0.05], [1.9, 1.6, 5.2], b.mat("#e0e0e0")));
  b.register("cart", b.box("cart", [0.5, 1.0, 0.8], [1.3, 0.5, 8.0], b.mat("#a0a0a8")));
  b.register("hijouguchi", b.box("hijouguchi", [0.1, 1.6, 0.8], [1.95, 0.8, 10.8], b.mat("#30a050")));
  b.sign("os-s", ["機内", "ただいま　医療従事者を　お探し"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#08090c", fg: "#c0d8ff" });
  b.lamp("os", [0, 2.1999999999999997, 4.2], "#c0d8ff", 0.09, 6, true);
  b.lamp("os", [0, 2.1999999999999997, 9.799999999999999], "#c0d8ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("os-hito", [0.0, 0, 12.0], { ...fig, cloth: "#030304", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("os-hito2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
