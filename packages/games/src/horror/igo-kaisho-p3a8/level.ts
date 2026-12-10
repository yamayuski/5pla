import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 碁会所（x=-3〜3, z=0〜12）。碁盤 goban、碁笥 goke、観戦席 kansen、掛け軸 kakejiku、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a3c28");
  const wall = b.mat("#b0a080");
  const ceil = b.mat("#887048");
  b.room("ig", [0, 0, 6.0], 6, 12, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#382818"), { locked: true, interactive: false });
  b.register("goban", b.box("goban", [1.0, 0.5, 1.0], [0, 0.55, 5], b.mat("#c89850")));
  b.register("goke", b.cylinder("goke", 0.2, 0.2, [-1.2, 0.8, 5], b.mat("#584020")));
  b.register("kansen", b.box("kansen", [1.6, 0.5, 0.5], [2.5, 0.25, 8], b.mat("#6a4828")));
  b.register("kakejiku", b.box("kakejiku", [0.7, 1.6, 0.04], [0, 1.6, 11.9], b.mat("#e8e0c0")));
  b.sign("ig-s", ["本日　打ち掛け", "封じ手あり"], [0.8, 0.4], [-2.95, 2.0, 8], Math.PI / 2, { bg: "#201408", fg: "#f0e0a0" });
  b.lamp("ig", [0, 2.4, 4.5], "#ffe0a0", 0.16, 6, true);
  b.lamp("ig", [0, 2.4, 9], "#ffd890", 0.14, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("taikyokusha", [-1.2, 0, 6.5], { ...fig, cloth: "#403028", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("oyakata", [0, 0, 11.0], { ...fig, cloth: "#181010", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
