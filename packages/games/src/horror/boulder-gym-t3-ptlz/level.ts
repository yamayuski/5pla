import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** ボルダリングジム（x=-3〜3, z=0〜11）。壁 kabe, マット mat, チョーク入れ choku, 受付 uketsuke, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a8a90");
  const wall = b.mat("#505058");
  const ceil = b.mat("#40404a");
  b.room("bg", [0, 0, 5.5], 6, 11, 4.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 4.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020204"), { locked: true, interactive: false });
  b.register("kabe", b.box("kabe", [2.5, 3.5, 0.3], [-1.5, 1.75, 10.7], b.mat("#9a8878")));
  b.register("mat", b.box("mat", [2.0, 0.2, 2.0], [1.5, 0.1, 4], b.mat("#3050a0")));
  b.register("choku", b.box("choku", [0.3, 0.3, 0.3], [-2.5, 0.15, 3], b.mat("#f0f0f0")));
  b.register("uketsuke", b.box("uketsuke", [1.2, 1.0, 0.5], [2.4, 0.5, 8], b.mat("#a08060")));
  b.sign("bg-s", ["ジム", "課題五　ゴール　：　上にいる　人に　触れる"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#c04020", fg: "#fff0e0" });
  b.lamp("bg", [0, 4.3, 3.3], "#e0f0ff", 0.09, 6, true);
  b.lamp("bg", [0, 4.3, 7.699999999999999], "#e0f0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("bg-hito", [0.0, 0, 9.6], { ...fig, cloth: "#0a0a10", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("bg-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
