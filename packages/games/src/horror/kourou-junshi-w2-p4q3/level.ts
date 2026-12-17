import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 製鉄所の巡回通路（x=-2.5〜2.5, z=0〜14）。高炉の扉 kourou, 温度計 ondo, 配管 haikan, 作業服ロッカー locker, 事務棟への扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a5448");
  const wall = b.mat("#4a3c34");
  const ceil = b.mat("#2a2220");
  b.room("kj", [0, 0, 7.0], 5, 14, 4.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 4.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030201"), { locked: true, interactive: false });
  b.register("kourou", b.box("kourou", [1.6, 2.4, 0.6], [-1.6, 1.2, 4], b.mat("#503028")));
  b.register("ondo", b.box("ondo", [0.3, 0.5, 0.1], [2.4, 1.5, 6], b.mat("#c0c0c0")));
  b.register("haikan", b.box("haikan", [0.3, 0.3, 3.0], [1.8, 2.6, 9], b.mat("#808080")));
  b.register("locker", b.box("locker", [0.8, 1.8, 0.5], [-2.0, 0.9, 10.5], b.mat("#7a8890")));
  b.sign("kj-s", ["巡回路", "高温注意　単独作業　禁止"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#c04010", fg: "#fff0d0" });
  b.lamp("kj", [0, 3.8, 4.2], "#ff7030", 0.09, 6, true);
  b.lamp("kj", [0, 3.8, 9.799999999999999], "#ff7030", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kj-hito", [0.0, 0, 12.6], { ...fig, cloth: "#0c0604", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kj-hito2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
