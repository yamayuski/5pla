import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 食品工場の検品室（x=-3〜3, z=0〜10）。コンベア belt9、検品モニター kenpin、計量器 keiryo、冷蔵扉 reizo9、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#c8d0d0");
  const wall = b.mat("#e0e8e8");
  const ceil = b.mat("#b0b8b8");
  b.room("kj", [0, 0, 5.0], 6, 10, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#38403f"), { locked: true, interactive: false });
  b.register("belt9", b.box("belt9", [0.9, 0.8, 5.0], [0, 0.4, 5], b.mat("#505860")));
  b.register("kenpin", b.box("kenpin", [0.9, 0.5, 0.1], [-2.0, 1.6, 4], b.mat("#102820")));
  b.register("keiryo", b.box("keiryo", [0.6, 0.15, 0.5], [2.2, 0.9, 6], b.mat("#909898")));
  b.register("reizo9", b.box("reizo9", [1.4, 2.0, 0.1], [-1.5, 1.0, 9.85], b.mat("#c0d0d8")));
  b.sign("kj-s", ["本日の生産　5000食", "異物混入ゼロ"], [0.9, 0.45], [1.2, 2.2, 9.9], Math.PI, { bg: "#20a060", fg: "#ffffff" });
  b.lamp("kj", [0, 2.6, 3], "#f4fafa", 0.1, 6, true);
  b.lamp("kj", [0, 2.6, 7], "#e8f4f4", 0.08, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kensa", [2.2, 0, 8.4], { ...fig, cloth: "#e0e8e8", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kensa2", [0, 0, 9.2], { ...fig, cloth: "#b0b8b8", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
