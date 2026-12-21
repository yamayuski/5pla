import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 木版画の工房（x=-3〜3, z=0〜11）。彫りかけの版木 hangi, バレン baren, 摺り上がりの山 suri, 彫刻刀 chokutou, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a5040");
  const wall = b.mat("#706450");
  const ceil = b.mat("#28201a");
  b.room("hm", [0, 0, 5.5], 6, 11, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080604"), { locked: true, interactive: false });
  b.register("hangi", b.box("hangi", [1.0, 0.1, 0.8], [-1.6, 0.95, 3.5], b.mat("#a07850")));
  b.register("baren", b.box("baren", [0.2, 0.1, 0.2], [2.5, 0.95, 5], b.mat("#c0a060")));
  b.register("suri", b.box("suri", [0.6, 0.3, 0.5], [-2.4, 0.95, 7.5], b.mat("#e0d8c8")));
  b.register("chokutou", b.box("chokutou", [0.4, 0.03, 0.1], [2.5, 0.95, 9], b.mat("#808080")));
  b.sign("hm-s", ["工房", "版画　摺り　二十枚"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#403828", fg: "#fff0d0" });
  b.lamp("hm", [0, 2.4, 3.3], "#ffe0a8", 0.09, 6, true);
  b.lamp("hm", [0, 2.4, 7.699999999999999], "#ffe0a8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hanga-hito", [1.6, 0, 8.8], { ...fig, cloth: "#e0d8c8", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hanga-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
