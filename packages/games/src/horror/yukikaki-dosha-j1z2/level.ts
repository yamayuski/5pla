import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 除雪基地の詰所（x=-3.5〜3.5, z=0〜11）。ストーブ stove、無線機 radio、窓 window、勤務表 shiftboard、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a4a3a");
  const wall = b.mat("#8a7a62");
  const ceil = b.mat("#6a5a48");
  b.room("hut", [0, 0, 5.5], 7, 11, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 7, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#2a3a4a"), { locked: true, interactive: false });
  b.register("stove", b.cylinder("stove", 0.35, 0.9, [-2.8, 0.45, 3], b.mat("#303030")));
  b.register("radio", b.box("radio", [0.5, 0.3, 0.3], [2.8, 1.0, 4], b.mat("#404840")));
  b.register("window", b.box("window", [1.6, 1.0, 0.05], [0, 1.5, 10.9], b.mat("#a0b0c0")));
  b.register("shiftboard", b.box("shiftboard", [1.0, 0.7, 0.05], [-3.45, 1.7, 8], b.mat("#d8d0b0")));
  b.sign("temp", ["外気温", "－２８℃"], [0.8, 0.4], [3.45, 2.0, 8], -Math.PI / 2, { bg: "#101820", fg: "#a0e0ff" });
  b.lamp("hut", [0, 2.5, 4], "#ffd8a0", 0.25, 8, true);
  b.lamp("hut", [0, 2.5, 8], "#ffc890", 0.2, 8, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("driver", [2.5, 0, 9], { ...fig, cloth: "#604830", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("snow", [0, 0, 10.2], { ...fig, cloth: "#d8e0e8", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
