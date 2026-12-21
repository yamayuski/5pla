import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 走行中の長い車内（x=-1.5〜1.5, z=0〜14）。つり革 tsurikawa, 号車札 gosha, 路線図 rosen, 座席 zaseki, 連結扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#9a9a8a");
  const wall = b.mat("#6a6a5a");
  const ceil = b.mat("#101410");
  b.room("jr", [0, 0, 7.0], 3, 14, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 3, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010201"), { locked: true, interactive: false });
  b.register("tsurikawa", b.box("tsurikawa", [2.5, 0.1, 0.1], [0.0, 2.1, 5.0], b.mat("#c0c0c0")));
  b.register("gosha", b.box("gosha", [0.6, 0.3, 0.05], [0.0, 2.2, 13.8], b.mat("#e0e0e0")));
  b.register("rosen", b.box("rosen", [1.2, 0.6, 0.05], [1.45, 1.7, 8.0], b.mat("#d0d0a0")));
  b.register("zaseki", b.box("zaseki", [0.6, 0.5, 3.0], [-1.1, 0.3, 9.5], b.mat("#2a5a3a")));
  b.sign("jr-s", ["車内", "この電車は　十五両編成です"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#101410", fg: "#e0f0c0" });
  b.lamp("jr", [0, 2.4, 4.2], "#e0f0c0", 0.09, 6, true);
  b.lamp("jr", [0, 2.4, 9.799999999999999], "#e0f0c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("jr-hito", [0.0, 0, 12.6], { ...fig, cloth: "#040504", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("jr-hito2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
