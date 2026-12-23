import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 夜の百貨店の連絡通路（x=-3〜3, z=0〜13）。誘導灯 yudotou, マネキン mannequin, 防火扉 bouka, 案内板 annai, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#9a9a8a");
  const wall = b.mat("#6a6a5a");
  const ceil = b.mat("#0c0c0a");
  b.room("hj", [0, 0, 6.5], 6, 13, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010101"), { locked: true, interactive: false });
  b.register("yudotou", b.box("yudotou", [0.9, 0.3, 0.1], [-2.6, 2.6, 3.0], b.mat("#20a040")));
  b.register("mannequin", b.box("mannequin", [0.5, 1.7, 0.5], [2.3, 0.85, 5.2], b.mat("#d8d0c0")));
  b.register("bouka", b.box("bouka", [1.4, 2.0, 0.2], [-2.2, 1.0, 8.0], b.mat("#7a7a7a")));
  b.register("annai", b.box("annai", [1.2, 0.8, 0.1], [2.6, 1.6, 10.0], b.mat("#e0e0d0")));
  b.sign("hj-s", ["連絡通路", "非常口　←　→　どちらも　こちら"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#0c0c0a", fg: "#c8f0d0" });
  b.lamp("hj", [0, 3.0, 3.9], "#c8f0d0", 0.09, 6, true);
  b.lamp("hj", [0, 3.0, 9.1], "#c8f0d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hj-hito", [0.0, 0, 11.0], { ...fig, cloth: "#040403", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hj-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
