import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 救急車の車庫（x=-3〜3, z=0〜12）。救急車 kyuukyuu, 心電図 shinden, 酸素ボンベ sanso, 出動表 shutsudou, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5c6068");
  const wall = b.mat("#7c828c");
  const ceil = b.mat("#2c2e34");
  b.room("kq", [0, 0, 6.0], 6, 12, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0a0a0c"), { locked: true, interactive: false });
  b.register("kyuukyuu", b.box("kyuukyuu", [1.8, 1.8, 5.0], [-1.9, 0.9, 5], b.mat("#f0f0f0")));
  b.register("shinden", b.box("shinden", [0.5, 0.4, 0.2], [2.6, 1.2, 3.5], b.mat("#101820")));
  b.register("sanso", b.box("sanso", [0.3, 1.2, 0.3], [2.5, 0.6, 7], b.mat("#4080a0")));
  b.register("shutsudou", b.box("shutsudou", [0.8, 0.7, 0.1], [2.9, 1.5, 9.5], b.mat("#e8e0c8")));
  b.sign("kq-s", ["救急", "待機中　出動可"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#c02020", fg: "#ffffff" });
  b.lamp("kq", [0, 3.1999999999999997, 3.5999999999999996], "#f0f0ff", 0.09, 6, true);
  b.lamp("kq", [0, 3.1999999999999997, 8.399999999999999], "#f0f0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kyuukyuu-h", [1.6, 0, 9.6], { ...fig, cloth: "#d0d0d8", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kyuukyuu-h2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
