import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 動物園の鳥舎（x=-3〜3, z=0〜11）。大きな鳥籠 torikago2、餌台 esadai、飼育日誌 nisshi3、止まり木 tomarigi、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#3c4c38");
  const wall = b.mat("#5c6c54");
  const ceil = b.mat("#283420");
  b.room("dt", [0, 0, 5.5], 6, 11, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0c1408"), { locked: true, interactive: false });
  b.register("torikago2", b.box("torikago2", [2.0, 2.0, 1.4], [-1.8, 1.0, 5], b.mat("#909878")));
  b.register("esadai", b.box("esadai", [1.0, 0.8, 0.6], [2.2, 0.4, 3], b.mat("#a08860")));
  b.register("nisshi3", b.box("nisshi3", [0.5, 0.04, 0.4], [2.2, 0.95, 6.5], b.mat("#e8e0c8")));
  b.register("tomarigi", b.box("tomarigi", [3.0, 0.1, 0.1], [0, 2.0, 9], b.mat("#5a4030")));
  b.sign("dt-s", ["鳥舎", "夜間は　静かに"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#408040", fg: "#ffffff" });
  b.lamp("dt", [0, 3.1999999999999997, 3.3], "#d0e8b8", 0.09, 6, true);
  b.lamp("dt", [0, 3.1999999999999997, 7.699999999999999], "#d0e8b8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("keeper", [1.8, 0, 9.6], { ...fig, cloth: "#406040", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("keeper2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
