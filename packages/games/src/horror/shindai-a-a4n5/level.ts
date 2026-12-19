import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 夜行寝台列車の通路と寝台（x=-1.5〜1.5, z=0〜12）。寝台カーテン curtain, 時刻表 jikoku, 洗面台 senmen, 非常ブレーキ hijo, 連結部の扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a7a64");
  const wall = b.mat("#6a5a46");
  const ceil = b.mat("#1e1810");
  b.room("sd", [0, 0, 6.0], 3, 12, 2.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 3, 2.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010101"), { locked: true, interactive: false });
  b.register("curtain", b.box("curtain", [0.1, 1.8, 1.4], [-1.3, 1.0, 2.8], b.mat("#2a3a5a")));
  b.register("jikoku", b.box("jikoku", [0.1, 0.8, 0.7], [1.4, 1.5, 4.6], b.mat("#e8e4d0")));
  b.register("senmen", b.box("senmen", [0.5, 0.9, 0.5], [-1.2, 0.45, 6.8], b.mat("#c0c8c8")));
  b.register("hijo", b.box("hijo", [0.2, 0.3, 0.2], [1.4, 1.4, 8.6], b.mat("#c02020")));
  b.sign("sd-s", ["寝台車", "検札です　切符を　ご用意ください"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#1e1810", fg: "#ffe0a0" });
  b.lamp("sd", [0, 2.1999999999999997, 3.5999999999999996], "#ffe0a0", 0.09, 6, true);
  b.lamp("sd", [0, 2.1999999999999997, 8.399999999999999], "#ffe0a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sd-hito", [0.0, 0, 10.2], { ...fig, cloth: "#050403", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sd-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
