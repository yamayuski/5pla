import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 廃校前の小学校の教室（x=-3〜3, z=0〜11）。本棚 bunko, 児童机 tsukue2, 掲示物 keijibutsu, 黒板 kokuban2, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a8468");
  const wall = b.mat("#a8a288");
  const ceil = b.mat("#6a6448");
  b.room("gb", [0, 0, 5.5], 6, 11, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#12100a"), { locked: true, interactive: false });
  b.register("bunko", b.box("bunko", [0.4, 1.2, 1.2], [-2.7, 0.6, 4], b.mat("#7a5a30")));
  b.register("tsukue2", b.box("tsukue2", [0.7, 0.7, 0.5], [0.5, 0.35, 5], b.mat("#a08858")));
  b.register("keijibutsu", b.box("keijibutsu", [1.2, 0.8, 0.1], [2.8, 1.5, 6], b.mat("#e8e0b0")));
  b.register("kokuban2", b.box("kokuban2", [2.0, 1.0, 0.1], [0, 1.5, 10.8], b.mat("#2a4a34")));
  b.sign("gb-s", ["教室", "六年二組"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#4a7a5a", fg: "#ffffff" });
  b.lamp("gb", [0, 2.8, 3.3], "#fff0c8", 0.09, 6, true);
  b.lamp("gb", [0, 2.8, 7.699999999999999], "#fff0c8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kodomo", [1.6, 0, 9.0], { ...fig, cloth: "#c8c8c0", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kodomo2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
