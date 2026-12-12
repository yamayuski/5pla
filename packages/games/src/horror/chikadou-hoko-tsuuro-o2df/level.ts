import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 地下道の管理室（x=-3〜3, z=0〜14）。分電盤 bunden, 案内板 annai, 消火器 shoukaki, 自販機 jihanki2, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#707870");
  const wall = b.mat("#909890");
  const ceil = b.mat("#383c38");
  b.room("cd", [0, 0, 7.0], 6, 14, 2.7, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.7, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0a0c0a"), { locked: true, interactive: false });
  b.register("bunden", b.box("bunden", [0.9, 1.4, 0.3], [-2.6, 0.7, 3], b.mat("#808880")));
  b.register("annai", b.box("annai", [1.0, 0.6, 0.1], [2.9, 1.6, 5], b.mat("#2060a0")));
  b.register("shoukaki", b.box("shoukaki", [0.3, 0.6, 0.3], [-2.7, 0.3, 8], b.mat("#c02020")));
  b.register("jihanki2", b.box("jihanki2", [0.8, 1.8, 0.7], [2.4, 0.9, 10], b.mat("#a04020")));
  b.sign("cd-s", ["地下道", "夜間点検　蛍光灯交換"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#406080", fg: "#ffffff" });
  b.lamp("cd", [0, 2.5, 4.2], "#e8f8d8", 0.09, 6, true);
  b.lamp("cd", [0, 2.5, 9.799999999999999], "#e8f8d8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hokosha", [-1.6, 0, 11.2], { ...fig, cloth: "#202428", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hokosha2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
