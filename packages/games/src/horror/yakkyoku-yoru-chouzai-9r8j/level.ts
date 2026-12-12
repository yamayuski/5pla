import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 薬局の調剤室（x=-3〜3, z=0〜11）。調剤棚 tana4, 処方箋トレイ shohou, 計量器 keiryou, 待合椅子 isu, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#c8d8d0");
  const wall = b.mat("#e8f0ec");
  const ceil = b.mat("#98a8a0");
  b.room("yk", [0, 0, 5.5], 6, 11, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#1c2824"), { locked: true, interactive: false });
  b.register("tana4", b.box("tana4", [1.6, 1.8, 0.4], [-2.4, 0.9, 3.5], b.mat("#d0d0c8")));
  b.register("shohou", b.box("shohou", [0.4, 0.05, 0.3], [2.5, 0.95, 4.5], b.mat("#f0f0e0")));
  b.register("keiryou", b.box("keiryou", [0.4, 0.3, 0.4], [-2.5, 0.95, 7.5], b.mat("#808890")));
  b.register("isu", b.box("isu", [1.6, 0.5, 0.4], [2.3, 0.25, 8.5], b.mat("#608090")));
  b.sign("yk-s", ["薬局", "夜間受付　処方箋のある方"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#30a070", fg: "#ffffff" });
  b.lamp("yk", [0, 2.5999999999999996, 3.3], "#e0fff0", 0.09, 6, true);
  b.lamp("yk", [0, 2.5999999999999996, 7.699999999999999], "#e0fff0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("machiai-h", [1.6, 0, 8.6], { ...fig, cloth: "#a0a8a8", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("machiai-h2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
