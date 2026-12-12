import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 小型機の格納庫（x=-3〜3, z=0〜13）。梱包台 konpou, 予備傘 yobi, 風速計 fuusoku, 搭乗扉 tojo, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#606870");
  const wall = b.mat("#808890");
  const ceil = b.mat("#30363c");
  b.room("sd", [0, 0, 6.5], 6, 13, 4.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 4.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080a0c"), { locked: true, interactive: false });
  b.register("konpou", b.box("konpou", [2.0, 0.9, 1.0], [-1.8, 0.45, 3], b.mat("#505860")));
  b.register("yobi", b.box("yobi", [0.8, 0.6, 0.5], [2.4, 0.3, 4.5], b.mat("#d04020")));
  b.register("fuusoku", b.box("fuusoku", [0.3, 1.0, 0.3], [-2.8, 1.5, 8], b.mat("#c0c0c0")));
  b.register("tojo", b.box("tojo", [1.0, 2.0, 0.2], [2.8, 1.0, 10], b.mat("#304050")));
  b.sign("sd-s", ["格納庫", "検査　予備傘　十二"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#303840", fg: "#e8f4ff" });
  b.lamp("sd", [0, 3.8, 3.9], "#d0e0f0", 0.09, 6, true);
  b.lamp("sd", [0, 3.8, 9.1], "#d0e0f0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("rakka-hito", [1.7, 0, 10.5], { ...fig, cloth: "#202428", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("rakka-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
