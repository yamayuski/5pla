import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 下水道の点検通路（x=-1.5〜1.5, z=0〜14）。記録板 board、バルブ valve、梯子 ladder、水路の鉄格子 grate、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#383c38");
  const wall = b.mat("#586058");
  const ceil = b.mat("#484c48");
  b.room("gs", [0, 0, 7.0], 3, 14, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 3, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#202420"), { locked: true, interactive: false });
  b.register("board", b.box("board", [0.6, 0.5, 0.05], [-1.45, 1.5, 3], b.mat("#c8c0a0")));
  b.register("valve", b.cylinder("valve", 0.25, 0.3, [1.3, 1.0, 6], b.mat("#a04030")));
  b.register("ladder", b.box("ladder", [0.5, 2.4, 0.1], [0, 1.2, 8.5], b.mat("#707878")));
  b.register("grate", b.box("grate", [1.2, 0.8, 0.05], [0, 0.5, 11], b.mat("#404848")));
  b.sign("pt", ["点検　第七区", "水位　上昇中"], [0.8, 0.4], [0, 2.1, 13.9], Math.PI, { bg: "#101410", fg: "#ffe060" });
  b.lamp("gs", [0, 2.4, 4], "#d8e8c0", 0.2, 6, true);
  b.lamp("gs", [0, 2.4, 10], "#c8d8b0", 0.18, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("worker", [1.0, 0, 8], { ...fig, cloth: "#605840", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("flow", [0, 0, 13.2], { ...fig, cloth: "#303830", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
