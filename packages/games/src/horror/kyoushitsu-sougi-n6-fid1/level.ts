import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 斎場の控室（x=-3〜3, z=0〜11）。膳 zen, 遺影 ei, 線香立て senko, 座布団 zabuton, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a89888");
  const wall = b.mat("#b8a898");
  const ceil = b.mat("#483828");
  b.room("so", [0, 0, 5.5], 6, 11, 2.7, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.7, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#050403"), { locked: true, interactive: false });
  b.register("zen", b.box("zen", [1.6, 0.3, 0.8], [-1.5, 0.15, 3], b.mat("#3a2a1a")));
  b.register("ei", b.box("ei", [0.6, 0.8, 0.05], [1.0, 1.6, 10.8], b.mat("#e0d8c8")));
  b.register("senko", b.box("senko", [0.3, 0.4, 0.3], [2.4, 0.2, 6], b.mat("#606050")));
  b.register("zabuton", b.box("zabuton", [1.0, 0.1, 1.0], [-2.4, 0.05, 8], b.mat("#403050")));
  b.sign("so-s", ["控室", "通夜　夜通し　線香を絶やさないこと"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#403828", fg: "#ffe8c0" });
  b.lamp("so", [0, 2.5, 3.3], "#fff0d0", 0.09, 6, true);
  b.lamp("so", [0, 2.5, 7.699999999999999], "#fff0d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("so-hito", [0.0, 0, 9.6], { ...fig, cloth: "#080604", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("so-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
