import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 天文台の観測ドーム（x=-3〜3, z=0〜10）。望遠鏡 boenkyo、観測記録 kansoku、ドームのスリット slit、星図 seizu、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#202838");
  const wall = b.mat("#303c50");
  const ceil = b.mat("#141a28");
  b.room("dt", [0, 0, 5.0], 6, 10, 4.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 4.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#04060c"), { locked: true, interactive: false });
  b.register("boenkyo", b.box("boenkyo", [0.8, 2.4, 2.0], [0, 1.2, 5], b.mat("#404858")));
  b.register("kansoku", b.box("kansoku", [0.4, 0.04, 0.3], [-2.4, 1.0, 3], b.mat("#e0e0d0")));
  b.register("slit", b.box("slit", [0.8, 0.1, 3.0], [0, 3.8, 5], b.mat("#101830")));
  b.register("seizu", b.box("seizu", [1.0, 0.8, 0.04], [2.9, 1.8, 6], b.mat("#304060")));
  b.sign("dt-s", ["観測ドーム", "観測中　灯りを消すこと"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#4060a0", fg: "#ffffff" });
  b.lamp("dt", [0, 3.8, 3.0], "#a0c0ff", 0.09, 6, true);
  b.lamp("dt", [0, 3.8, 7.0], "#a0c0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kansokusha", [-1.6, 0, 8.2], { ...fig, cloth: "#101828", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kansokusha2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
