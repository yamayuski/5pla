import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 石切場の待避所（x=-3〜3, z=0〜12）。導火線 doukasen, 点呼板 tenko2, ヘルメット棚 helmet, 警報器 keihou, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#707068");
  const wall = b.mat("#908e84");
  const ceil = b.mat("#383832");
  b.room("is", [0, 0, 6.0], 6, 12, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0c0c0a"), { locked: true, interactive: false });
  b.register("doukasen", b.box("doukasen", [0.2, 0.1, 2.0], [-2.4, 0.05, 3.5], b.mat("#c0a040")));
  b.register("tenko2", b.box("tenko2", [1.0, 0.8, 0.1], [2.9, 1.6, 5], b.mat("#e0d8c0")));
  b.register("helmet", b.box("helmet", [1.2, 0.9, 0.3], [-2.5, 1.4, 8], b.mat("#d0a020")));
  b.register("keihou", b.box("keihou", [0.4, 0.4, 0.3], [2.6, 1.8, 9], b.mat("#c02020")));
  b.sign("is-s", ["待避所", "発破三分前"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#c0a020", fg: "#202020" });
  b.lamp("is", [0, 2.5999999999999996, 3.5999999999999996], "#ffe8b0", 0.09, 6, true);
  b.lamp("is", [0, 2.5999999999999996, 8.399999999999999], "#ffe8b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ichi-ninme", [-1.6, 0, 9.8], { ...fig, cloth: "#504838", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ichi-ninme2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
