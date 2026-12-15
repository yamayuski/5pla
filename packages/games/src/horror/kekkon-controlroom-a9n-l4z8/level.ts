import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 結婚式場の音響ブース（x=-2.5〜2.5, z=0〜10）。ミキサー mixer, ガラス窓 glass, マイク mic, CDラック rack, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#3a3036");
  const wall = b.mat("#4a4046");
  const ceil = b.mat("#1a1418");
  b.room("kc", [0, 0, 5.0], 5, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040304"), { locked: true, interactive: false });
  b.register("mixer", b.box("mixer", [1.6, 0.2, 0.6], [0, 0.9, 2.5], b.mat("#202024")));
  b.register("glass", b.box("glass", [2.0, 1.2, 0.05], [0, 1.5, 3.2], b.mat("#a0c0d0")));
  b.register("mic", b.box("mic", [0.1, 1.2, 0.1], [-2.0, 0.6, 5], b.mat("#303030")));
  b.register("rack", b.box("rack", [1.0, 1.6, 0.4], [2.1, 0.8, 7], b.mat("#404044")));
  b.sign("kc-s", ["音響ブース", "披露宴　本日　無人"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#403038", fg: "#ffe0f0" });
  b.lamp("kc", [0, 2.4, 3.0], "#ffd0e0", 0.09, 6, true);
  b.lamp("kc", [0, 2.4, 7.0], "#ffd0e0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kc-hito", [0.0, 0, 8.8], { ...fig, cloth: "#080608", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kc-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
