import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 貨物船の機関室（x=-3〜3, z=0〜14）。エンジン engine（大きな箱）、圧力計 gauge-1〜3（register）、
 * 配管 pipe、当直日誌 log（register）、出口 exit-door。人影 oiler は機関の陰、captain は奥の梯子。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a4a46");
  const wall = b.mat("#6a706a");
  const ceil = b.mat("#505850");
  b.room("engine", [0, 0, 7], 6, 14, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.0], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.0, 0, b.mat("#7a7a30"), { locked: true, interactive: false });
  b.register("engine", b.box("engine", [2.0, 1.8, 6], [0, 0.9, 8], b.mat("#3a5a4a")));
  for (let i = 0; i < 3; i++) {
    b.register("gauge-" + (i + 1), b.cylinder("gauge-" + (i + 1), 0.08, 0.3, [-2.9, 1.5, 4 + i * 2.2], b.mat("#d8d8d0"), { collide: false }));
  }
  b.register("log", b.box("log", [0.5, 0.05, 0.35], [2.5, 0.95, 4], b.mat("#f0ecd8"), { collide: false }));
  b.box("log-desk", [0.6, 0.9, 0.5], [2.6, 0.45, 4], b.mat("#6a5a40"));
  b.box("pipe", [0.3, 0.3, 12], [2.7, 2.4, 7], b.mat("#8a7a60"), { collide: false });
  b.sign("rule", ["機関室　無断立入禁止", "当直は二名以上"], [1.2, 0.5], [0, 2.2, 13.9], Math.PI, { bg: "#d03030", fg: "#fff" });
  b.lamp("engine", [0, 2.8, 4], "#ffe8c0", 0.45, 9, true);
  b.lamp("engine", [0, 2.8, 11], "#ffe0b0", 0.4, 9, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("oiler", [-1.9, 0, 9], { ...fig, cloth: "#c8a030" }, false).rotation.y = Math.PI / 2;
  b.figure("captain", [0, 0, 13.0], { ...fig, cloth: "#101830", height: 1.1 }, false).rotation.y = Math.PI;
  return {};
};
