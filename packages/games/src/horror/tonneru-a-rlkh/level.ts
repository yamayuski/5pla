import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 旧トンネルの内部（x=-2〜2, z=0〜14）。非常電話 hijo, 距離標 kyori, 消火器箱 shouka, 放置車 haisha, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a6a64");
  const wall = b.mat("#44443e");
  const ceil = b.mat("#040404");
  b.room("tn", [0, 0, 7.0], 4, 14, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#000000"), { locked: true, interactive: false });
  b.register("hijo", b.box("hijo", [0.5, 0.8, 0.3], [-1.8, 1.3, 2.4], b.mat("#c03020")));
  b.register("kyori", b.box("kyori", [0.1, 0.5, 0.8], [1.9, 1.2, 5.0], b.mat("#e0e0a0")));
  b.register("shouka", b.box("shouka", [0.6, 0.8, 0.3], [-1.8, 0.9, 8.0], b.mat("#a02020")));
  b.register("haisha", b.box("haisha", [1.6, 1.2, 3.4], [1.0, 0.6, 10.4], b.mat("#2a3040")));
  b.sign("tn-s", ["トンネル", "出口まで　あと　僅か"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#040404", fg: "#d0d8c0" });
  b.lamp("tn", [0, 3.1999999999999997, 4.2], "#d0d8c0", 0.09, 6, true);
  b.lamp("tn", [0, 3.1999999999999997, 9.799999999999999], "#d0d8c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("tn-hito", [0.0, 0, 12.4], { ...fig, cloth: "#010101", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("tn-hito2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
