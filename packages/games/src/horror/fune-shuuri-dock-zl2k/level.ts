import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 造船所の乾ドック（x=-3〜3, z=0〜12）。船体 sentai、足場の梯子 ashiba、工具箱 kougu、作業日報 nippou2、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#48504c");
  const wall = b.mat("#687470");
  const ceil = b.mat("#323a38");
  b.room("fd", [0, 0, 6.0], 6, 12, 4.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 4.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0e1210"), { locked: true, interactive: false });
  b.register("sentai", b.box("sentai", [2.6, 2.0, 5.0], [0, 1.0, 6.5], b.mat("#703028")));
  b.register("ashiba", b.box("ashiba", [0.3, 2.4, 0.3], [2.5, 1.2, 3], b.mat("#909888")));
  b.register("kougu", b.box("kougu", [0.8, 0.5, 0.5], [-2.3, 0.25, 3], b.mat("#c06020")));
  b.register("nippou2", b.box("nippou2", [0.5, 0.04, 0.4], [2.3, 0.95, 9], b.mat("#e8e0c8")));
  b.sign("fd-s", ["乾ドック", "修理中　立入禁止"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#d0a020", fg: "#201000" });
  b.lamp("fd", [0, 3.8, 3.5999999999999996], "#d0e0d8", 0.09, 6, true);
  b.lamp("fd", [0, 3.8, 8.399999999999999], "#d0e0d8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kouin", [-2.0, 0, 9.0], { ...fig, cloth: "#a06020", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kouin2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
