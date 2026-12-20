import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 選別工場のライン室（x=-3〜3, z=0〜12）。ベルト belt, 選別台 sendai, コンテナ conte, 非常停止 teishi, 搬出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a9088");
  const wall = b.mat("#585e58");
  const ceil = b.mat("#060808");
  b.room("rc", [0, 0, 6.0], 6, 12, 3.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#000202"), { locked: true, interactive: false });
  b.register("belt", b.box("belt", [1.0, 0.6, 5.0], [0.0, 0.3, 4.0], b.mat("#303030")));
  b.register("sendai", b.box("sendai", [1.4, 0.9, 0.8], [-2.2, 0.45, 2.2], b.mat("#708070")));
  b.register("conte", b.box("conte", [1.4, 1.2, 1.4], [2.2, 0.6, 7.0], b.mat("#406080")));
  b.register("teishi", b.box("teishi", [0.3, 0.3, 0.2], [-2.6, 1.2, 8.6], b.mat("#d02020")));
  b.sign("rc-s", ["選別室", "異物　混入　注意"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#060808", fg: "#d8e8d0" });
  b.lamp("rc", [0, 3.4, 3.5999999999999996], "#d8e8d0", 0.09, 6, true);
  b.lamp("rc", [0, 3.4, 8.399999999999999], "#d8e8d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("rc-hito", [0.0, 0, 10.4], { ...fig, cloth: "#020202", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("rc-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
