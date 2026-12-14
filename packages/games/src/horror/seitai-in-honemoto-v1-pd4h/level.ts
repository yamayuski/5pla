import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 夜の整体院（x=-3〜3, z=0〜9）。施術ベッド bed, 骨格模型 honemodel, 問診票 monshin, 電気治療器 denki, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#d0d8d0");
  const wall = b.mat("#e0e8e0");
  const ceil = b.mat("#b0b8b0");
  b.room("sei", [0, 0, 4.5], 6, 9, 2.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080a08"), { locked: true, interactive: false });
  b.register("bed", b.box("bed", [1.0, 0.5, 2.0], [-1.2, 0.25, 3], b.mat("#a0b8c0")));
  b.register("honemodel", b.box("honemodel", [0.3, 1.6, 0.3], [2.4, 0.8, 3], b.mat("#e8e8d8")));
  b.register("monshin", b.box("monshin", [0.3, 0.03, 0.4], [0.5, 0.9, 6], b.mat("#f0f0e8")));
  b.register("denki", b.box("denki", [0.5, 0.4, 0.3], [-2.3, 0.5, 7], b.mat("#808890")));
  b.sign("sei-s", ["整体院", "最終受付　終了　しました"], [0.9, 0.45], [0, 2.3, 8.9], Math.PI, { bg: "#a0a8a0", fg: "#f4fff8" });
  b.lamp("sei", [0, 2.3, 2.6999999999999997], "#f0fff8", 0.09, 6, true);
  b.lamp("sei", [0, 2.3, 6.3], "#f0fff8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sei-hito", [1.8, 0, 7.2], { ...fig, cloth: "#10140e", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sei-hito2", [0, 0, 8.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
