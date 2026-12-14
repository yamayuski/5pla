import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 終着駅の無人ホームと待合室（x=-3〜3, z=0〜15）。待合席 bench, 時刻表 jikoku, 自動販売機 jihanki, 非常ベル hijo, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a5058");
  const wall = b.mat("#5a6068");
  const ceil = b.mat("#1a1e22");
  b.room("sh", [0, 0, 7.5], 6, 15, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060608"), { locked: true, interactive: false });
  b.register("bench", b.box("bench", [1.8, 0.5, 0.5], [-1.8, 0.25, 3.5], b.mat("#606870")));
  b.register("jikoku", b.box("jikoku", [0.8, 0.5, 0.05], [2.9, 1.6, 6], b.mat("#e0e0d0")));
  b.register("jihanki", b.box("jihanki", [0.7, 1.8, 0.7], [-2.3, 0.9, 10], b.mat("#2060a0")));
  b.register("hijo", b.box("hijo", [0.2, 0.2, 0.1], [2.9, 1.4, 12], b.mat("#d02020")));
  b.sign("sh-s", ["駅事務室", "終電　発車済"], [0.9, 0.45], [0, 2.3, 14.9], Math.PI, { bg: "#282c34", fg: "#e8f4ff" });
  b.lamp("sh", [0, 3.1999999999999997, 4.5], "#e0f0ff", 0.09, 6, true);
  b.lamp("sh", [0, 3.1999999999999997, 10.5], "#e0f0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("shuuten-hito", [1.7, 0, 12.4], { ...fig, cloth: "#0c1014", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("shuuten-hito2", [0, 0, 14.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
