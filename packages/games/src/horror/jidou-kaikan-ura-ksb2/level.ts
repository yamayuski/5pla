import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 児童館の工作室（x=-3〜3, z=0〜10）。粘土の人形棚 nendo、はさみ入れ hasami、絵の掲示 egaki、水道 suido、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#c8b898");
  const wall = b.mat("#e0d0b0");
  const ceil = b.mat("#b8a888");
  b.room("jk", [0, 0, 5.0], 6, 10, 2.7, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.7, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#584838"), { locked: true, interactive: false });
  b.register("nendo", b.box("nendo", [1.8, 0.8, 0.4], [-2.2, 1.0, 5], b.mat("#d89870")));
  b.register("hasami", b.cylinder("hasami", 0.1, 0.25, [1.8, 0.95, 3.5], b.mat("#c04040")));
  b.register("egaki", b.box("egaki", [1.6, 1.0, 0.04], [2.95, 1.6, 6], b.mat("#f0e8d0")));
  b.register("suido", b.box("suido", [0.7, 0.9, 0.5], [0, 0.45, 9.6], b.mat("#b0b8b8")));
  b.sign("jk-s", ["工作室", "つくったものは　もちかえろう"], [0.9, 0.5], [0, 2.2, 9.9], Math.PI, { bg: "#f8e8c0", fg: "#a04820" });
  b.lamp("jk", [0, 2.5, 3], "#f0e4c4", 0.1, 6, true);
  b.lamp("jk", [0, 2.5, 7], "#e8dcbc", 0.08, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("nendo-ko", [1.9, 0, 8.4], { ...fig, cloth: "#c89068", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("nendo-ko2", [0, 0, 9.2], { ...fig, cloth: "#b88058", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
