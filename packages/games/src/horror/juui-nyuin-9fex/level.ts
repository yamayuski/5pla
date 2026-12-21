import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 動物病院の入院室（x=-4〜4, z=0〜12）。ケージ cage-a / cage-b / cage-c（register）、診察台 table（register）、
 * カルテ chart（register）、出口 exit-door。人影 vet は診察台の陰、patient は奥のケージの前。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#c0c8c8");
  const wall = b.mat("#dce4e4");
  const ceil = b.mat("#eef2f2");
  b.room("juui", [0, 0, 6.0], 8, 12, 2.7, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 8, 2.7, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#4a7a6a"), { locked: true, interactive: false });
  b.register("cage-a", b.box("cage-a", [1.2, 1.0, 0.8], [-3.2, 0.5, 4], b.mat("#8a9298")));
  b.register("cage-b", b.box("cage-b", [1.2, 1.0, 0.8], [-3.2, 0.5, 7], b.mat("#8a9298")));
  b.register("cage-c", b.box("cage-c", [1.2, 1.0, 0.8], [-3.2, 0.5, 10], b.mat("#8a9298")));
  b.register("table", b.box("table", [1.4, 0.9, 0.8], [1.5, 0.45, 6], b.mat("#b0b8bc")));
  b.register("chart", b.box("chart", [0.5, 0.05, 0.4], [3.4, 1.0, 3], b.mat("#e8e4d0")));
  b.box("chart-desk", [0.9, 0.9, 0.6], [3.4, 0.45, 3], b.mat("#8a8a88"));
  b.sign("names", ["入院中　三頭"], [0.9, 0.3], [3.95, 1.8, 7], -Math.PI / 2, { bg: "#f4f0d8", fg: "#222" });
  b.lamp("juui", [0, 2.6, 4], "#f0fff8", 0.3, 8, true);
  b.lamp("juui", [0, 2.6, 9], "#e8f8f0", 0.25, 8, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("vet", [1.5, 0, 7.0], { ...fig, cloth: "#e0f0e8", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("patient", [-2.2, 0, 10.8], { ...fig, cloth: "#8a7a6a", height: 0.8 }, false).rotation.y = Math.PI / 2;
  return {};
};
