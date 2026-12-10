import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 大学の温室（x=-3.5〜3.5, z=0〜12）。鉢の台帳 hachi, 蛇口 jaguchi, 温度計 ondokei, 大きな鉢 ookii, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#305028");
  const wall = b.mat("#608858");
  const ceil = b.mat("#486c40");
  b.room("ko", [0, 0, 6.0], 7, 12, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 7, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#182810"), { locked: true, interactive: false });
  b.register("hachi", b.box("hachi", [0.5, 0.05, 0.4], [-2.8, 0.9, 3.5], b.mat("#e8e8d0")));
  b.register("jaguchi", b.cylinder("jaguchi", 0.06, 0.4, [3.2, 0.9, 5], b.mat("#c0c0c0")));
  b.register("ondokei", b.box("ondokei", [0.2, 0.5, 0.05], [3.4, 1.8, 7], b.mat("#e0e0d8")));
  b.register("ookii", b.cylinder("ookii", 0.6, 1.4, [-2.2, 0.7, 8], b.mat("#8a5a3a")));
  b.sign("ko-s", ["水やり　二十一時", "戸は　閉めること"], [0.9, 0.5], [0, 2.4, 11.9], Math.PI, { bg: "#d0e8c0", fg: "#203818" });
  b.lamp("ko", [0, 2.8, 4], "#c8f0b8", 0.14, 7, true);
  b.lamp("ko", [0, 2.8, 9], "#c0e8b0", 0.12, 7, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ue", [2.2, 0, 8.5], { ...fig, cloth: "#203818", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("tsuta", [0, 0, 10.8], { ...fig, cloth: "#142010", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
