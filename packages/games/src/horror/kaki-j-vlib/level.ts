import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 海上筏の作業小屋（x=-2.5〜2.5, z=0〜11）。引き上げ綱 tsuna, 殻の山 kara, 作業台 dai, 小窓 mado, 出入口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#586068");
  const wall = b.mat("#485058");
  const ceil = b.mat("#222a30");
  b.room("kj", [0, 0, 5.5], 5, 11, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010204"), { locked: true, interactive: false });
  b.register("tsuna", b.box("tsuna", [0.3, 2.0, 0.3], [-2.0, 1.0, 3], b.mat("#a09070")));
  b.register("kara", b.box("kara", [1.2, 0.6, 1.0], [1.6, 0.3, 5], b.mat("#a8a8a0")));
  b.register("dai", b.box("dai", [1.6, 0.9, 0.7], [-1.5, 0.45, 7.5], b.mat("#606858")));
  b.register("mado", b.box("mado", [0.9, 0.6, 0.1], [1.6, 1.5, 10.9], b.mat("#101820")));
  b.sign("kj-s", ["筏小屋", "綱を　引くな　海が　引き返す"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#222a30", fg: "#c0d8e8" });
  b.lamp("kj", [0, 2.4, 3.3], "#c0d8e8", 0.09, 6, true);
  b.lamp("kj", [0, 2.4, 7.699999999999999], "#c0d8e8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kj-hito", [0.0, 0, 9.4], { ...fig, cloth: "#04060a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kj-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
