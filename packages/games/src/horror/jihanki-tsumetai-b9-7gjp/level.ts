import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 夜の住宅街の自動販売機コーナー（x=-3〜3, z=0〜10）。自動販売機 jihanki, 取り出し口 toridashi, ゴミ箱 gomi, 街灯 gaito, 道の出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#505058");
  const wall = b.mat("#5a5a64");
  const ceil = b.mat("#181820");
  b.room("jh", [0, 0, 5.0], 6, 10, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030306"), { locked: true, interactive: false });
  b.register("jihanki", b.box("jihanki", [1.0, 1.8, 0.7], [1.8, 0.9, 1.5], b.mat("#d8d8e0")));
  b.register("toridashi", b.box("toridashi", [0.4, 0.2, 0.1], [1.8, 0.7, 1.0], b.mat("#202020")));
  b.register("gomi", b.box("gomi", [0.5, 0.7, 0.5], [-2.2, 0.35, 4], b.mat("#406850")));
  b.register("gaito", b.box("gaito", [0.15, 3.0, 0.15], [-2.4, 1.5, 8], b.mat("#404040")));
  b.sign("jh-s", ["住宅街の路地", "あったか〜い　全品　売切"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#40404a", fg: "#e0f4ff" });
  b.lamp("jh", [0, 2.8, 3.0], "#e0f0ff", 0.09, 6, true);
  b.lamp("jh", [0, 2.8, 7.0], "#e0f0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("jh-hito", [0.0, 0, 7.8], { ...fig, cloth: "#0a0a10", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("jh-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
