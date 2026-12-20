import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 廃業した製氷工場の冷凍庫と搬出口（x=-2.5〜2.5, z=0〜11）。氷柱 hyochu, 製氷槽 seihyo, 台車 daisha, 温度計 ondo, 搬出扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#90a0a8");
  const wall = b.mat("#708088");
  const ceil = b.mat("#080c10");
  b.room("sn", [0, 0, 5.5], 5, 11, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#000204"), { locked: true, interactive: false });
  b.register("hyochu", b.box("hyochu", [0.6, 2.4, 0.6], [-1.8, 1.2, 2.4], b.mat("#c8e8f8")));
  b.register("seihyo", b.box("seihyo", [1.8, 0.8, 1.2], [1.4, 0.4, 4.6], b.mat("#608090")));
  b.register("daisha", b.box("daisha", [0.8, 0.9, 1.2], [-1.6, 0.45, 6.6], b.mat("#707070")));
  b.register("ondo", b.box("ondo", [0.4, 0.5, 0.1], [2.2, 1.6, 8.6], b.mat("#e0e0e0")));
  b.sign("sn-s", ["冷凍庫", "氷　出荷　午前　五時"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#080c10", fg: "#c8e8ff" });
  b.lamp("sn", [0, 3.1999999999999997, 3.3], "#c8e8ff", 0.09, 6, true);
  b.lamp("sn", [0, 3.1999999999999997, 7.699999999999999], "#c8e8ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sn-hito", [0.0, 0, 9.4], { ...fig, cloth: "#01030a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sn-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
