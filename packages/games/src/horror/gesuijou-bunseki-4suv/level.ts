import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 下水処理場の水質検査室（x=-3〜3, z=0〜10）。試験管ラック shiken、顕微鏡 kenbikyou2、流量計 ryuuryou、サンプリングポンプ pump3、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#58604c");
  const wall = b.mat("#707860");
  const ceil = b.mat("#404832");
  b.room("gb", [0, 0, 5.0], 6, 10, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#14180c"), { locked: true, interactive: false });
  b.register("shiken", b.box("shiken", [1.4, 0.4, 0.3], [-2.3, 1.1, 4], b.mat("#a8b8a0")));
  b.register("kenbikyou2", b.box("kenbikyou2", [0.3, 0.5, 0.3], [0.6, 1.1, 3.5], b.mat("#303030")));
  b.register("ryuuryou", b.box("ryuuryou", [0.8, 0.4, 0.2], [2.9, 1.5, 6], b.mat("#c0c0a8")));
  b.register("pump3", b.box("pump3", [0.8, 0.8, 0.8], [1.8, 0.4, 8], b.mat("#587030")));
  b.sign("gb-s", ["水質検査室", "手洗い　消毒"], [0.8, 0.4], [0, 2.2, 9.9], Math.PI, { bg: "#e0f0d0", fg: "#304020" });
  b.lamp("gb", [0, 2.5, 3], "#d0e0b8", 0.1, 6, true);
  b.lamp("gb", [0, 2.5, 7], "#c8d8b0", 0.08, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sagyouin", [2.3, 0, 8.6], { ...fig, cloth: "#4a5838", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("mizu-onna", [0, 0, 9.2], { ...fig, cloth: "#304028", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
