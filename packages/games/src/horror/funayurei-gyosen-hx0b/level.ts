import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 漁船の船室（x=-3〜3, z=0〜11）。柄杓 hishaku, 底抜け柄杓 sokonuke, 船窓 sokumado, 海図 kaizu, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#304858");
  const wall = b.mat("#486878");
  const ceil = b.mat("#18242c");
  b.room("fy", [0, 0, 5.5], 6, 11, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040a0e"), { locked: true, interactive: false });
  b.register("hishaku", b.box("hishaku", [0.2, 0.1, 0.6], [-2.5, 0.95, 3.5], b.mat("#a08050")));
  b.register("sokonuke", b.box("sokonuke", [0.2, 0.1, 0.6], [2.5, 0.95, 4.5], b.mat("#806038")));
  b.register("sokumado", b.box("sokumado", [1.0, 0.8, 0.1], [-2.9, 1.5, 8], b.mat("#203040")));
  b.register("kaizu", b.box("kaizu", [0.9, 0.7, 0.1], [2.9, 1.5, 9], b.mat("#d8d0b0")));
  b.sign("fy-s", ["船室", "夜釣り　出漁中"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#306080", fg: "#f0f8ff" });
  b.lamp("fy", [0, 2.4, 3.3], "#a8d0e0", 0.09, 6, true);
  b.lamp("fy", [0, 2.4, 7.699999999999999], "#a8d0e0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ama-h", [1.6, 0, 8.8], { ...fig, cloth: "#d0d8e0", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ama-h2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
