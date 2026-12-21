import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 下水処理場の沈砂池（x=-5〜5, z=0〜18）。沈砂池 chinsa, 格子 koushi, 水位計 suii2, ポンプ小屋 pump, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a5048");
  const wall = b.mat("#5a6058");
  const ceil = b.mat("#1a2018");
  b.room("cs", [0, 0, 9.0], 10, 18, 5.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 10, 5.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#000100"), { locked: true, interactive: false });
  b.register("chinsa", b.box("chinsa", [6.0, 0.2, 4.0], [0, 0.1, 8], b.mat("#304030")));
  b.register("koushi", b.box("koushi", [5.0, 1.2, 0.1], [0, 0.6, 10.2], b.mat("#606860")));
  b.register("suii2", b.box("suii2", [0.3, 1.2, 0.3], [-4, 0.6, 5], b.mat("#d0d0b0")));
  b.register("pump", b.box("pump", [1.8, 2.0, 1.6], [4, 1.0, 14], b.mat("#607060")));
  b.sign("cs-s", ["処理場", "転落注意　単独作業　禁止"], [0.9, 0.45], [0, 2.3, 17.9], Math.PI, { bg: "#c0a020", fg: "#201800" });
  b.lamp("cs", [0, 4.8, 5.3999999999999995], "#a0c0a0", 0.09, 6, true);
  b.lamp("cs", [0, 4.8, 12.6], "#a0c0a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("cs-hito", [0.0, 0, 16.4], { ...fig, cloth: "#04060a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("cs-hito2", [0, 0, 17.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
