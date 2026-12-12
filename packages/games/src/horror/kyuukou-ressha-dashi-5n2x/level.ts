import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 夜行寝台列車の車両（x=-1.8〜1.8, z=0〜12）。寝台のカーテン curtain4, 洗面台 senmen2, 車窓 sousou, 非常扉 hijoudoa, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a3a5a");
  const wall = b.mat("#3a2a4a");
  const ceil = b.mat("#2a1a3a");
  b.room("yr", [0, 0, 6.0], 3.6, 12, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 3.6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030306"), { locked: true, interactive: false });
  b.register("curtain4", b.box("curtain4", [1.6, 1.6, 0.1], [-1.2, 1.0, 4], b.mat("#5a2a3a")));
  b.register("senmen2", b.box("senmen2", [0.6, 0.9, 0.5], [1.4, 0.45, 5.5], b.mat("#a0a8a8")));
  b.register("sousou", b.box("sousou", [0.1, 1.0, 1.6], [1.7, 1.4, 8], b.mat("#101828")));
  b.register("hijoudoa", b.box("hijoudoa", [1.0, 2.0, 0.1], [0.0, 1.0, 11.8], b.mat("#6a6a70")));
  b.sign("yr-s", ["寝台車", "貸切車両　乗客一名"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#5a3a7a", fg: "#ffffff" });
  b.lamp("yr", [0, 2.4, 3.5999999999999996], "#c0a0d0", 0.09, 6, true);
  b.lamp("yr", [0, 2.4, 8.399999999999999], "#c0a0d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("rinseki", [0, 0, 9.6], { ...fig, cloth: "#1a1a28", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("rinseki2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
