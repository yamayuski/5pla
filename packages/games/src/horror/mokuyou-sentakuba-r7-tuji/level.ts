import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 下宿裏の洗濯場（x=-3〜3, z=0〜12）。洗濯機 sentaku, 物干し台 monohoshi, 洗面器 senmen, 勝手口 kattegu, 路地への戸 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#7a8070");
  const wall = b.mat("#8a9080");
  const ceil = b.mat("#3a4030");
  b.room("mn", [0, 0, 6.0], 6, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010101"), { locked: true, interactive: false });
  b.register("sentaku", b.box("sentaku", [1.2, 1.0, 0.8], [0, 0.5, 5], b.mat("#a0b0b0")));
  b.register("monohoshi", b.box("monohoshi", [3.0, 1.8, 0.1], [-1, 0.9, 8], b.mat("#808080")));
  b.register("senmen", b.box("senmen", [0.4, 0.2, 0.4], [2.4, 0.1, 3], b.mat("#4090c0")));
  b.register("kattegu", b.box("kattegu", [0.8, 1.8, 0.1], [-2.6, 0.9, 10], b.mat("#6a5a40")));
  b.sign("mn-s", ["洗濯場", "使用後は　蓋を閉めること　（脱水　三分）"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#206080", fg: "#f0f8ff" });
  b.lamp("mn", [0, 2.8, 3.5999999999999996], "#e0f0d0", 0.09, 6, true);
  b.lamp("mn", [0, 2.8, 8.399999999999999], "#e0f0d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("mn-hito", [0.0, 0, 10.6], { ...fig, cloth: "#06080a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("mn-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
