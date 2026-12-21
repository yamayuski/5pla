import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 地震で傾いた、住宅の居間（x=-3〜3, z=0〜11）。倒れた本棚 hondana, 割れた食器 shokki, 懐中ラジオ radio2, 家族写真 shashin2, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#585048");
  const wall = b.mat("#706860");
  const ceil = b.mat("#28201a");
  b.room("ya", [0, 0, 5.5], 6, 11, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060402"), { locked: true, interactive: false });
  b.register("hondana", b.box("hondana", [1.4, 1.8, 0.4], [-1.8, 0.9, 3], b.mat("#604830")));
  b.register("shokki", b.box("shokki", [0.8, 0.1, 0.6], [2.4, 0.05, 5], b.mat("#e0e0e0")));
  b.register("radio2", b.box("radio2", [0.4, 0.3, 0.2], [-2.5, 0.95, 7.5], b.mat("#303030")));
  b.register("shashin2", b.box("shashin2", [0.4, 0.5, 0.05], [2.6, 1.4, 9], b.mat("#d0c8b0")));
  b.sign("ya-s", ["居間", "余震　震度三　片づけ"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#403828", fg: "#fff0d8" });
  b.lamp("ya", [0, 2.4, 3.3], "#e0c890", 0.09, 6, true);
  b.lamp("ya", [0, 2.4, 7.699999999999999], "#e0c890", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("yoshin-hito", [-1.6, 0, 8.6], { ...fig, cloth: "#201810", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("yoshin-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
