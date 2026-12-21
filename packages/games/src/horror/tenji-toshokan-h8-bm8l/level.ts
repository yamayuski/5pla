import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 点字図書館の朗読室（x=-2.5〜2.5, z=0〜11）。点字書棚 tenji, 録音機 rokuon, 朗読ブース door-b, 点字プリンター printer, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#908878");
  const wall = b.mat("#a09888");
  const ceil = b.mat("#403830");
  b.room("tt", [0, 0, 5.5], 5, 11, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020201"), { locked: true, interactive: false });
  b.register("tenji", b.box("tenji", [0.5, 1.8, 2.2], [-2.2, 0.9, 3], b.mat("#705840")));
  b.register("rokuon", b.box("rokuon", [0.8, 0.4, 0.5], [1.9, 0.9, 5], b.mat("#303030")));
  b.register("doorb", b.box("doorb", [0.2, 2.0, 1.0], [-2.4, 1.0, 7.5], b.mat("#585048")));
  b.register("printer", b.box("printer", [0.9, 0.8, 0.7], [2.0, 0.4, 9.5], b.mat("#808890")));
  b.sign("tt-s", ["朗読室", "音を　立てずに　指で　読む"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#483c30", fg: "#f8ecd0" });
  b.lamp("tt", [0, 2.5999999999999996, 3.3], "#f8f0d0", 0.09, 6, true);
  b.lamp("tt", [0, 2.5999999999999996, 7.699999999999999], "#f8f0d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("tt-hito", [0.0, 0, 9.6], { ...fig, cloth: "#080808", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("tt-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
