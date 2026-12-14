import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 古いマンションの外廊下（x=-1.5〜1.5, z=0〜16の細長い廊下）。段ボール danbo, 宅配ボックス takuhai, 表札 hyousatsu, 消火栓 shoukasen, 非常階段 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a8a82");
  const wall = b.mat("#9a9a92");
  const ceil = b.mat("#4a4a46");
  b.room("oh", [0, 0, 8.0], 3, 16, 2.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 3, 2.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040404"), { locked: true, interactive: false });
  b.register("danbo", b.box("danbo", [0.5, 0.4, 0.5], [0.8, 0.2, 4], b.mat("#b89868")));
  b.register("takuhai", b.box("takuhai", [0.5, 1.4, 0.5], [-1.0, 0.7, 7], b.mat("#a0a8b0")));
  b.register("hyousatsu", b.box("hyousatsu", [0.3, 0.15, 0.02], [1.4, 1.5, 10], b.mat("#e0e0d0")));
  b.register("shoukasen", b.box("shoukasen", [0.4, 0.8, 0.2], [-1.3, 0.4, 13], b.mat("#a02020")));
  b.sign("oh-s", ["四階廊下", "お届け物は　玄関前に　置いてあります"], [0.9, 0.45], [0, 2.3, 15.9], Math.PI, { bg: "#605e58", fg: "#f0f0e0" });
  b.lamp("oh", [0, 2.3, 4.8], "#e8f0e0", 0.09, 6, true);
  b.lamp("oh", [0, 2.3, 11.2], "#e8f0e0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("oh-hito", [0.0, 0, 14.8], { ...fig, cloth: "#0c0c0a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("oh-hito2", [0, 0, 15.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
