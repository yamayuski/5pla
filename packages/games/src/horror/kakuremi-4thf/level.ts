import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 古い民家の和室と廊下（x=-2〜2, z=0〜11）。押し入れ oshiire, ちゃぶ台 chabudai, 柱時計 tokei, 障子 shoji, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#b09070");
  const wall = b.mat("#4a3828");
  const ceil = b.mat("#0a0806");
  b.room("kk", [0, 0, 5.5], 4, 11, 2.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010101"), { locked: true, interactive: false });
  b.register("oshiire", b.box("oshiire", [1.2, 1.8, 0.6], [-1.4, 0.9, 2.0], b.mat("#6a5238")));
  b.register("chabudai", b.box("chabudai", [1.0, 0.4, 1.0], [0.5, 0.2, 5.0], b.mat("#5a3a20")));
  b.register("tokei", b.box("tokei", [0.4, 1.6, 0.3], [1.7, 0.8, 7.5], b.mat("#3a2410")));
  b.register("shoji", b.box("shoji", [1.2, 1.6, 0.05], [-1.9, 0.8, 9.5], b.mat("#e8e0c8")));
  b.sign("kk-s", ["和室", "もういいかい"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#0a0806", fg: "#ffe0b0" });
  b.lamp("kk", [0, 2.1999999999999997, 3.3], "#ffe0b0", 0.09, 6, true);
  b.lamp("kk", [0, 2.1999999999999997, 7.699999999999999], "#ffe0b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kk-hito", [0.0, 0, 8.5], { ...fig, cloth: "#050505", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kk-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
