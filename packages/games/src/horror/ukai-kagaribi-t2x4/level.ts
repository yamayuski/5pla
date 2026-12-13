import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 川の鵜飼の舟（x=-3〜3, z=0〜12）。篝火 kagaribi, 鵜籠 ukago, 手綱 tazuna, 記録帳 kiroku3, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#3c3c44");
  const wall = b.mat("#505058");
  const ceil = b.mat("#1c1c20");
  b.room("uk", [0, 0, 6.0], 6, 12, 2.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040406"), { locked: true, interactive: false });
  b.register("kagaribi", b.box("kagaribi", [0.5, 0.9, 0.5], [-2.4, 1.2, 3], b.mat("#e06020")));
  b.register("ukago", b.box("ukago", [0.8, 0.6, 0.8], [2.4, 0.3, 5], b.mat("#a08850")));
  b.register("tazuna", b.box("tazuna", [1.8, 0.05, 0.05], [-1.0, 0.9, 7.5], b.mat("#806840")));
  b.register("kiroku3", b.box("kiroku3", [0.4, 0.05, 0.3], [2.5, 0.95, 9.5], b.mat("#d8d0b0")));
  b.sign("uk-s", ["舟", "鵜飼　鵜　十二羽"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#302830", fg: "#ffe0c0" });
  b.lamp("uk", [0, 2.3, 3.5999999999999996], "#ff9040", 0.09, 6, true);
  b.lamp("uk", [0, 2.3, 8.399999999999999], "#ff9040", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ukai-jin", [1.6, 0, 9.8], { ...fig, cloth: "#100c0c", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ukai-jin2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
