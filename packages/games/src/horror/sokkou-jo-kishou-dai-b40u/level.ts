import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 山頂の測候所（x=-3〜3, z=0〜11）。風速計 fusoku, 記録紙 kiroku, 温度計 ondo, 百葉箱 hyakuyo, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a6468");
  const wall = b.mat("#6a7478");
  const ceil = b.mat("#222a2e");
  b.room("sk", [0, 0, 5.5], 6, 11, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060a0c"), { locked: true, interactive: false });
  b.register("fusoku", b.box("fusoku", [0.3, 0.8, 0.3], [-2.3, 0.4, 3], b.mat("#9098a0")));
  b.register("kiroku", b.box("kiroku", [0.7, 0.05, 0.5], [2.2, 0.95, 4.8], b.mat("#e8e4d0")));
  b.register("ondo", b.box("ondo", [0.1, 0.6, 0.1], [-2.5, 1.2, 7], b.mat("#d04040")));
  b.register("hyakuyo", b.box("hyakuyo", [0.8, 0.8, 0.6], [2.3, 0.4, 9], b.mat("#f0f0f0")));
  b.sign("sk-s", ["測候所", "定時観測　二十一時"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#2c383c", fg: "#e8f4f8" });
  b.lamp("sk", [0, 2.5999999999999996, 3.3], "#d0e0e8", 0.09, 6, true);
  b.lamp("sk", [0, 2.5999999999999996, 7.699999999999999], "#d0e0e8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kishou-hito", [1.6, 0, 8.2], { ...fig, cloth: "#12181c", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kishou-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
