import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 葬儀社の棺展示室（x=-3〜3, z=0〜11）。棺 hitsugi、搬出表 hanshutsu、花輪 hanawa、事務机 jimu、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#585048");
  const wall = b.mat("#787068");
  const ceil = b.mat("#403830");
  b.room("sg", [0, 0, 5.5], 6, 11, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#181410"), { locked: true, interactive: false });
  b.register("hitsugi", b.box("hitsugi", [0.7, 0.6, 2.0], [-2.2, 0.3, 5], b.mat("#704830")));
  b.register("hanshutsu", b.box("hanshutsu", [0.5, 0.04, 0.4], [2.2, 0.95, 3], b.mat("#e8e0c8")));
  b.register("hanawa", b.box("hanawa", [0.8, 1.6, 0.3], [2.4, 0.8, 7], b.mat("#e8e8e0")));
  b.register("jimu", b.box("jimu", [1.4, 0.8, 0.7], [-2.0, 0.4, 8.5], b.mat("#908070")));
  b.sign("sg-s", ["展示室", "ご用命は　二十四時間"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#202020", fg: "#d0c8a0" });
  b.lamp("sg", [0, 2.5999999999999996, 3.3], "#e0d8c8", 0.09, 6, true);
  b.lamp("sg", [0, 2.5999999999999996, 7.699999999999999], "#e0d8c8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ichiin", [1.6, 0, 8.8], { ...fig, cloth: "#181818", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ichiin2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
