import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 総務のシュレッダー室（x=-2.5〜2.5, z=0〜8）。シュレッダー shred（register）、書類箱 box（register）、
 * 受け皿の紙片 scraps、貼り紙 memo、出口 exit-door。人影 clerk は書棚の陰、standing は奥の壁際。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a8a88");
  const wall = b.mat("#d8dad4");
  const ceil = b.mat("#e8eae4");
  b.room("room", [0, 0, 4], 5, 8, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#5a6a7a"), { locked: true, interactive: false });
  b.register("shred", b.box("shred", [0.8, 1.0, 0.6], [1.2, 0.5, 6.8], b.mat("#3a3a40")));
  b.register("box", b.box("box", [1.0, 0.7, 0.6], [-1.4, 0.35, 6.8], b.mat("#c8b890")));
  b.box("scraps", [0.5, 0.05, 0.4], [1.2, 0.03, 6.2], b.mat("#f4f4f0"), { collide: false });
  b.sign("memo", ["機密書類は必ず裁断", "ここで見たことは他言無用"], [1.2, 0.5], [-2.45, 1.6, 4], Math.PI / 2, { bg: "#f4f0d8", fg: "#222" });
  b.sign("count", ["本日の裁断　０枚"], [0.9, 0.3], [0, 2.2, 7.9], Math.PI, { bg: "#101010", fg: "#ff9a3c", glow: 0.8 });
  b.lamp("room", [0, 2.4, 3], "#f0f4f0", 0.5, 7, true);
  b.lamp("room", [0, 2.4, 6.5], "#f0f4f0", 0.5, 7, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("clerk", [-0.3, 0, 7.4], { ...fig, cloth: "#404048" }, false).rotation.y = Math.PI;
  b.figure("standing", [2.1, 0, 7.4], { ...fig, cloth: "#202020", longHair: true }, false).rotation.y = Math.PI;
  return {};
};
