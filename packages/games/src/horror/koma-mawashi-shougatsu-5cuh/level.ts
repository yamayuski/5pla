import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 正月の古い家の土間（x=-3〜3, z=0〜11）。独楽 koma2, 紐 himo, 福引の箱 fukubiki, 注連飾り shimenawa, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a5848");
  const wall = b.mat("#806a58");
  const ceil = b.mat("#2c2018");
  b.room("km2", [0, 0, 5.5], 6, 11, 2.7, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.7, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080604"), { locked: true, interactive: false });
  b.register("koma2", b.box("koma2", [0.3, 0.3, 0.3], [-1.2, 0.2, 3.5], b.mat("#c03030")));
  b.register("himo", b.box("himo", [0.5, 0.02, 0.05], [2.5, 0.95, 5], b.mat("#d8c090")));
  b.register("fukubiki", b.box("fukubiki", [0.5, 0.5, 0.4], [-2.5, 0.25, 7.5], b.mat("#a04040")));
  b.register("shimenawa", b.box("shimenawa", [1.2, 0.3, 0.1], [2.7, 2.2, 9], b.mat("#d8d0a0")));
  b.sign("km2-s", ["土間", "正月　独楽　一人遊び"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#503820", fg: "#ffe8c8" });
  b.lamp("km2", [0, 2.5, 3.3], "#ffd098", 0.09, 6, true);
  b.lamp("km2", [0, 2.5, 7.699999999999999], "#ffd098", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("koma-kodomo", [1.6, 0, 8.8], { ...fig, cloth: "#d0c0b0", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("koma-kodomo2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
