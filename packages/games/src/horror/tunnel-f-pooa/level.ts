import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 通行止め中の道路トンネル（x=-3〜3, z=0〜16）。洗浄ブラシ burashi, 非常電話 denwa, 避難坑の扉 hinan, 消火栓 shoukasen, 坑口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a0a090");
  const wall = b.mat("#585850");
  const ceil = b.mat("#08080a");
  b.room("tn", [0, 0, 8.0], 6, 16, 4.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 4.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010102"), { locked: true, interactive: false });
  b.register("burashi", b.box("burashi", [1.2, 1.4, 1.2], [-1.8, 0.7, 3.0], b.mat("#2060a0")));
  b.register("denwa", b.box("denwa", [0.5, 0.8, 0.3], [2.7, 1.4, 6.0], b.mat("#c0c0c0")));
  b.register("hinan", b.box("hinan", [0.2, 2.0, 1.0], [-2.9, 1.0, 9.0], b.mat("#40a040")));
  b.register("shoukasen", b.box("shoukasen", [0.5, 0.9, 0.3], [2.7, 0.9, 12.0], b.mat("#c02020")));
  b.sign("tn-s", ["坑口", "全面　通行止め　非常電話　は　通話　中　です"], [0.9, 0.45], [0, 2.3, 15.9], Math.PI, { bg: "#08080a", fg: "#ffc860" });
  b.lamp("tn", [0, 4.0, 4.8], "#ffc860", 0.09, 6, true);
  b.lamp("tn", [0, 4.0, 11.2], "#ffc860", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("tn-hito", [0.0, 0, 14.4], { ...fig, cloth: "#020200", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("tn-hito2", [0, 0, 15.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
