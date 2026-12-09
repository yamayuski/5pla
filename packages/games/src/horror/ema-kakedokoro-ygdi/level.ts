import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 境内の絵馬掛け所（x=-5〜5, z=0〜14）。絵馬掛け rack-a / rack-b（register）、手水舎 temizu（register）、
 * 石灯籠 toro（register）、拝殿 haiden、出口 exit-door（鳥居代わりの扉）。人影 miko は拝殿の前、kitsune は掛け所の裏。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a6a60");
  const wall = b.mat("#1e2a1e");
  const ceil = b.mat("#04060a");
  b.room("keidai", [0, 0, 7.0], 10, 14, 5.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 10, 5.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#7a2a1a"), { locked: true, interactive: false });
  b.register("rack-a", b.box("rack-a", [2.4, 1.8, 0.2], [-2.5, 1.0, 6], b.mat("#6a4a2a")));
  b.register("rack-b", b.box("rack-b", [2.4, 1.8, 0.2], [2.5, 1.0, 9], b.mat("#6a4a2a")));
  b.register("temizu", b.box("temizu", [1.2, 0.8, 0.8], [-3.8, 0.4, 3], b.mat("#8a8a84")));
  b.register("toro", b.cylinder("toro", 0.3, 1.6, [3.8, 0.8, 3.5], b.mat("#9a9a94")));
  b.box("haiden", [6, 3, 1.5], [0, 1.5, 13.2], b.mat("#4a2a1a"));
  b.sign("ema-a", ["合格", "祈願"], [0.6, 0.45], [-2.5, 1.4, 5.88], Math.PI, { bg: "#d8b878", fg: "#222" });
  b.sign("ema-b", ["家内", "安全"], [0.6, 0.45], [2.5, 1.4, 8.88], Math.PI, { bg: "#d8b878", fg: "#222" });
  b.lamp("keidai", [-3.8, 2.4, 3], "#ffb060", 0.3, 7, true);
  b.lamp("keidai", [0, 2.8, 9], "#ff9050", 0.3, 9, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("miko", [0, 0, 12.2], { ...fig, cloth: "#d8d0c8", height: 0.95 }, false).rotation.y = Math.PI;
  b.figure("kitsune", [-2.5, 0, 7.2], { ...fig, cloth: "#c8c0b0", height: 0.8 }, false).rotation.y = Math.PI;
  return {};
};
