import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** カラオケボックスの五号室（x=-2〜2, z=0〜9）。モニター kmon、リモコン remocon、マイク mic5、ソファ sofa5、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#402050");
  const wall = b.mat("#603878");
  const ceil = b.mat("#301840");
  b.room("kr", [0, 0, 4.5], 4, 9, 2.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#120818"), { locked: true, interactive: false });
  b.register("kmon", b.box("kmon", [1.6, 0.9, 0.1], [0, 1.5, 8.85], b.mat("#101830")));
  b.register("remocon", b.box("remocon", [0.2, 0.04, 0.12], [0.6, 0.8, 4], b.mat("#202020")));
  b.register("mic5", b.cylinder("mic5", 0.04, 0.25, [-0.6, 0.9, 4], b.mat("#303030")));
  b.register("sofa5", b.box("sofa5", [2.8, 0.5, 0.7], [0, 0.25, 5.5], b.mat("#702040")));
  b.sign("kr-s", ["5号室", "延長中"], [0.6, 0.3], [-1.2, 2.0, 8.9], Math.PI, { bg: "#c01880", fg: "#fff0f8" });
  b.lamp("kr", [0, 2.2, 3], "#ff60c0", 0.1, 5, true);
  b.lamp("kr", [0, 2.2, 6.5], "#6080ff", 0.08, 5, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("utau", [-1.4, 0, 7.4], { ...fig, cloth: "#201020", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("utau2", [0, 0, 8.2], { ...fig, cloth: "#080408", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
