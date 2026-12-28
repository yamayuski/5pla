import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 夜の立体駐車場の一フロア（x=-3〜3, z=0〜14）。柱 hashira, 精算機 seisan, 車 kuruma, 案内板 annai, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#808890");
  const wall = b.mat("#383c40");
  const ceil = b.mat("#06080c");
  b.room("ch", [0, 0, 7.0], 6, 14, 2.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010101"), { locked: true, interactive: false });
  b.register("hashira", b.box("hashira", [0.5, 2.4, 0.5], [-2.2, 1.2, 4.0], b.mat("#a0a4a8")));
  b.register("seisan", b.box("seisan", [0.6, 1.2, 0.5], [2.5, 0.6, 2.5], b.mat("#506070")));
  b.register("kuruma", b.box("kuruma", [1.8, 1.2, 3.8], [1.8, 0.6, 8.0], b.mat("#202a38")));
  b.register("annai", b.box("annai", [0.8, 0.5, 0.1], [-2.5, 1.8, 11.0], b.mat("#206040")));
  b.sign("ch-s", ["駐車場", "ここは　三階です"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#06080c", fg: "#d8f0ff" });
  b.lamp("ch", [0, 2.1999999999999997, 4.2], "#d8f0ff", 0.09, 6, true);
  b.lamp("ch", [0, 2.1999999999999997, 9.799999999999999], "#d8f0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ch-hito", [0.0, 0, 11.0], { ...fig, cloth: "#040404", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ch-hito2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
