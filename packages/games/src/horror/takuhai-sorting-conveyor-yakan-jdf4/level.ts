import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 郊外の物流センター仕分けフロア（x=-3〜3, z=0〜15）。コンベア belt, 荷札 nifuda, スキャナ scanner, 台車 daisha, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a5e60");
  const wall = b.mat("#6a6e70");
  const ceil = b.mat("#1e2224");
  b.room("tk", [0, 0, 7.5], 6, 15, 5.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 5.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060808"), { locked: true, interactive: false });
  b.register("belt", b.box("belt", [1.2, 0.5, 6.0], [-1.6, 0.25, 6], b.mat("#404448")));
  b.register("nifuda", b.box("nifuda", [0.3, 0.2, 0.02], [2.9, 1.4, 5], b.mat("#f0f0e0")));
  b.register("scanner", b.box("scanner", [0.15, 0.2, 0.1], [2.4, 1.0, 9.5], b.mat("#303030")));
  b.register("daisha", b.box("daisha", [0.8, 0.3, 1.2], [-2.2, 0.15, 11.5], b.mat("#808880")));
  b.sign("tk-s", ["仕分けフロア", "本日の取扱　五万個"], [0.9, 0.45], [0, 2.3, 14.9], Math.PI, { bg: "#2c3234", fg: "#e8f8ff" });
  b.lamp("tk", [0, 4.8, 4.5], "#f0f8ff", 0.09, 6, true);
  b.lamp("tk", [0, 4.8, 10.5], "#f0f8ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("takuhai-hito", [1.7, 0, 12.2], { ...fig, cloth: "#0c1012", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("takuhai-hito2", [0, 0, 14.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
