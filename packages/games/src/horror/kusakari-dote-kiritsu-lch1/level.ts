import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 川土手の草刈り道具小屋（x=-3〜3, z=0〜11）。草刈り機 kariki, 燃料缶 nenryou, 軍手 gunte, 当番表 touban, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a6a48");
  const wall = b.mat("#6a7a54");
  const ceil = b.mat("#222a18");
  b.room("kr", [0, 0, 5.5], 6, 11, 2.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060804"), { locked: true, interactive: false });
  b.register("kariki", b.box("kariki", [0.2, 1.4, 0.5], [-2.4, 0.7, 3], b.mat("#c05020")));
  b.register("nenryou", b.box("nenryou", [0.3, 0.4, 0.2], [2.4, 0.2, 5], b.mat("#c03030")));
  b.register("gunte", b.box("gunte", [0.3, 0.05, 0.2], [-2.4, 0.9, 7.5], b.mat("#d0b070")));
  b.register("touban", b.box("touban", [0.6, 0.4, 0.05], [2.9, 1.6, 9.2], b.mat("#e8e0c0")));
  b.sign("kr-s", ["道具小屋", "草刈り当番　本日　全区画"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#2c3820", fg: "#f0ffd0" });
  b.lamp("kr", [0, 2.3, 3.3], "#e0f0b0", 0.09, 6, true);
  b.lamp("kr", [0, 2.3, 7.699999999999999], "#e0f0b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kusa-hito", [-1.8, 0, 9], { ...fig, cloth: "#10180c", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kusa-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
