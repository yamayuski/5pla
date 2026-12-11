import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 団地の集会所（x=-3〜3, z=0〜11）。議事録 gijiroku、座布団の列 zabuton、湯沸かし器 yuwakashi、掲示板 keijiban、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#706858");
  const wall = b.mat("#8c8470");
  const ceil = b.mat("#585040");
  b.room("ds", [0, 0, 5.5], 6, 11, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#242018"), { locked: true, interactive: false });
  b.register("gijiroku", b.box("gijiroku", [0.5, 0.05, 0.4], [0.5, 0.75, 3.5], b.mat("#e8e0c8")));
  b.register("zabuton", b.box("zabuton", [4.0, 0.1, 0.5], [0, 0.05, 6], b.mat("#803030")));
  b.register("yuwakashi", b.cylinder("yuwakashi", 0.2, 0.5, [-2.6, 0.9, 9], b.mat("#b0b0b0")));
  b.register("keijiban", b.box("keijiban", [1.4, 0.9, 0.05], [2.9, 1.5, 7], b.mat("#785830")));
  b.sign("ds-s", ["自治会　定例会", "出席者　12名"], [0.9, 0.5], [0, 2.1, 10.9], Math.PI, { bg: "#e0d8c0", fg: "#403020" });
  b.lamp("ds", [0, 2.4, 4], "#e0d0a8", 0.1, 6, true);
  b.lamp("ds", [0, 2.4, 8], "#d8c8a0", 0.08, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kaichou", [-2.4, 0, 8.6], { ...fig, cloth: "#383028", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("shusseki", [0, 0, 10.0], { ...fig, cloth: "#100c08", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
