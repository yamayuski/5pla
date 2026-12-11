import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** パーキングエリアのトイレ（x=-3〜3, z=0〜11）。個室 koshitsu, 洗面台 senmen, 手洗い鏡 kagami5, 清掃用具 seiso, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a8b0a8");
  const wall = b.mat("#c8d0c8");
  const ceil = b.mat("#808880");
  b.room("pa", [0, 0, 5.5], 6, 11, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#181c18"), { locked: true, interactive: false });
  b.register("koshitsu", b.box("koshitsu", [1.2, 2.0, 0.1], [-2.4, 1.0, 7], b.mat("#b0b8b0")));
  b.register("senmen", b.box("senmen", [1.6, 0.9, 0.6], [2.2, 0.45, 3.5], b.mat("#d8e0e0")));
  b.register("kagami5", b.box("kagami5", [1.4, 1.0, 0.05], [2.2, 1.6, 3.0], b.mat("#a0c0d0")));
  b.register("seiso", b.box("seiso", [0.6, 1.0, 0.5], [-2.5, 0.5, 3.5], b.mat("#4a70a0")));
  b.sign("pa-s", ["PAトイレ", "清掃中　ご利用になれます"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#2a7a5a", fg: "#ffffff" });
  b.lamp("pa", [0, 2.5999999999999996, 3.3], "#e0fff0", 0.09, 6, true);
  b.lamp("pa", [0, 2.5999999999999996, 7.699999999999999], "#e0fff0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ikyaku", [-1.8, 0, 9.0], { ...fig, cloth: "#484c48", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ikyaku2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
