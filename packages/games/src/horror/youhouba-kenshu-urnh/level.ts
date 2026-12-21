import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 夜明け前の養蜂場の小屋（x=-3〜3, z=0〜11）。巣箱 subako、燻煙器 kunen、蜂蜜瓶 mitsu、防護服 bogofuku、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#7a6a30");
  const wall = b.mat("#9a8a48");
  const ceil = b.mat("#584a20");
  b.room("yk", [0, 0, 5.5], 6, 11, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#1c1608"), { locked: true, interactive: false });
  b.register("subako", b.box("subako", [1.0, 0.8, 0.6], [-2.2, 0.4, 3], b.mat("#c0a050")));
  b.register("kunen", b.box("kunen", [0.3, 0.5, 0.3], [2.4, 0.25, 4], b.mat("#808080")));
  b.register("mitsu", b.box("mitsu", [0.8, 1.2, 0.4], [2.3, 0.6, 7], b.mat("#d09020")));
  b.register("bogofuku", b.box("bogofuku", [0.6, 1.7, 0.4], [-2.4, 0.85, 8.5], b.mat("#f0f0e8")));
  b.sign("yk-s", ["養蜂小屋", "巣箱は　数えるな"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#e0b020", fg: "#201000" });
  b.lamp("yk", [0, 2.5999999999999996, 3.3], "#f8d870", 0.09, 6, true);
  b.lamp("yk", [0, 2.5999999999999996, 7.699999999999999], "#f8d870", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("yohou", [1.4, 0, 9.4], { ...fig, cloth: "#f0f0e8", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("yohou2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
