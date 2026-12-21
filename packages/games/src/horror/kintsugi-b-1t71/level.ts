import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 古民家の金継ぎ教室（x=-2〜2, z=0〜10）。割れ茶碗 chawan, 漆の箱 urushi, 作業机 tsukue, 棚の器 tana, 戸口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a7a60");
  const wall = b.mat("#6a5a44");
  const ceil = b.mat("#241c10");
  b.room("kt", [0, 0, 5.0], 4, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020100"), { locked: true, interactive: false });
  b.register("chawan", b.box("chawan", [0.3, 0.15, 0.3], [-1.0, 0.8, 2.8], b.mat("#c8b898")));
  b.register("urushi", b.box("urushi", [0.5, 0.3, 0.4], [1.4, 0.15, 4.5], b.mat("#1a1010")));
  b.register("tsukue", b.box("tsukue", [1.4, 0.7, 0.8], [-1.0, 0.35, 3.0], b.mat("#6a4a2a")));
  b.register("tana", b.box("tana", [1.4, 1.6, 0.4], [0.0, 0.8, 9.5], b.mat("#6a5a40")));
  b.sign("kt-s", ["教室", "継いだ器は　七日　触らないでください"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#241c10", fg: "#ffe8b0" });
  b.lamp("kt", [0, 2.4, 3.0], "#ffe8b0", 0.09, 6, true);
  b.lamp("kt", [0, 2.4, 7.0], "#ffe8b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kt-hito", [0.0, 0, 8.4], { ...fig, cloth: "#060402", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kt-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
