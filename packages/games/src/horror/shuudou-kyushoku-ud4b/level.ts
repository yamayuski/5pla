import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 廃校の給食室（x=-3〜3, z=0〜10）。献立表 kondate、大鍋 onabe、配膳台 haizen、食缶 shokkan、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a8a898");
  const wall = b.mat("#c8c8b8");
  const ceil = b.mat("#909080");
  b.room("sq", [0, 0, 5.0], 6, 10, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#383830"), { locked: true, interactive: false });
  b.register("kondate", b.box("kondate", [0.7, 0.9, 0.05], [-2.9, 1.5, 3], b.mat("#e8e0c0")));
  b.register("onabe", b.cylinder("onabe", 0.5, 0.7, [-1.5, 0.45, 6], b.mat("#909898")));
  b.register("haizen", b.box("haizen", [2.0, 0.9, 0.7], [1.5, 0.45, 5], b.mat("#a0a8a8")));
  b.register("shokkan", b.cylinder("shokkan", 0.25, 0.5, [2.3, 0.25, 8], b.mat("#b8b8b0")));
  b.sign("sy2-s", ["給食室", "手洗い　よし"], [0.8, 0.4], [0, 2.3, 9.9], Math.PI, { bg: "#e8f0e0", fg: "#306030" });
  b.lamp("sq", [0, 2.8, 3], "#f0f0d8", 0.1, 6, true);
  b.lamp("sq", [0, 2.8, 7], "#e8e8d0", 0.08, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("chourishi", [1.8, 0, 8.6], { ...fig, cloth: "#e0e0d8", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("chourishi2", [0, 0, 9.2], { ...fig, cloth: "#d8d8d0", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
