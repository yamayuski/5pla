import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 夜の畑の小屋（x=-3〜3, z=0〜13）。見張り小屋 koya2, 案山子台 kakashi, 農具 nogu, 井戸 ido, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#40382a");
  const wall = b.mat("#5a5038");
  const ceil = b.mat("#1c1810");
  b.room("kk", [0, 0, 6.5], 6, 13, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060504"), { locked: true, interactive: false });
  b.register("koya2", b.box("koya2", [1.0, 1.6, 1.0], [-2.4, 0.8, 3], b.mat("#584830")));
  b.register("kakashi", b.box("kakashi", [0.2, 1.6, 0.2], [2.4, 0.8, 5], b.mat("#706040")));
  b.register("nogu", b.box("nogu", [0.4, 1.4, 0.3], [-2.6, 0.7, 7], b.mat("#585040")));
  b.register("ido", b.box("ido", [0.9, 0.6, 0.9], [2.3, 0.3, 9], b.mat("#707068")));
  b.sign("kk-s", ["畑", "案山子　十体"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#605030", fg: "#f8f0d0" });
  b.lamp("kk", [0, 3.1999999999999997, 3.9], "#d8d0a0", 0.09, 6, true);
  b.lamp("kk", [0, 3.1999999999999997, 9.1], "#d8d0a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kakashi-t", [1.6, 0, 10.2], { ...fig, cloth: "#887048", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kakashi-t2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
