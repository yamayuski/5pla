import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 地下コンコースのロッカー室（x=-2.5〜2.5, z=0〜13）。ロッカー列 locker, 精算機 seisan, 忘れ物の傘 kasa, 案内板 annai, 出口の扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#58606a");
  const wall = b.mat("#68707a");
  const ceil = b.mat("#282c32");
  b.room("lc", [0, 0, 6.5], 5, 13, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010102"), { locked: true, interactive: false });
  b.register("locker", b.box("locker", [0.4, 2.0, 3.0], [-2.3, 1.0, 4], b.mat("#708090")));
  b.register("seisan", b.box("seisan", [0.5, 1.2, 0.4], [2.0, 0.6, 3], b.mat("#505860")));
  b.register("kasa", b.box("kasa", [0.1, 0.9, 0.1], [1.9, 0.45, 8], b.mat("#202020")));
  b.register("annai", b.box("annai", [0.1, 0.6, 1.0], [-2.4, 1.8, 9], b.mat("#306040")));
  b.sign("lc-s", ["ロッカー室", "二百番台は　開けないでください"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#202830", fg: "#e0f0f8" });
  b.lamp("lc", [0, 2.5999999999999996, 3.9], "#d8e8f0", 0.09, 6, true);
  b.lamp("lc", [0, 2.5999999999999996, 9.1], "#d8e8f0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("lc-hito", [0.0, 0, 11.6], { ...fig, cloth: "#040506", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("lc-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
