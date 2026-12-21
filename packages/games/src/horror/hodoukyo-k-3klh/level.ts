import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 夜の歩道橋（x=-1.5〜1.5, z=0〜14）。階段の手すり tesuri, 路面標識 hyoshiki, ランドセル randoseru, 排水口 haisui, 橋の先 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a6a70");
  const wall = b.mat("#54545a");
  const ceil = b.mat("#222228");
  b.room("hd", [0, 0, 7.0], 3, 14, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 3, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010102"), { locked: true, interactive: false });
  b.register("tesuri", b.box("tesuri", [0.1, 1.0, 3.0], [-1.4, 0.5, 3], b.mat("#8a8a90")));
  b.register("hyoshiki", b.box("hyoshiki", [0.1, 1.6, 0.6], [1.4, 0.8, 5.5], b.mat("#2060a0")));
  b.register("randoseru", b.box("randoseru", [0.4, 0.5, 0.25], [-0.8, 0.25, 8], b.mat("#c03040")));
  b.register("haisui", b.box("haisui", [0.5, 0.05, 0.5], [0.8, 0.03, 10], b.mat("#202024")));
  b.sign("hd-s", ["歩道橋", "ここから　先は　ひとりで　渡る"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#222228", fg: "#e0e8f8" });
  b.lamp("hd", [0, 2.4, 4.2], "#e0e8f8", 0.09, 6, true);
  b.lamp("hd", [0, 2.4, 9.799999999999999], "#e0e8f8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hd-hito", [0.0, 0, 12.4], { ...fig, cloth: "#050508", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hd-hito2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
