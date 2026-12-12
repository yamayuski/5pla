import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 清掃工場のクレーン操作室（x=-3〜3, z=0〜11）。操作盤 sousa, 監視モニター monita, 日報 nippou, 消火器 shouka, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#506058");
  const wall = b.mat("#6a7a70");
  const ceil = b.mat("#243028");
  b.room("gc", [0, 0, 5.5], 6, 11, 2.9, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.9, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060a08"), { locked: true, interactive: false });
  b.register("sousa", b.box("sousa", [1.4, 0.9, 0.7], [-1.8, 0.45, 3], b.mat("#404848")));
  b.register("monita", b.box("monita", [0.9, 0.6, 0.1], [2.8, 1.6, 4.5], b.mat("#101820")));
  b.register("nippou", b.box("nippou", [0.4, 0.05, 0.3], [-2.5, 0.95, 7], b.mat("#d8d0b0")));
  b.register("shouka", b.box("shouka", [0.3, 0.7, 0.3], [2.6, 0.35, 9], b.mat("#c03030")));
  b.sign("gc-s", ["クレーン室", "ピット残量　六十パーセント"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#304840", fg: "#e0ffe8" });
  b.lamp("gc", [0, 2.6999999999999997, 3.3], "#c0f0d0", 0.09, 6, true);
  b.lamp("gc", [0, 2.6999999999999997, 7.699999999999999], "#c0f0d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("gomi-hito", [1.6, 0, 8.6], { ...fig, cloth: "#383028", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("gomi-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
