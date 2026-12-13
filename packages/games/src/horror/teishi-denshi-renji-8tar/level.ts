import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 工場の休憩室（x=-3〜3, z=0〜11）。電子レンジ renji, 冷蔵庫 reizouko, 自販機 jihanki, 掲示板 keiji, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a6a60");
  const wall = b.mat("#7a7a70");
  const ceil = b.mat("#26261e");
  b.room("dr", [0, 0, 5.5], 6, 11, 2.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080806"), { locked: true, interactive: false });
  b.register("renji", b.box("renji", [0.7, 0.4, 0.5], [-2.3, 1.0, 3], b.mat("#d0d0d0")));
  b.register("reizouko", b.box("reizouko", [0.7, 1.6, 0.6], [2.6, 0.8, 5], b.mat("#c8c8c0")));
  b.register("jihanki", b.box("jihanki", [0.8, 1.8, 0.7], [-2.5, 0.9, 8], b.mat("#3060a0")));
  b.register("keiji", b.box("keiji", [0.7, 0.5, 0.04], [2.9, 1.5, 9.5], b.mat("#d8d0b0")));
  b.sign("dr-s", ["休憩室", "休憩室　夜勤　仮眠可"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#484840", fg: "#fffff0" });
  b.lamp("dr", [0, 2.3, 3.3], "#fff8d0", 0.09, 6, true);
  b.lamp("dr", [0, 2.3, 7.699999999999999], "#fff8d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("denshi-kage", [1.6, 0, 9.6], { ...fig, cloth: "#0c0c08", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("denshi-kage2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
