import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 川岸の鵜舟小屋と舟着き場（x=-3〜3, z=0〜12）。篝火 kagari, 鵜籠 ukago, 手縄 tenawa, 舟 ukaibune, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#2a3038");
  const wall = b.mat("#3a4450");
  const ceil = b.mat("#1a2028");
  b.room("uk", [0, 0, 6.0], 6, 12, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#04060a"), { locked: true, interactive: false });
  b.register("kagari", b.box("kagari", [0.5, 1.2, 0.5], [-2.2, 0.6, 4], b.mat("#4a3020")));
  b.register("ukago", b.box("ukago", [0.8, 0.7, 0.6], [2.3, 0.35, 4], b.mat("#8a6a40")));
  b.register("tenawa", b.box("tenawa", [0.3, 0.1, 0.3], [2.4, 0.9, 7.5], b.mat("#c0a070")));
  b.register("ukaibune", b.box("ukaibune", [1.0, 0.4, 2.4], [-2.0, 0.2, 8], b.mat("#6a5030")));
  b.sign("uk-s", ["鵜飼", "夜間の鵜飼　見学者は桟敷へ"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#8a4a20", fg: "#ffffff" });
  b.lamp("uk", [0, 3.1999999999999997, 3.5999999999999996], "#ff9040", 0.09, 6, true);
  b.lamp("uk", [0, 3.1999999999999997, 8.399999999999999], "#ff9040", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ushou", [1.6, 0, 9.8], { ...fig, cloth: "#2a2418", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ushou2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
