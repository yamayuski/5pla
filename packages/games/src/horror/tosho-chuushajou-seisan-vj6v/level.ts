import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 立体駐車場の一階精算所（x=-3〜3, z=0〜12）。精算機 seisan, 料金表示 ryokin, 車止め kuruma, 非常電話 hijou, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a6a68");
  const wall = b.mat("#4a4a48");
  const ceil = b.mat("#3a3a38");
  b.room("ch", [0, 0, 6.0], 6, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#050505"), { locked: true, interactive: false });
  b.register("seisan", b.box("seisan", [0.6, 1.4, 0.5], [-2.2, 0.7, 3.5], b.mat("#4a5a6a")));
  b.register("ryokin", b.box("ryokin", [1.2, 0.5, 0.1], [2.8, 2.0, 5], b.mat("#202020")));
  b.register("kuruma", b.box("kuruma", [1.8, 0.15, 0.2], [0.0, 0.07, 7], b.mat("#e0c020")));
  b.register("hijou", b.box("hijou", [0.3, 0.5, 0.2], [-2.8, 1.3, 8.5], b.mat("#c02020")));
  b.sign("ch-s", ["駐車場", "精算は　出庫前に"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#3a5a8a", fg: "#ffffff" });
  b.lamp("ch", [0, 2.8, 3.5999999999999996], "#d0e0d0", 0.09, 6, true);
  b.lamp("ch", [0, 2.8, 8.399999999999999], "#d0e0d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("yado2", [1.6, 0, 9.8], { ...fig, cloth: "#2a2a2a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("yado3", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
