import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 水位観測所（x=-2.5〜2.5, z=0〜10）。水位計 suii, 雨量計 uryou、警報サイレン keihou、窓 mado12、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#505850");
  const wall = b.mat("#707868");
  const ceil = b.mat("#40463c");
  b.room("kk3", [0, 0, 5.0], 5, 10, 2.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#14180f"), { locked: true, interactive: false });
  b.register("suii", b.box("suii", [0.6, 1.2, 0.3], [-2.2, 0.8, 4], b.mat("#808880")));
  b.register("uryou", b.box("uryou", [0.4, 0.4, 0.3], [2.2, 1.1, 4.5], b.mat("#a8a090")));
  b.register("keihou", b.box("keihou", [0.5, 0.5, 0.3], [2.3, 1.8, 7], b.mat("#c03010")));
  b.register("mado12", b.box("mado12", [2.0, 1.0, 0.05], [0, 1.5, 9.85], b.mat("#203040")));
  b.sign("kk3-s", ["水位観測所", "危険水位　5.0m"], [0.8, 0.4], [0, 2.2, 9.9], Math.PI, { bg: "#204878", fg: "#ffffff" });
  b.lamp("kk3", [0, 2.3, 3], "#d0d8c8", 0.1, 5, true);
  b.lamp("kk3", [0, 2.3, 7], "#c8d0c0", 0.08, 5, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("zuburnure", [1.7, 0, 8.6], { ...fig, cloth: "#303c40", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("zuburnure2", [0, 0, 9.2], { ...fig, cloth: "#0c1418", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
