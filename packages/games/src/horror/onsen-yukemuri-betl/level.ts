import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 温泉の露天風呂と源泉小屋（x=-3〜3, z=0〜12）。湯舟 yubune, 温度計 ondo, 桶の山 oke, 脱衣籠 kago, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a5a50");
  const wall = b.mat("#6a7a6a");
  const ceil = b.mat("#2a342a");
  b.room("on", [0, 0, 6.0], 6, 12, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060a08"), { locked: true, interactive: false });
  b.register("yubune", b.box("yubune", [2.0, 0.4, 2.4], [-1.2, 0.2, 5], b.mat("#5a8a8a")));
  b.register("ondo", b.box("ondo", [0.2, 0.6, 0.1], [2.5, 1.0, 3.5], b.mat("#d0c070")));
  b.register("oke", b.box("oke", [0.5, 0.5, 0.5], [2.4, 0.25, 7.5], b.mat("#c8a870")));
  b.register("kago", b.box("kago", [0.6, 0.3, 0.5], [-2.5, 0.15, 9], b.mat("#9a7a50")));
  b.sign("on-s", ["源泉小屋", "湯守　夜間巡回"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#4a7a5a", fg: "#ffffff" });
  b.lamp("on", [0, 3.1999999999999997, 3.5999999999999996], "#d8ffe8", 0.09, 6, true);
  b.lamp("on", [0, 3.1999999999999997, 8.399999999999999], "#d8ffe8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("yuuko", [1.6, 0, 9.8], { ...fig, cloth: "#d8d8d8", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("yuuko2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
