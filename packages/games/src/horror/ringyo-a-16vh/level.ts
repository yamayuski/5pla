import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 林業の休憩小屋と伐採跡（x=-3〜3, z=0〜12）。チェーンソー chainsaw, 切り株 kirikabu, 無線 musen, 弁当箱 bento, 林道への出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a5240");
  const wall = b.mat("#343c2e");
  const ceil = b.mat("#0a0e08");
  b.room("rg", [0, 0, 6.0], 6, 12, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#000200"), { locked: true, interactive: false });
  b.register("chainsaw", b.box("chainsaw", [0.8, 0.3, 0.3], [-2.0, 0.15, 3.0], b.mat("#d08020")));
  b.register("kirikabu", b.box("kirikabu", [1.0, 0.5, 1.0], [2.0, 0.25, 5.0], b.mat("#8a6a40")));
  b.register("musen", b.box("musen", [0.4, 0.3, 0.2], [-2.2, 1.0, 8.0], b.mat("#303030")));
  b.register("bento", b.box("bento", [0.4, 0.2, 0.3], [2.2, 0.7, 10.0], b.mat("#c0c0b0")));
  b.sign("rg-s", ["伐採現場", "伐倒中　立入禁止　倒木注意"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#0a0e08", fg: "#d8e8b0" });
  b.lamp("rg", [0, 3.1999999999999997, 3.5999999999999996], "#d8e8b0", 0.09, 6, true);
  b.lamp("rg", [0, 3.1999999999999997, 8.399999999999999], "#d8e8b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("rg-hito", [0.0, 0, 10.8], { ...fig, cloth: "#020402", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("rg-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
