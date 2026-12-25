import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 夜の美術館（x=-4〜4, z=0〜13）。肖像画 shozo, 台座 dai, ベンチ bench, 非常灯 hijo, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a09080");
  const wall = b.mat("#504038");
  const ceil = b.mat("#0a0806");
  b.room("gb", [0, 0, 6.5], 8, 13, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 8, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010101"), { locked: true, interactive: false });
  b.register("shozo", b.box("shozo", [1.0, 1.4, 0.1], [-3.9, 1.7, 4.0], b.mat("#503020")));
  b.register("dai", b.box("dai", [0.8, 1.0, 0.8], [2.4, 0.5, 5.5], b.mat("#c8c0b0")));
  b.register("bench", b.box("bench", [1.6, 0.45, 0.5], [0.0, 0.22, 8.0], b.mat("#402820")));
  b.register("hijo", b.box("hijo", [0.4, 0.2, 0.1], [3.9, 2.6, 10.0], b.mat("#20c040")));
  b.sign("gb-s", ["第三展示室", "立ち止まって　じっくりと　ご鑑賞ください"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#0a0806", fg: "#ffe0b0" });
  b.lamp("gb", [0, 3.1999999999999997, 3.9], "#ffe0b0", 0.09, 6, true);
  b.lamp("gb", [0, 3.1999999999999997, 9.1], "#ffe0b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("gb-hito", [0.0, 0, 11.0], { ...fig, cloth: "#040302", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("gb-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
