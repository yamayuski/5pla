import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 水位観測所（x=-3〜3, z=0〜11）。水位計 suii, 無線機 musen, 水位記録 kiroku, 雨具 amagu, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#58626a");
  const wall = b.mat("#78828a");
  const ceil = b.mat("#383e44");
  b.room("sk2", [0, 0, 5.5], 6, 11, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0c1014"), { locked: true, interactive: false });
  b.register("suii", b.box("suii", [0.6, 1.2, 0.3], [-2.6, 1.0, 4], b.mat("#6a7a80")));
  b.register("musen", b.box("musen", [0.6, 0.4, 0.4], [2.4, 0.95, 4], b.mat("#404848")));
  b.register("kiroku", b.box("kiroku", [0.5, 0.05, 0.4], [2.4, 0.95, 7], b.mat("#e0dcc8")));
  b.register("amagu", b.box("amagu", [0.4, 1.4, 0.3], [-2.8, 1.0, 8], b.mat("#d0a020")));
  b.sign("sk2-s", ["観測所", "氾濫危険水位　まであと一メートル"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#2a5a7a", fg: "#ffffff" });
  b.lamp("sk2", [0, 2.5999999999999996, 3.3], "#c8e0f0", 0.09, 6, true);
  b.lamp("sk2", [0, 2.5999999999999996, 7.699999999999999], "#c8e0f0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("zubunure", [1.6, 0, 9.0], { ...fig, cloth: "#283038", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("zubunure2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
