import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 河川の排水機場の機械室（x=-2.5〜2.5, z=0〜12）。ポンプ pump, 水位計 suii, 制御盤 seigyo, 配管 haikan, 点検口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#707878");
  const wall = b.mat("#505858");
  const ceil = b.mat("#060a0a");
  b.room("ag", [0, 0, 6.0], 5, 12, 3.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 3.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#000202"), { locked: true, interactive: false });
  b.register("pump", b.box("pump", [1.6, 1.4, 1.6], [-1.4, 0.7, 3.0], b.mat("#406070")));
  b.register("suii", b.box("suii", [0.4, 1.4, 0.2], [2.2, 1.0, 5.4], b.mat("#a0b0b0")));
  b.register("seigyo", b.box("seigyo", [1.4, 1.8, 0.5], [-2.0, 0.9, 8.0], b.mat("#506068")));
  b.register("haikan", b.box("haikan", [0.5, 0.5, 3.0], [1.8, 2.8, 9.0], b.mat("#607078")));
  b.sign("ag-s", ["機械室", "豪雨　警戒　中　点検　は　二名　以上"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#060a0a", fg: "#c0e0e0" });
  b.lamp("ag", [0, 3.4, 3.5999999999999996], "#c0e0e0", 0.09, 6, true);
  b.lamp("ag", [0, 3.4, 8.399999999999999], "#c0e0e0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ag-hito", [0.0, 0, 10.4], { ...fig, cloth: "#010202", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ag-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
