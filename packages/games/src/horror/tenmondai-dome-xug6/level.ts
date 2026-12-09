import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 天文台のドーム内（x=-4〜4, z=0〜11）。望遠鏡 scope、星図 chart、スリット操作盤 control、観測ノート notebook、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#282830");
  const wall = b.mat("#3a3a46");
  const ceil = b.mat("#18181e");
  b.room("dome", [0, 0, 5.5], 8, 11, 4.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 8, 4.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#303040"), { locked: true, interactive: false });
  b.register("scope", b.cylinder("scope", 0.3, 2.8, [0, 1.4, 6], b.mat("#e0e0e8")));
  b.register("chart", b.box("chart", [1.4, 1.0, 0.05], [-3.9, 1.8, 4], b.mat("#101830")));
  b.register("control", b.box("control", [0.5, 1.0, 0.4], [3.4, 0.5, 3], b.mat("#606870")));
  b.register("notebook", b.box("notebook", [0.4, 0.05, 0.3], [-3.4, 0.9, 8.5], b.mat("#d0c8a8")));
  b.sign("slit", ["スリット", "開放中"], [0.9, 0.4], [3.95, 2.0, 7], -Math.PI / 2, { bg: "#101828", fg: "#80c0ff", glow: 0.6 });
  b.lamp("dome", [0, 3.5, 3], "#a0b0ff", 0.18, 8, true);
  b.lamp("dome", [0, 3.5, 8], "#8090e0", 0.15, 8, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("viewer", [-2.5, 0, 9.5], { ...fig, cloth: "#303850", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("star", [2, 0, 10], { ...fig, cloth: "#080808", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
