import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 山麓の養蜂場（x=-3〜3, z=0〜12）。巣箱 sub1、燻煙器 kun、蜜の桶 mitsu、防護服の吊るし場 bogofuku、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a6a3a");
  const wall = b.mat("#7a8a50");
  const ceil = b.mat("#303a1c");
  b.room("yh", [0, 0, 6.0], 6, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0c1008"), { locked: true, interactive: false });
  b.register("sub1", b.box("sub1", [0.7, 0.7, 0.6], [-2.2, 0.35, 3], b.mat("#d8c070")));
  b.register("kun", b.box("kun", [0.3, 0.5, 0.3], [2.3, 0.25, 4], b.mat("#808080")));
  b.register("mitsu", b.box("mitsu", [0.7, 0.7, 0.7], [2.2, 0.35, 7.5], b.mat("#c88020")));
  b.register("bogofuku", b.box("bogofuku", [0.6, 1.6, 0.3], [-2.4, 0.8, 9], b.mat("#e8e8e0")));
  b.sign("yh-s", ["養蜂場", "巣箱に近づくときは　静かに"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#c0a020", fg: "#202020" });
  b.lamp("yh", [0, 2.8, 3.5999999999999996], "#f0e090", 0.09, 6, true);
  b.lamp("yh", [0, 2.8, 8.399999999999999], "#f0e090", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("yoho", [1.4, 0, 9.6], { ...fig, cloth: "#e0e0d8", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("yoho2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
