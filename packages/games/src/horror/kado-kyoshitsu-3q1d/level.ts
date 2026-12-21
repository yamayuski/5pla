import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 華道教室（x=-5〜5, z=0〜12）。花台 stand-0〜2（stand-a/b を register）、花器 vase（register）、剣山 kenzan（register）、
 * 床の間、出口 exit-door。人影 sensei は床の間、pupil は畳の端。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#c0aa80");
  const wall = b.mat("#d8d0b8");
  const ceil = b.mat("#e8e0c8");
  b.room("kado", [0, 0, 6], 10, 12, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 10, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#6a5a4a"), { locked: true, interactive: false });
  b.register("stand-a", b.box("stand-a", [0.8, 0.5, 0.8], [-2.5, 0.25, 5], b.mat("#6a4a2a")));
  b.register("stand-b", b.box("stand-b", [0.8, 0.5, 0.8], [2.5, 0.25, 5], b.mat("#6a4a2a")));
  b.register("vase", b.cylinder("vase", 0.5, 0.4, [0, 0.9, 7.5], b.mat("#2a4a6a")));
  b.box("vase-stand", [0.8, 0.65, 0.8], [0, 0.33, 7.5], b.mat("#6a4a2a"));
  b.register("kenzan", b.box("kenzan", [0.3, 0.06, 0.3], [-2.5, 0.52, 5], b.mat("#8a8a8a")));
  b.sign("scroll", ["　花　"], [0.6, 1.4], [0, 1.6, 11.94], Math.PI, { bg: "#e8dcc0", fg: "#222" });
  b.sign("rule", ["お稽古　十八時まで"], [1.4, 0.3], [-4.95, 1.8, 5], Math.PI / 2, { bg: "#f4f0d8", fg: "#222" });
  b.lamp("kado", [0, 2.7, 4], "#fff4d8", 0.4, 9, true);
  b.lamp("kado", [0, 2.7, 9], "#fff4d8", 0.3, 9, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sensei", [0, 0, 11.4], { ...fig, cloth: "#6a2a4a", height: 1.0 }, false).rotation.y = Math.PI;
  b.figure("pupil", [-4.2, 0, 8], { ...fig, cloth: "#a8c8a8" }, false).rotation.y = Math.PI / 2;
  return {};
};
