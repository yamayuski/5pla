import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 古墳の石室（x=-2〜2, z=0〜10）。石棺 sekkan、副葬品ケース fukusou、解説パネル panel5、土器 doki、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#585448");
  const wall = b.mat("#78746a");
  const ceil = b.mat("#403c34");
  b.room("kf", [0, 0, 5.0], 4, 10, 2.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#141410"), { locked: true, interactive: false });
  b.register("sekkan", b.box("sekkan", [1.4, 0.9, 2.2], [0, 0.45, 6], b.mat("#8c887c")));
  b.register("fukusou", b.box("fukusou", [0.8, 1.0, 0.5], [-1.5, 0.5, 3], b.mat("#a0b0b0")));
  b.register("panel5", b.box("panel5", [0.8, 0.6, 0.05], [1.8, 1.4, 4], b.mat("#d8d4c0")));
  b.register("doki", b.box("doki", [0.4, 0.5, 0.4], [1.5, 0.25, 8.5], b.mat("#9a6a40")));
  b.sign("kf-s", ["石室", "夜間特別公開"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#807048", fg: "#ffffff" });
  b.lamp("kf", [0, 2.1999999999999997, 3.0], "#d8c8a0", 0.09, 6, true);
  b.lamp("kf", [0, 2.1999999999999997, 7.0], "#d8c8a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("shiki", [1.2, 0, 8.6], { ...fig, cloth: "#b0a080", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("shiki2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
