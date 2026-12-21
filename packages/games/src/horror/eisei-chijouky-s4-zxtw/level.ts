import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 衛星地上局の制御室と通路（x=-2〜2, z=0〜11）。受信機 jushin, モニターラック rakku, 記録紙 kiroku, 非常電源 dengen, 屋外への扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#7a8088");
  const wall = b.mat("#505860");
  const ceil = b.mat("#98a0a8");
  b.room("eg", [0, 0, 5.5], 4, 11, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020304"), { locked: true, interactive: false });
  b.register("jushin", b.box("jushin", [0.8, 1.2, 0.6], [-1.5, 0.6, 3], b.mat("#303840")));
  b.register("rakku", b.box("rakku", [0.6, 1.8, 0.6], [1.5, 0.9, 5], b.mat("#404850")));
  b.register("kiroku", b.box("kiroku", [0.6, 0.9, 0.4], [-1.6, 0.45, 7], b.mat("#e0e0d0")));
  b.register("dengen", b.box("dengen", [0.8, 0.8, 0.8], [1.4, 0.4, 9], b.mat("#806020")));
  b.sign("eg-s", ["制御室", "アンテナ　駆動中　送信周期　三十秒"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#206040", fg: "#e0fff0" });
  b.lamp("eg", [0, 2.5999999999999996, 3.3], "#a0ffd0", 0.09, 6, true);
  b.lamp("eg", [0, 2.5999999999999996, 7.699999999999999], "#a0ffd0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("eg-hito", [0.0, 0, 9.6], { ...fig, cloth: "#080a0c", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("eg-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
