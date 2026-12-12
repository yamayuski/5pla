import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 無人クリーニング店（x=-3〜3, z=0〜11）。ハンガーラック rack, 受取機 uketori, 乾燥機 kanso, 札入れ fuda, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#c0c8c8");
  const wall = b.mat("#e0e8e8");
  const ceil = b.mat("#a0a8a8");
  b.room("cl", [0, 0, 5.5], 6, 11, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#202828"), { locked: true, interactive: false });
  b.register("rack", b.box("rack", [1.6, 1.8, 0.4], [-2.0, 0.9, 3.5], b.mat("#b0b0b0")));
  b.register("uketori", b.box("uketori", [0.8, 1.6, 0.5], [2.5, 0.8, 4.5], b.mat("#6080a0")));
  b.register("kanso", b.box("kanso", [1.0, 1.0, 0.8], [-2.4, 0.5, 7.5], b.mat("#d0d0d0")));
  b.register("fuda", b.box("fuda", [0.4, 0.3, 0.2], [2.5, 1.1, 9], b.mat("#d8c890")));
  b.sign("cl-s", ["クリーニング", "二十四時間　無人受付"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#2080a0", fg: "#ffffff" });
  b.lamp("cl", [0, 2.5999999999999996, 3.3], "#f0ffff", 0.09, 6, true);
  b.lamp("cl", [0, 2.5999999999999996, 7.699999999999999], "#f0ffff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("fuku-hito", [1.4, 0, 8.6], { ...fig, cloth: "#c0b0a0", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("fuku-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
