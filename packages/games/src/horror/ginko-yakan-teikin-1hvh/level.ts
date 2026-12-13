import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 支店裏の夜間金庫室（x=-3〜3, z=0〜11）。投入口 tounyuu, 入金袋 fukuro, 計数機 keisuu, 台帳 daichou, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4e5450");
  const wall = b.mat("#5e6460");
  const ceil = b.mat("#202422");
  b.room("gy", [0, 0, 5.5], 6, 11, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060808"), { locked: true, interactive: false });
  b.register("tounyuu", b.box("tounyuu", [0.5, 0.6, 0.3], [-2.7, 1.2, 3], b.mat("#808880")));
  b.register("fukuro", b.box("fukuro", [0.5, 0.3, 0.4], [2.5, 0.9, 4.8], b.mat("#c0b080")));
  b.register("keisuu", b.box("keisuu", [0.7, 0.5, 0.5], [-2.3, 0.9, 7.5], b.mat("#707870")));
  b.register("daichou", b.box("daichou", [0.4, 0.05, 0.3], [2.4, 0.95, 9], b.mat("#d8d0b8")));
  b.sign("gy-s", ["金庫室", "夜間金庫　本日分"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#2c3430", fg: "#e8fff0" });
  b.lamp("gy", [0, 2.4, 3.3], "#d8f0e0", 0.09, 6, true);
  b.lamp("gy", [0, 2.4, 7.699999999999999], "#d8f0e0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ginko-kage", [-1.6, 0, 8.8], { ...fig, cloth: "#0c100e", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ginko-kage2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
