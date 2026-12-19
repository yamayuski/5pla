import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 酒蔵の麹室（x=-2〜2, z=0〜10）。麹の盛り台 koji, 温度計 ondo, 木の櫂 kai, 蒸し米の釜 kama, 蔵の戸 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#c8b890");
  const wall = b.mat("#a89870");
  const ceil = b.mat("#4a3e28");
  b.room("kj", [0, 0, 5.0], 4, 10, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030201"), { locked: true, interactive: false });
  b.register("koji", b.box("koji", [1.4, 0.6, 1.0], [-1.0, 0.3, 3.0], b.mat("#f0e8d0")));
  b.register("ondo", b.box("ondo", [0.2, 0.5, 0.1], [1.9, 1.4, 4.6], b.mat("#d0d0d0")));
  b.register("kai", b.box("kai", [0.2, 1.6, 0.2], [-1.8, 0.8, 6.4], b.mat("#8a6a40")));
  b.register("kama", b.box("kama", [1.2, 0.9, 1.2], [1.3, 0.45, 8.0], b.mat("#5a5048")));
  b.sign("kj-s", ["麹室", "入室は　杜氏の許可を　得ること"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#4a3e28", fg: "#fff0c0" });
  b.lamp("kj", [0, 2.5999999999999996, 3.0], "#fff0c0", 0.09, 6, true);
  b.lamp("kj", [0, 2.5999999999999996, 7.0], "#fff0c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kj-hito", [0.0, 0, 8.4], { ...fig, cloth: "#050402", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kj-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
