import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** ひとり暮らしのワンルーム（x=-3〜3, z=0〜12）。机のスマホ sumaho, クローゼット closet2, ベッド bed2, 洗面所の戸 senmen, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#b8b0a8");
  const wall = b.mat("#8a7a68");
  const ceil = b.mat("#a89888");
  b.room("su", [0, 0, 6.0], 5, 12, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0a0808"), { locked: true, interactive: false });
  b.register("sumaho", b.box("sumaho", [0.2, 0.02, 0.1], [2.0, 0.85, 3.5], b.mat("#202020")));
  b.register("closet2", b.box("closet2", [1.6, 2.2, 0.6], [-1.8, 1.1, 5.5], b.mat("#9a8a78")));
  b.register("bed2", b.box("bed2", [1.0, 0.5, 2.0], [1.8, 0.25, 7.5], b.mat("#7a8aa0")));
  b.register("senmen", b.box("senmen", [0.9, 2.0, 0.1], [-1.5, 1.0, 9.5], b.mat("#c8c0b0")));
  b.sign("su-s", ["ワンルーム", "ゴミ出し　月・木"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#8a8a7a", fg: "#202020" });
  b.lamp("su", [0, 2.5999999999999996, 3.5999999999999996], "#e0d8c0", 0.09, 6, true);
  b.lamp("su", [0, 2.5999999999999996, 8.399999999999999], "#e0d8c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("anata", [0, 0, 9.4], { ...fig, cloth: "#2a2a2a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("anata2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
