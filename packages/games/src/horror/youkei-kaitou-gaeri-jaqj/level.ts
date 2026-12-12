import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 養鶏場の集荷場（x=-3〜3, z=0〜12）。卵トレー tamago, ケージ cage, 選卵機 sentaku, 温度計 ondo2, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#908868");
  const wall = b.mat("#b0a888");
  const ceil = b.mat("#484430");
  b.room("yg", [0, 0, 6.0], 6, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#14120a"), { locked: true, interactive: false });
  b.register("tamago", b.box("tamago", [1.0, 0.3, 0.8], [-2.3, 0.9, 3.5], b.mat("#e8dcc0")));
  b.register("cage", b.box("cage", [1.8, 1.0, 0.6], [2.0, 0.5, 5], b.mat("#808078")));
  b.register("sentaku", b.box("sentaku", [0.8, 1.0, 0.7], [-2.4, 0.5, 8], b.mat("#a0a098")));
  b.register("ondo2", b.box("ondo2", [0.3, 0.5, 0.1], [2.9, 1.5, 9], b.mat("#d0d0c0")));
  b.sign("yg-s", ["集荷場", "集荷　午前四時"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#a08850", fg: "#ffffff" });
  b.lamp("yg", [0, 2.8, 3.5999999999999996], "#fff4c0", 0.09, 6, true);
  b.lamp("yg", [0, 2.8, 8.399999999999999], "#fff4c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("niwatori-h", [1.6, 0, 9.8], { ...fig, cloth: "#785830", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("niwatori-h2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
