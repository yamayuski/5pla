import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 港の検疫所隔離室（x=-3〜3, z=0〜10）。健康カード箱 card9、体温計測器 ondo、消毒台 shodoku、仕切りカーテン curtain、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#78807c");
  const wall = b.mat("#a4aca8");
  const ceil = b.mat("#606864");
  b.room("ks", [0, 0, 5.0], 6, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#202824"), { locked: true, interactive: false });
  b.register("card9", b.box("card9", [0.6, 0.3, 0.4], [-2.2, 0.9, 3], b.mat("#e0e0d8")));
  b.register("ondo", b.box("ondo", [0.3, 1.5, 0.3], [2.3, 0.75, 4.5], b.mat("#d0d0d0")));
  b.register("shodoku", b.box("shodoku", [0.8, 1.0, 0.5], [-2.4, 0.5, 6.5], b.mat("#80a0b0")));
  b.register("curtain", b.box("curtain", [3.0, 2.0, 0.05], [0, 1.0, 9.5], b.mat("#c8d8d0")));
  b.sign("ks-s", ["検疫所", "隔離室　立入禁止"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#d03030", fg: "#ffffff" });
  b.lamp("ks", [0, 2.4, 3.0], "#d8f0e8", 0.09, 6, true);
  b.lamp("ks", [0, 2.4, 7.0], "#d8f0e8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("joukyaku", [1.8, 0, 8.6], { ...fig, cloth: "#a0a8a0", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("joukyaku2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
