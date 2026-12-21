import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 公園の公衆トイレ（x=-3〜3, z=0〜11）。洗面台 senmen, 個室ドア kosshitsu, 蛍光灯 keikou, ブラシ brush, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a8b0a0");
  const wall = b.mat("#c8d0c0");
  const ceil = b.mat("#788070");
  b.room("gg", [0, 0, 5.5], 6, 11, 2.7, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.7, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#1c2018"), { locked: true, interactive: false });
  b.register("senmen", b.box("senmen", [1.2, 0.9, 0.5], [-2.3, 0.45, 3.5], b.mat("#d0d8d0")));
  b.register("kosshitsu", b.box("kosshitsu", [1.0, 1.9, 0.1], [2.2, 0.95, 5], b.mat("#708878")));
  b.register("keikou", b.box("keikou", [1.4, 0.1, 0.2], [0, 2.6, 5.5], b.mat("#f0f8d8")));
  b.register("brush", b.box("brush", [0.1, 0.6, 0.1], [-2.7, 0.3, 8.5], b.mat("#506058")));
  b.sign("gg-s", ["トイレ", "清掃中　午後十一時"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#408858", fg: "#ffffff" });
  b.lamp("gg", [0, 2.5, 3.3], "#f0ffe0", 0.09, 6, true);
  b.lamp("gg", [0, 2.5, 7.699999999999999], "#f0ffe0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ga-h", [1.6, 0, 8.8], { ...fig, cloth: "#d8d0c0", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ga-h2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
