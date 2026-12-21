import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** テレビ局の副調整室（x=-3〜3, z=0〜11）。モニター壁 monitor, スイッチャー switcher, 時計 clock5, 台本 daihon, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#38404a");
  const wall = b.mat("#586068");
  const ceil = b.mat("#20262c");
  b.room("fc", [0, 0, 5.5], 6, 11, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080a0e"), { locked: true, interactive: false });
  b.register("monitor", b.box("monitor", [2.8, 1.2, 0.2], [0, 1.6, 0.4], b.mat("#202830")));
  b.register("switcher", b.box("switcher", [1.4, 0.3, 0.6], [0, 0.9, 2.2], b.mat("#383c44")));
  b.register("clock5", b.box("clock5", [0.4, 0.4, 0.05], [2.8, 2.2, 5], b.mat("#e0e0d0")));
  b.register("daihon", b.box("daihon", [0.4, 0.05, 0.3], [-2.4, 0.95, 6.5], b.mat("#f0f0e0")));
  b.sign("fc-s", ["副調", "ON AIR　深夜枠"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#c02020", fg: "#ffffff" });
  b.lamp("fc", [0, 2.5999999999999996, 3.3], "#a8c8ff", 0.09, 6, true);
  b.lamp("fc", [0, 2.5999999999999996, 7.699999999999999], "#a8c8ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kuroko", [-1.6, 0, 8.6], { ...fig, cloth: "#1c1c20", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kuroko2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
