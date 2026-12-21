import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 学生寮の舎監室（x=-2.5〜2.5, z=0〜10）。点呼簿 tenko2, 寮の鍵箱 kagi, 内線 naisen, 廊下の窓 madoR, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#585040");
  const wall = b.mat("#8c8068");
  const ceil = b.mat("#6c6450");
  b.room("sr", [0, 0, 5.0], 5, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#2c281c"), { locked: true, interactive: false });
  b.register("tenko2", b.box("tenko2", [0.5, 0.05, 0.4], [-1.8, 0.85, 4], b.mat("#e8e0c8")));
  b.register("kagi", b.box("kagi", [0.6, 0.8, 0.1], [2.45, 1.5, 5], b.mat("#8a6a38")));
  b.register("naisen", b.box("naisen", [0.25, 0.2, 0.2], [1.8, 0.95, 7], b.mat("#202020")));
  b.register("madoR", b.box("madoR", [0.05, 1.0, 1.8], [-2.45, 1.7, 8], b.mat("#101820")));
  b.sign("sr-s", ["点呼　二十二時", "門限　厳守"], [0.8, 0.4], [0, 2.1, 9.9], Math.PI, { bg: "#d8c8a0", fg: "#301810" });
  b.lamp("sr", [0, 2.3, 3], "#f0d8a8", 0.1, 5, true);
  b.lamp("sr", [0, 2.3, 7], "#e8d0a0", 0.08, 5, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ryousei", [-1.8, 0, 8.5], { ...fig, cloth: "#302820", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ryosei2", [0, 0, 9.2], { ...fig, cloth: "#100c08", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
