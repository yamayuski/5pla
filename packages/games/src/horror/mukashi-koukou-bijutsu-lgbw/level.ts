import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 美術準備室（x=-3〜3, z=0〜10）。石膏像の棚 sekkou2、画板 gaban、デッサンの束 dessan、絵の具の流し nagashi、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#7c7868");
  const wall = b.mat("#9c9884");
  const ceil = b.mat("#605c4c");
  b.room("kb", [0, 0, 5.0], 6, 10, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#242018"), { locked: true, interactive: false });
  b.register("sekkou2", b.box("sekkou2", [2.4, 1.8, 0.6], [-1.6, 0.9, 4], b.mat("#e0dccc")));
  b.register("gaban", b.box("gaban", [0.8, 1.0, 0.1], [2.3, 0.6, 5], b.mat("#a89868")));
  b.register("dessan", b.box("dessan", [0.6, 0.15, 0.45], [1.0, 0.9, 3], b.mat("#e8e0c8")));
  b.register("nagashi", b.box("nagashi", [1.2, 0.9, 0.6], [-2.2, 0.45, 8.6], b.mat("#8a9090")));
  b.sign("kb-s", ["美術準備室", "石膏像　取扱注意"], [0.9, 0.5], [0, 2.3, 9.9], Math.PI, { bg: "#e8e0c8", fg: "#403828" });
  b.lamp("kb", [0, 2.6, 3], "#e8e0c0", 0.1, 6, true);
  b.lamp("kb", [0, 2.6, 7], "#e0d8b8", 0.08, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sekko-hito", [2.3, 0, 8.4], { ...fig, cloth: "#c8c4b4", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sekko-hito2", [0, 0, 9.2], { ...fig, cloth: "#d8d4c4", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
