import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 地下通路（x=-3〜3, z=0〜14）。点字ブロック block, 案内板 annai, 自販機 jihanki2, 階段 kaidan, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a6a60");
  const wall = b.mat("#8a8a80");
  const ceil = b.mat("#4a4a40");
  b.room("tb", [0, 0, 7.0], 4, 14, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0a0a08"), { locked: true, interactive: false });
  b.register("block", b.box("block", [0.5, 0.03, 6.0], [0, 0.015, 6], b.mat("#e0c020")));
  b.register("annai", b.box("annai", [1.0, 0.6, 0.1], [-1.8, 1.6, 4], b.mat("#2a5a8a")));
  b.register("jihanki2", b.box("jihanki2", [0.7, 1.8, 0.6], [1.6, 0.9, 8], b.mat("#a03030")));
  b.register("kaidan", b.box("kaidan", [2.0, 0.5, 1.0], [0, 0.25, 12.5], b.mat("#8a8a88")));
  b.sign("tb-s", ["通路", "点字ブロックに沿ってお進みください"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#c8a020", fg: "#202020" });
  b.lamp("tb", [0, 2.4, 4.2], "#e8f0d8", 0.09, 6, true);
  b.lamp("tb", [0, 2.4, 9.799999999999999], "#e8f0d8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hakujo", [1.0, 0, 10.4], { ...fig, cloth: "#e0e0e0", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hakujo2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
