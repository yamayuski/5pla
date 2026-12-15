import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 築古アパートの空き部屋（x=-3〜3, z=0〜11）。押入れ oshiire, 窓 mado, 郵便受けの口 yubin, 流し台 nagashi, 玄関 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a7a60");
  const wall = b.mat("#9a8a70");
  const ceil = b.mat("#4a4030");
  b.room("na", [0, 0, 5.5], 6, 11, 2.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#050403"), { locked: true, interactive: false });
  b.register("oshiire", b.box("oshiire", [1.6, 2.0, 0.5], [-2.4, 1.0, 5], b.mat("#7a6a50")));
  b.register("mado", b.box("mado", [1.2, 1.2, 0.1], [0, 1.4, 10.6], b.mat("#404850")));
  b.register("yubin", b.box("yubin", [0.4, 0.1, 0.1], [2.8, 1.0, 1], b.mat("#808080")));
  b.register("nagashi", b.box("nagashi", [1.0, 0.9, 0.5], [2.5, 0.45, 8], b.mat("#a0a098")));
  b.sign("na-s", ["空き部屋", "内見の方は　押入れを　開けないでください"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#504838", fg: "#ffe8c8" });
  b.lamp("na", [0, 2.3, 3.3], "#ffe8c0", 0.09, 6, true);
  b.lamp("na", [0, 2.3, 7.699999999999999], "#ffe8c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("na-hito", [0.0, 0, 9.8], { ...fig, cloth: "#0a0806", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("na-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
