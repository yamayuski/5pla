import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 美術館の展示室（x=-3.5〜3.5, z=0〜12）。肖像画 portrait、台座 plinth、監視モニター cctv、額縁 frame、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#40302c");
  const wall = b.mat("#d0c8b8");
  const ceil = b.mat("#e0d8c8");
  b.room("bj", [0, 0, 6.0], 7, 12, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 7, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#282018"), { locked: true, interactive: false });
  b.register("portrait", b.box("portrait", [1.0, 1.4, 0.08], [-3.45, 1.8, 4], b.mat("#503828")));
  b.register("plinth", b.box("plinth", [0.8, 1.1, 0.8], [0, 0.55, 6], b.mat("#e8e8e8")));
  b.register("cctv", b.box("cctv", [0.6, 0.45, 0.1], [3.45, 1.7, 8], b.mat("#181818")));
  b.register("frame", b.box("frame", [1.6, 1.1, 0.08], [0, 1.8, 11.9], b.mat("#785828")));
  b.sign("bi-s", ["特別展", "「見つめる者」"], [0.8, 0.4], [3.45, 2.6, 5], -Math.PI / 2, { bg: "#101010", fg: "#e8d8b0" });
  b.lamp("bj", [0, 3.0, 4], "#fff0d0", 0.2, 8, true);
  b.lamp("bj", [0, 3.0, 9], "#ffe8c0", 0.18, 8, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("shozo", [-2.0, 0, 8], { ...fig, cloth: "#302420", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("shozo2", [0, 0, 11.2], { ...fig, cloth: "#181010", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
