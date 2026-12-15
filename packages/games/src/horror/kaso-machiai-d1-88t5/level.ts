import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 火葬場の待合室（x=-3〜3, z=0〜13）。湯呑みの卓 yunomi, 時計 tokei, 自販機 jihan, 焼香台 shoko, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a8478");
  const wall = b.mat("#7a7468");
  const ceil = b.mat("#403c34");
  b.room("ks", [0, 0, 6.5], 6, 13, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030302"), { locked: true, interactive: false });
  b.register("yunomi", b.box("yunomi", [1.6, 0.5, 0.8], [-1.8, 0.25, 3], b.mat("#706048")));
  b.register("tokei", b.box("tokei", [0.5, 0.5, 0.06], [0, 2.2, 6.5], b.mat("#d8d0c0")));
  b.register("jihan", b.box("jihan", [0.8, 1.8, 0.7], [2.5, 0.9, 8], b.mat("#a0a8b0")));
  b.register("shoko", b.box("shoko", [0.8, 0.9, 0.5], [-2.4, 0.45, 10], b.mat("#585048")));
  b.sign("ks-s", ["待合室", "お呼び出しまで　お待ちください"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#383430", fg: "#e8e0d0" });
  b.lamp("ks", [0, 2.8, 3.9], "#e8dcc0", 0.09, 6, true);
  b.lamp("ks", [0, 2.8, 9.1], "#e8dcc0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ks-hito", [0.0, 0, 11.4], { ...fig, cloth: "#080806", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ks-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
