import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 建設現場の仮設エレベーター前（x=-3〜3, z=0〜10）。仮設エレベーター elev, 足場 ashiba, 資材 shizai, 工程表 koutei, 階段の扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#707068");
  const wall = b.mat("#808078");
  const ceil = b.mat("#383830");
  b.room("kj", [0, 0, 5.0], 6, 10, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010101"), { locked: true, interactive: false });
  b.register("elev", b.box("elev", [1.4, 2.4, 1.4], [-2.0, 1.2, 2.5], b.mat("#a0a020")));
  b.register("ashiba", b.box("ashiba", [0.1, 2.8, 0.1], [2.8, 1.4, 4.0], b.mat("#909090")));
  b.register("shizai", b.box("shizai", [1.0, 0.5, 0.8], [-2.0, 0.25, 6.5], b.mat("#806040")));
  b.register("koutei", b.box("koutei", [1.0, 0.7, 0.05], [2.9, 1.8, 7.5], b.mat("#e0e0d0")));
  b.sign("kj-s", ["建設現場", "無災害　七百日　（あと　一日）"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#a09020", fg: "#201800" });
  b.lamp("kj", [0, 3.0, 3.0], "#fff0c0", 0.09, 6, true);
  b.lamp("kj", [0, 3.0, 7.0], "#fff0c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kj-hito", [0.0, 0, 8.4], { ...fig, cloth: "#06060a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kj-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
