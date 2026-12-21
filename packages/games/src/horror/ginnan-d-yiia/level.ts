import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 銀杏並木の通りのバス停（x=-2.5〜2.5, z=0〜12）。バス停 basutei, ベンチ bench, 自販機 jihanki, 落ち葉山 ochiba, 横断歩道 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#706850");
  const wall = b.mat("#4a4430");
  const ceil = b.mat("#0a0a10");
  b.room("gb", [0, 0, 6.0], 5, 12, 4.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 4.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#000004"), { locked: true, interactive: false });
  b.register("basutei", b.box("basutei", [0.2, 2.4, 0.2], [-1.6, 1.2, 2.4], b.mat("#c8c8c8")));
  b.register("bench", b.box("bench", [1.6, 0.5, 0.5], [1.4, 0.25, 4.2], b.mat("#7a5a3a")));
  b.register("jihanki", b.box("jihanki", [0.9, 1.8, 0.7], [-2.1, 0.9, 6.4], b.mat("#a03030")));
  b.register("ochiba", b.box("ochiba", [1.4, 0.4, 1.4], [1.6, 0.2, 8.4], b.mat("#c0a030")));
  b.sign("gb-s", ["バス停", "最終　二十二時十二分　以後　運行なし"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#0a0a10", fg: "#ffe0a0" });
  b.lamp("gb", [0, 3.8, 3.5999999999999996], "#ffe0a0", 0.09, 6, true);
  b.lamp("gb", [0, 3.8, 8.399999999999999], "#ffe0a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("gb-hito", [0.0, 0, 10.4], { ...fig, cloth: "#020204", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("gb-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
