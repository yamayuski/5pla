import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 取水堰の小屋（x=-3〜3, z=0〜11）。堰ハンドル seki, 水位標 hyou2, ゴミ除け網 gomi, 点検簿 tenken4, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a5448");
  const wall = b.mat("#6a7468");
  const ceil = b.mat("#262c24");
  b.room("ys", [0, 0, 5.5], 6, 11, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080a08"), { locked: true, interactive: false });
  b.register("seki", b.box("seki", [0.6, 0.8, 0.5], [-2.5, 0.4, 3.5], b.mat("#606058")));
  b.register("hyou2", b.box("hyou2", [0.2, 1.6, 0.1], [2.8, 0.8, 4.5], b.mat("#d0c8a0")));
  b.register("gomi", b.box("gomi", [1.2, 1.2, 0.1], [-2.9, 1.3, 8], b.mat("#808878")));
  b.register("tenken4", b.box("tenken4", [0.4, 0.05, 0.3], [2.5, 0.95, 9], b.mat("#e0d8c0")));
  b.sign("ys-s", ["取水堰", "夜間水利　点検中"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#507050", fg: "#f0fff0" });
  b.lamp("ys", [0, 2.4, 3.3], "#b8e0c0", 0.09, 6, true);
  b.lamp("ys", [0, 2.4, 7.699999999999999], "#b8e0c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("mizuban", [1.6, 0, 8.8], { ...fig, cloth: "#283028", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("mizuban2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
