import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 国際空港の手荷物受取所（x=-3〜3, z=0〜12）。ターンテーブル turn, 荷物 suitcase, 到着案内 chaku, カート置き場 cart, 税関 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#9a9a9a");
  const wall = b.mat("#707070");
  const ceil = b.mat("#1a1a1e");
  b.room("ts", [0, 0, 6.0], 6, 12, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010104"), { locked: true, interactive: false });
  b.register("turn", b.box("turn", [1.4, 0.3, 3.0], [-1.6, 0.15, 3.0], b.mat("#2a2a2e")));
  b.register("suitcase", b.box("suitcase", [0.6, 0.5, 0.3], [-1.6, 0.55, 3.0], b.mat("#a02020")));
  b.register("chaku", b.box("chaku", [1.4, 0.6, 0.1], [2.8, 2.0, 6.0], b.mat("#101830")));
  b.register("cart", b.box("cart", [1.0, 1.0, 0.7], [2.2, 0.5, 8.6], b.mat("#808890")));
  b.sign("ts-s", ["受取所", "お荷物は　お取りになり　お早く　税関へ"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#1a1a1e", fg: "#f4f8ff" });
  b.lamp("ts", [0, 3.0, 3.5999999999999996], "#f4f8ff", 0.09, 6, true);
  b.lamp("ts", [0, 3.0, 8.399999999999999], "#f4f8ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ts-hito", [0.0, 0, 10.2], { ...fig, cloth: "#030306", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ts-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
