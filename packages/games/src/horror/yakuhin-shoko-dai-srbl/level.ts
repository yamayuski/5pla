import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 薬局の調剤室（x=-3〜3, z=0〜11）。処方箋 shohou, 薬棚 kusuri, 分包機 bunpou, 呼出機 yobidashi, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#d8e0d8");
  const wall = b.mat("#eef2ee");
  const ceil = b.mat("#889088");
  b.room("yk", [0, 0, 5.5], 6, 11, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#10140f"), { locked: true, interactive: false });
  b.register("shohou", b.box("shohou", [0.4, 0.05, 0.3], [-2.5, 0.95, 3], b.mat("#f0f0f0")));
  b.register("kusuri", b.box("kusuri", [0.5, 2.0, 1.4], [-2.7, 1.0, 6], b.mat("#c0c8c0")));
  b.register("bunpou", b.box("bunpou", [0.9, 0.8, 0.6], [2.3, 0.4, 5], b.mat("#a0a8a0")));
  b.register("yobidashi", b.box("yobidashi", [0.4, 0.3, 0.2], [2.6, 1.1, 8.5], b.mat("#404848")));
  b.sign("yk-s", ["調剤室", "お待ちの方　一名"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#408060", fg: "#f0fff8" });
  b.lamp("yk", [0, 2.5999999999999996, 3.3], "#f0fff0", 0.09, 6, true);
  b.lamp("yk", [0, 2.5999999999999996, 7.699999999999999], "#f0fff0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kanja-kage", [1.7, 0, 9], { ...fig, cloth: "#c8c8c0", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kanja-kage2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
