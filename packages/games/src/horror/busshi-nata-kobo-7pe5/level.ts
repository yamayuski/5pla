import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 仏師の工房（x=-3〜3, z=0〜12）。彫りかけの仏像 butsuzo, 鑿の箱 nomi, 木屑の山 kikuzu, 注文書 chuumon2, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a5a40");
  const wall = b.mat("#807050");
  const ceil = b.mat("#2c2418");
  b.room("bs", [0, 0, 6.0], 6, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080604"), { locked: true, interactive: false });
  b.register("butsuzo", b.box("butsuzo", [0.8, 1.8, 0.6], [-1.6, 0.9, 3.5], b.mat("#a08050")));
  b.register("nomi", b.box("nomi", [0.5, 0.1, 0.3], [2.5, 0.95, 5], b.mat("#808080")));
  b.register("kikuzu", b.box("kikuzu", [1.0, 0.4, 1.0], [-2.4, 0.2, 8], b.mat("#d0b080")));
  b.register("chuumon2", b.box("chuumon2", [0.4, 0.05, 0.3], [2.5, 0.95, 9.5], b.mat("#d8d0b0")));
  b.sign("bs-s", ["工房", "仏像　開眼　明朝"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#483820", fg: "#fff0cc" });
  b.lamp("bs", [0, 2.8, 3.5999999999999996], "#ffd890", 0.09, 6, true);
  b.lamp("bs", [0, 2.8, 8.399999999999999], "#ffd890", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("busshi-hito", [1.6, 0, 9.8], { ...fig, cloth: "#201810", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("busshi-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
