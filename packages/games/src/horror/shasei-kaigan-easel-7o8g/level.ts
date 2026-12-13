import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 海岸の岩場の、休憩小屋（x=-3〜3, z=0〜12）。イーゼル easel, スケッチブック sketch, 絵の具箱 enogu, 古い額縁 gakubuchi, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#3c4854");
  const wall = b.mat("#506070");
  const ceil = b.mat("#1c242c");
  b.room("ss", [0, 0, 6.0], 6, 12, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040810"), { locked: true, interactive: false });
  b.register("easel", b.box("easel", [0.1, 1.6, 0.6], [-2.0, 0.8, 3], b.mat("#806848")));
  b.register("sketch", b.box("sketch", [0.5, 0.05, 0.4], [2.5, 0.95, 5], b.mat("#f0f0e8")));
  b.register("enogu", b.box("enogu", [0.6, 0.2, 0.4], [-2.5, 0.95, 7.5], b.mat("#806040")));
  b.register("gakubuchi", b.box("gakubuchi", [0.8, 0.6, 0.05], [2.8, 1.5, 9.5], b.mat("#c0a040")));
  b.sign("ss-s", ["休憩小屋", "写生会　夜　海岸　三枚目"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#283844", fg: "#e0f0ff" });
  b.lamp("ss", [0, 2.4, 3.5999999999999996], "#a8d0f0", 0.09, 6, true);
  b.lamp("ss", [0, 2.4, 8.399999999999999], "#a8d0f0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("shasei-hito", [1.6, 0, 9.8], { ...fig, cloth: "#101820", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("shasei-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
