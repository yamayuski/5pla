import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 夜のバレエスタジオ（x=-4〜4, z=0〜14）。バー bar, 大鏡 kagami, ピアノ piano, トゥシューズ shoes, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#b09870");
  const wall = b.mat("#c8b890");
  const ceil = b.mat("#807058");
  b.room("bl", [0, 0, 7.0], 8, 14, 4.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 8, 4.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0a0806"), { locked: true, interactive: false });
  b.register("bar", b.box("bar", [6.0, 0.06, 0.06], [0, 1.0, 0.6], b.mat("#a07840")));
  b.register("kagami", b.box("kagami", [6.0, 2.2, 0.05], [0, 1.2, 0.2], b.mat("#c8d4d8")));
  b.register("piano", b.box("piano", [1.4, 1.2, 0.7], [-3.0, 0.6, 8], b.mat("#101010")));
  b.register("shoes", b.box("shoes", [0.3, 0.1, 0.2], [2.0, 0.05, 5], b.mat("#f0c8c8")));
  b.sign("bl-s", ["スタジオ", "レッスン　二十二時まで"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#807058", fg: "#fff0d0" });
  b.lamp("bl", [0, 3.8, 4.2], "#fff0d0", 0.09, 6, true);
  b.lamp("bl", [0, 3.8, 9.799999999999999], "#fff0d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("bl-hito", [0.0, 0, 11.5], { ...fig, cloth: "#100c0c", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("bl-hito2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
