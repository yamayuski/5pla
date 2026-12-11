import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 団地の給水塔の機械室（x=-2.5〜2.5, z=0〜10）。水位計 suii、バルブ bar2、点検口 tenkenguchi、作業日誌 nisshi、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5c6460");
  const wall = b.mat("#7c8480");
  const ceil = b.mat("#444c48");
  b.room("ks2", [0, 0, 5.0], 5, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#161c18"), { locked: true, interactive: false });
  b.register("suii", b.box("suii", [0.3, 1.6, 0.2], [-2.3, 0.8, 3], b.mat("#c0d0d0")));
  b.register("bar2", b.box("bar2", [0.6, 0.6, 0.6], [2.0, 0.3, 5], b.mat("#903020")));
  b.register("tenkenguchi", b.box("tenkenguchi", [0.9, 0.1, 0.9], [-1.2, 0.05, 7], b.mat("#404848")));
  b.register("nisshi", b.box("nisshi", [0.5, 0.04, 0.4], [2.0, 0.95, 3], b.mat("#e8e0c8")));
  b.sign("ks2-s", ["給水塔", "立入禁止　関係者以外"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#d0a020", fg: "#201000" });
  b.lamp("ks2", [0, 2.4, 3.0], "#d0e8e0", 0.09, 6, true);
  b.lamp("ks2", [0, 2.4, 7.0], "#d0e8e0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("mizuonna", [1.6, 0, 8.4], { ...fig, cloth: "#506060", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("mizuonna2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
