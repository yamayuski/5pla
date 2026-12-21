import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 博物館の収蔵庫（x=-3〜3, z=0〜13）。熊の剥製 kuma, 標本ケース case, 台帳 daicho, 骨格標本 hone, 収蔵庫の扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#706c60");
  const wall = b.mat("#807c70");
  const ceil = b.mat("#2c2a24");
  b.room("hm", [0, 0, 6.5], 6, 13, 3, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010100"), { locked: true, interactive: false });
  b.register("kuma", b.box("kuma", [0.9, 1.8, 0.9], [-2.2, 0.9, 3], b.mat("#503820")));
  b.register("case", b.box("case", [1.4, 1.0, 0.6], [2.2, 0.5, 5], b.mat("#a0b0b0")));
  b.register("daicho", b.box("daicho", [0.5, 0.9, 0.4], [-1.6, 0.45, 8], b.mat("#604830")));
  b.register("hone", b.box("hone", [0.6, 2.0, 1.4], [2.1, 1.0, 10], b.mat("#e0dcc8")));
  b.sign("hm-s", ["収蔵庫", "標本は　動かさないこと"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#302c20", fg: "#f0ecd0" });
  b.lamp("hm", [0, 2.8, 3.9], "#e8e4c8", 0.09, 6, true);
  b.lamp("hm", [0, 2.8, 9.1], "#e8e4c8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hm-hito", [0.0, 0, 11.4], { ...fig, cloth: "#050504", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hm-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
