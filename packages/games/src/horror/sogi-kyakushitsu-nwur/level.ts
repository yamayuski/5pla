import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 葬儀場の控室（x=-3〜3, z=0〜12）。芳名帳 houmei、線香台 senko、遺影 ei、祭壇の幕 maku、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#38342c");
  const wall = b.mat("#b8b0a0");
  const ceil = b.mat("#a8a090");
  b.room("sg", [0, 0, 6.0], 6, 12, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#282420"), { locked: true, interactive: false });
  b.register("houmei", b.box("houmei", [0.6, 0.1, 0.4], [-2.6, 0.9, 3.5], b.mat("#e8e0d0")));
  b.register("senko", b.cylinder("senko", 0.25, 0.3, [0, 0.9, 7], b.mat("#6a5a40")));
  b.register("ei", b.box("ei", [0.7, 0.9, 0.06], [0, 1.9, 11.9], b.mat("#d0d0d0")));
  b.register("maku", b.box("maku", [3.0, 2.0, 0.05], [2.9, 1.1, 9], b.mat("#101010")));
  b.sign("so-s", ["故　山岸家", "通夜式場"], [0.8, 0.4], [0, 2.3, 11.8], Math.PI, { bg: "#080808", fg: "#e8e8e8" });
  b.lamp("sg", [0, 2.6, 4], "#e8e0d0", 0.18, 7, true);
  b.lamp("sg", [0, 2.6, 9], "#e0d8c8", 0.16, 7, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hiyoku", [-2.0, 0, 8], { ...fig, cloth: "#181818", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ijin", [0, 0, 11.0], { ...fig, cloth: "#101010", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
