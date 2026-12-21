import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 蔵の中（x=-2.5〜2.5, z=0〜9）。米びつ kome, 農具 nougu, 古い箪笥 tansu, 梯子 hashigo, 蔵の戸 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a5a40");
  const wall = b.mat("#7a6a50");
  const ceil = b.mat("#382a18");
  b.room("nk", [0, 0, 4.5], 5, 9, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020201"), { locked: true, interactive: false });
  b.register("kome", b.box("kome", [0.9, 0.8, 0.7], [-1.8, 0.4, 2.5], b.mat("#a08050")));
  b.register("nougu", b.box("nougu", [0.5, 1.4, 0.2], [2.3, 0.7, 4.0], b.mat("#504030")));
  b.register("tansu", b.box("tansu", [1.0, 1.4, 0.5], [-2.0, 0.7, 6.0], b.mat("#503828")));
  b.register("hashigo", b.box("hashigo", [0.5, 2.8, 0.1], [2.3, 1.4, 7.5], b.mat("#806840")));
  b.sign("nk-s", ["蔵", "米びつ　蓋を　閉めること"], [0.9, 0.45], [0, 2.3, 8.9], Math.PI, { bg: "#402818", fg: "#f0e0b0" });
  b.lamp("nk", [0, 3.1999999999999997, 2.6999999999999997], "#ffd8a0", 0.09, 6, true);
  b.lamp("nk", [0, 3.1999999999999997, 6.3], "#ffd8a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("nk-hito", [0.0, 0, 7.6], { ...fig, cloth: "#08060a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("nk-hito2", [0, 0, 8.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
