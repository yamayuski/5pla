import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 古い二階建ての子供部屋と廊下（x=-2〜2, z=0〜11）。糸電話 ito, 勉強机 tsukue, 押し入れ oshiire, 本棚 hondana, 玄関への階段 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#9a8a70");
  const wall = b.mat("#aa9a80");
  const ceil = b.mat("#4a3a28");
  b.room("it", [0, 0, 5.5], 4, 11, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030302"), { locked: true, interactive: false });
  b.register("ito", b.box("ito", [0.1, 0.1, 4.0], [0.5, 1.4, 3], b.mat("#e0e0d0")));
  b.register("tsukue", b.box("tsukue", [1.0, 0.7, 0.6], [-1.5, 0.35, 2], b.mat("#a08050")));
  b.register("oshiire", b.box("oshiire", [1.2, 1.8, 0.6], [1.4, 0.9, 6.5], b.mat("#9a8860")));
  b.register("hondana", b.box("hondana", [0.4, 1.6, 1.0], [-1.8, 0.8, 8.5], b.mat("#6a4a28")));
  b.sign("it-s", ["子供部屋", "いつか　また　あそぼうね　（ひみつの電話）"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#c06030", fg: "#fff0d8" });
  b.lamp("it", [0, 2.4, 3.3], "#ffe0a8", 0.09, 6, true);
  b.lamp("it", [0, 2.4, 7.699999999999999], "#ffe0a8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("it-hito", [0.0, 0, 9.4], { ...fig, cloth: "#0a0806", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("it-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
