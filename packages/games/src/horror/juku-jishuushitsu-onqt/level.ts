import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 学習塾の自習室（x=-3〜3, z=0〜11）。自習ブース booth9, 黒板 kokuban, 出席簿 shusseki, 自販機 jihanki, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a9088");
  const wall = b.mat("#aab0a8");
  const ceil = b.mat("#6a7068");
  b.room("jj2", [0, 0, 5.5], 6, 11, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#141816"), { locked: true, interactive: false });
  b.register("booth9", b.box("booth9", [1.4, 1.2, 0.6], [-2.0, 0.6, 4], b.mat("#8a8a8a")));
  b.register("kokuban", b.box("kokuban", [1.6, 1.0, 0.1], [2.0, 1.4, 3.0], b.mat("#2a4a38")));
  b.register("shusseki", b.box("shusseki", [0.4, 0.05, 0.3], [2.4, 0.95, 6.5], b.mat("#d8d0b0")));
  b.register("jihanki", b.box("jihanki", [0.8, 1.8, 0.7], [-2.5, 0.9, 8.5], b.mat("#4a7ab0")));
  b.sign("jj2-s", ["自習室", "受験生　最後の追い込み"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#3a6a4a", fg: "#ffffff" });
  b.lamp("jj2", [0, 2.5999999999999996, 3.3], "#f0fff0", 0.09, 6, true);
  b.lamp("jj2", [0, 2.5999999999999996, 7.699999999999999], "#f0fff0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("juken", [1.6, 0, 8.8], { ...fig, cloth: "#2a2a30", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("juken2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
