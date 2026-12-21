import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 食品工場の冷凍倉庫（x=-3〜3, z=0〜14）。冷凍ケース case, ハンディ端末 handy, 温度計 ondo, 肉のコンテナ box, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a7880");
  const wall = b.mat("#7a8890");
  const ceil = b.mat("#242c32");
  b.room("rt", [0, 0, 7.0], 6, 14, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060a0e"), { locked: true, interactive: false });
  b.register("case", b.box("case", [1.4, 1.6, 0.8], [-1.8, 0.8, 3.5], b.mat("#d8e8f0")));
  b.register("handy", b.box("handy", [0.15, 0.25, 0.05], [2.7, 1.0, 5.5], b.mat("#404040")));
  b.register("ondo", b.box("ondo", [0.3, 0.2, 0.05], [-2.9, 1.6, 9.5], b.mat("#e0e8f0")));
  b.register("box", b.box("box", [1.0, 0.8, 0.8], [2.2, 0.4, 11], b.mat("#a0b0b8")));
  b.sign("rt-s", ["冷凍庫前室", "庫内　マイナス二十度"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#243038", fg: "#e8f8ff" });
  b.lamp("rt", [0, 3.1999999999999997, 4.2], "#c8e8ff", 0.09, 6, true);
  b.lamp("rt", [0, 3.1999999999999997, 9.799999999999999], "#c8e8ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("reitou-hito", [-1.7, 0, 11.6], { ...fig, cloth: "#0c1418", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("reitou-hito2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
