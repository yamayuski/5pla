import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 市街地の長い地下歩道（x=-2〜2, z=0〜13）。点字ブロック block, 路線案内 annai, 自販機 jihanki, 非常電話 denwa, 地上階段 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a8a82");
  const wall = b.mat("#6a6a62");
  const ceil = b.mat("#222220");
  b.room("tj", [0, 0, 6.5], 4, 13, 2.7, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.7, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020202"), { locked: true, interactive: false });
  b.register("block", b.box("block", [0.5, 0.05, 3.0], [0.0, 0.03, 3.2], b.mat("#e8c820")));
  b.register("annai", b.box("annai", [1.0, 0.7, 0.1], [-1.9, 1.6, 5.4], b.mat("#2060a0")));
  b.register("jihanki", b.box("jihanki", [0.8, 1.8, 0.7], [1.5, 0.9, 7.4], b.mat("#c03030")));
  b.register("denwa", b.box("denwa", [0.4, 0.6, 0.3], [-1.8, 1.2, 9.6], b.mat("#d8d0a0")));
  b.sign("tj-s", ["地下歩道", "地上出口　まっすぐ　先　百メートル"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#222220", fg: "#f0f0d0" });
  b.lamp("tj", [0, 2.5, 3.9], "#f0f0d0", 0.09, 6, true);
  b.lamp("tj", [0, 2.5, 9.1], "#f0f0d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("tj-hito", [0.0, 0, 11.4], { ...fig, cloth: "#040404", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("tj-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
