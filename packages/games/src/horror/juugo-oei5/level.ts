import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 終電の電車の連結部つき車内（x=-1.5〜1.5, z=0〜14）。座席 zaseki, つり革 tsurikawa, 号車札 goshafuda, 非常コック hijou, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#b8c0b0");
  const wall = b.mat("#404840");
  const ceil = b.mat("#080a10");
  b.room("jg", [0, 0, 7.0], 3, 14, 2.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 3, 2.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010101"), { locked: true, interactive: false });
  b.register("zaseki", b.box("zaseki", [0.5, 0.5, 3.0], [-1.2, 0.3, 4.0], b.mat("#305068")));
  b.register("tsurikawa", b.box("tsurikawa", [0.1, 0.1, 2.0], [0.0, 2.0, 6.0], b.mat("#c0c0c0")));
  b.register("goshafuda", b.box("goshafuda", [0.8, 0.3, 0.05], [0.0, 1.9, 13.0], b.mat("#202020")));
  b.register("hijou", b.box("hijou", [0.3, 0.3, 0.2], [1.4, 1.2, 8.0], b.mat("#a02020")));
  b.sign("jg-s", ["車内", "この電車は　十五両編成　です"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#080a10", fg: "#e8f0e0" });
  b.lamp("jg", [0, 2.1999999999999997, 4.2], "#e8f0e0", 0.09, 6, true);
  b.lamp("jg", [0, 2.1999999999999997, 9.799999999999999], "#e8f0e0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("jg-hito", [0.0, 0, 11.0], { ...fig, cloth: "#050505", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("jg-hito2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
