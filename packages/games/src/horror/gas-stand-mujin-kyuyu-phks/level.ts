import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 国道沿いの無人スタンドの事務室（x=-3〜3, z=0〜11）。給油機 kyuyuki, 精算機 seisan, 防犯モニター monitor, 灯油缶 touyu, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a6258");
  const wall = b.mat("#6a7268");
  const ceil = b.mat("#242a24");
  b.room("gs", [0, 0, 5.5], 6, 11, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060806"), { locked: true, interactive: false });
  b.register("kyuyuki", b.box("kyuyuki", [0.6, 1.4, 0.4], [-2.5, 0.7, 3], b.mat("#c03028")));
  b.register("seisan", b.box("seisan", [0.6, 1.2, 0.4], [2.6, 0.6, 5], b.mat("#a0a8a0")));
  b.register("monitor", b.box("monitor", [0.7, 0.5, 0.1], [-2.8, 1.5, 7.5], b.mat("#202820")));
  b.register("touyu", b.box("touyu", [0.4, 0.5, 0.3], [2.5, 0.25, 9], b.mat("#d03020")));
  b.sign("gs-s", ["事務室", "給油　セルフ　二十四時間"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#2c3a2c", fg: "#e8ffe8" });
  b.lamp("gs", [0, 2.4, 3.3], "#e0f8e0", 0.09, 6, true);
  b.lamp("gs", [0, 2.4, 7.699999999999999], "#e0f8e0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("gas-kage", [1.6, 0, 8.6], { ...fig, cloth: "#101410", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("gas-kage2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
