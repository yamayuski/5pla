import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 公民館の和室（x=-3〜3, z=0〜11）。祭壇 saidan、座布団の山 zabuton3、芳名帳 houmei、焼香台 shoukou、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#60583c");
  const wall = b.mat("#847c58");
  const ceil = b.mat("#463c24");
  b.room("tk2", [0, 0, 5.5], 6, 11, 2.7, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.7, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#181408"), { locked: true, interactive: false });
  b.register("saidan", b.box("saidan", [2.2, 1.6, 0.8], [0, 0.8, 10.4], b.mat("#c0b080")));
  b.register("zabuton3", b.box("zabuton3", [1.0, 0.8, 0.6], [-2.2, 0.4, 3.5], b.mat("#802828")));
  b.register("houmei", b.box("houmei", [0.5, 0.1, 0.4], [1.8, 0.8, 3], b.mat("#e8e0c8")));
  b.register("shoukou", b.box("shoukou", [0.5, 0.9, 0.5], [0, 0.45, 7], b.mat("#504030")));
  b.sign("tk2-s", ["公民館", "通夜　受付はこちら"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#303030", fg: "#e8e8e8" });
  b.lamp("tk2", [0, 2.5, 3.3], "#e8d898", 0.09, 6, true);
  b.lamp("tk2", [0, 2.5, 7.699999999999999], "#e8d898", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ojisan", [-1.8, 0, 9.0], { ...fig, cloth: "#181818", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ojisan2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
