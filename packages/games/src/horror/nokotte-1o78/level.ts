import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 夜の水族館トンネル（x=-3〜3, z=0〜14）。水槽 suisou, 点呼表 tenko, ベンチ bench, 解説板 kaisetsu, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#2a4a5a");
  const wall = b.mat("#10202a");
  const ceil = b.mat("#02080c");
  b.room("nk", [0, 0, 7.0], 6, 14, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#000204"), { locked: true, interactive: false });
  b.register("suisou", b.box("suisou", [1.8, 1.6, 0.2], [-2.7, 1.2, 3.0], b.mat("#2080a0")));
  b.register("tenko", b.box("tenko", [0.4, 0.5, 0.1], [2.6, 1.2, 5.2], b.mat("#e0e0d0")));
  b.register("bench", b.box("bench", [1.4, 0.5, 0.5], [-2.2, 0.25, 8.2], b.mat("#4a3a2a")));
  b.register("kaisetsu", b.box("kaisetsu", [1.0, 0.7, 0.1], [2.7, 1.4, 10.4], b.mat("#d8e0e0")));
  b.sign("nk-s", ["トンネル", "本日の　見学者　数　零名"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#02080c", fg: "#60c0e0" });
  b.lamp("nk", [0, 2.8, 4.2], "#60c0e0", 0.09, 6, true);
  b.lamp("nk", [0, 2.8, 9.799999999999999], "#60c0e0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("nk-hito", [0.0, 0, 11.5], { ...fig, cloth: "#020405", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("nk-hito2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
