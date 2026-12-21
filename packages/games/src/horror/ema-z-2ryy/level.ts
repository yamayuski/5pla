import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 神社の絵馬掛け所と社務所（x=-3〜3, z=0〜12）。絵馬掛け ema, 手水舎 chozu, おみくじ掛け omikuji, 社務所の窓 mado, 参道への出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a5a48");
  const wall = b.mat("#52443a");
  const ceil = b.mat("#221a14");
  b.room("em", [0, 0, 6.0], 6, 12, 3, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010100"), { locked: true, interactive: false });
  b.register("ema", b.box("ema", [2.4, 1.8, 0.2], [-1.8, 0.9, 3], b.mat("#7a5a38")));
  b.register("chozu", b.box("chozu", [1.0, 0.8, 0.8], [2.2, 0.4, 5.5], b.mat("#808880")));
  b.register("omikuji", b.box("omikuji", [1.6, 0.2, 0.1], [-1.8, 1.6, 8], b.mat("#d0c8a8")));
  b.register("mado", b.box("mado", [1.0, 0.8, 0.1], [1.4, 1.4, 11.8], b.mat("#100c0c")));
  b.sign("em-s", ["絵馬掛け所", "願いは　口にするな　叶えられる"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#221a14", fg: "#f0c8a0" });
  b.lamp("em", [0, 2.8, 3.5999999999999996], "#f0c8a0", 0.09, 6, true);
  b.lamp("em", [0, 2.8, 8.399999999999999], "#f0c8a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("em-hito", [0.0, 0, 10.4], { ...fig, cloth: "#060404", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("em-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
