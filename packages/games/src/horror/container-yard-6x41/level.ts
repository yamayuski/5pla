import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** コンテナヤード詰所（x=-3〜3, z=0〜12）。コンテナ conte, 検数表 kensu, 無線 musen3, ヘルメット棚 herumetto, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#506068");
  const wall = b.mat("#708088");
  const ceil = b.mat("#303c44");
  b.room("cy", [0, 0, 6.0], 6, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080c10"), { locked: true, interactive: false });
  b.register("conte", b.box("conte", [2.4, 2.4, 1.2], [-1.2, 1.2, 5], b.mat("#a04030")));
  b.register("kensu", b.box("kensu", [0.4, 0.05, 0.3], [2.4, 0.95, 4], b.mat("#e0e0d0")));
  b.register("musen3", b.box("musen3", [0.4, 0.3, 0.3], [2.5, 1.0, 8], b.mat("#304048")));
  b.register("herumetto", b.box("herumetto", [0.5, 1.0, 0.3], [-2.7, 0.8, 9], b.mat("#c0c020")));
  b.sign("cy-s", ["詰所", "夜間検数　船待ち"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#2a5a7a", fg: "#ffffff" });
  b.lamp("cy", [0, 2.8, 3.5999999999999996], "#d0e8f0", 0.09, 6, true);
  b.lamp("cy", [0, 2.8, 8.399999999999999], "#d0e8f0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kyakusen", [1.6, 0, 9.2], { ...fig, cloth: "#283038", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kyakusen2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
