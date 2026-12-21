import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 銭湯のボイラー室（x=-3〜3, z=0〜11）。ボイラー boiler, 圧力計 atsuryoku, 薪 maki, 煙突の戸 entotsu, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a5a50");
  const wall = b.mat("#7a6a5c");
  const ceil = b.mat("#2a2018");
  b.room("eb", [0, 0, 5.5], 6, 11, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080604"), { locked: true, interactive: false });
  b.register("boiler", b.box("boiler", [1.4, 1.6, 1.0], [-1.9, 0.8, 3], b.mat("#605850")));
  b.register("atsuryoku", b.box("atsuryoku", [0.25, 0.25, 0.1], [-1.9, 1.9, 2.4], b.mat("#e0d8b8")));
  b.register("maki", b.box("maki", [0.9, 0.5, 0.5], [2.4, 0.25, 6], b.mat("#7a5a3a")));
  b.register("entotsu", b.box("entotsu", [0.7, 1.2, 0.1], [2.9, 0.8, 9], b.mat("#303030")));
  b.sign("eb-s", ["ボイラー室", "最終営業日　お湯は　十一時まで"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#402c20", fg: "#ffe8c8" });
  b.lamp("eb", [0, 2.8, 3.3], "#ff9858", 0.09, 6, true);
  b.lamp("eb", [0, 2.8, 7.699999999999999], "#ff9858", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("boiler-hito", [1.6, 0, 8.4], { ...fig, cloth: "#1c100c", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("boiler-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
