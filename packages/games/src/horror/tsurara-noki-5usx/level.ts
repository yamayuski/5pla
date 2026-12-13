import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 雪国の古民家の軒下と土間（x=-3〜3, z=0〜11）。つららの列 tsurara, 長い棒 bou, 脚立 kyatatsu2, 火鉢 hibachi, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a9098");
  const wall = b.mat("#a0a8b0");
  const ceil = b.mat("#484e58");
  b.room("tr", [0, 0, 5.5], 6, 11, 2.7, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.7, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080c12"), { locked: true, interactive: false });
  b.register("tsurara", b.box("tsurara", [2.4, 0.9, 0.2], [-1.2, 2.0, 3], b.mat("#d8f0ff")));
  b.register("bou", b.box("bou", [0.1, 2.0, 0.1], [2.7, 1.0, 5], b.mat("#907848")));
  b.register("kyatatsu2", b.box("kyatatsu2", [0.6, 1.6, 0.6], [-2.4, 0.8, 7.5], b.mat("#909090")));
  b.register("hibachi", b.box("hibachi", [0.6, 0.4, 0.6], [2.4, 0.2, 9], b.mat("#403028")));
  b.sign("tr-s", ["土間", "雪国　軒下　つらら　三十本"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#606870", fg: "#e8f4ff" });
  b.lamp("tr", [0, 2.5, 3.3], "#ffe0b0", 0.09, 6, true);
  b.lamp("tr", [0, 2.5, 7.699999999999999], "#ffe0b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("tsura-hito", [1.6, 0, 8.6], { ...fig, cloth: "#d8e8f0", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("tsura-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
