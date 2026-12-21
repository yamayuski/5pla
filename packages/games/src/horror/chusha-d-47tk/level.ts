import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 立体駐車場の屋上階と通路（x=-3〜3, z=0〜12）。精算機 seisan, 乗用車 kuruma, 柱 hashira, 遮断機 shadanki, 階段室 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#78787a");
  const wall = b.mat("#585860");
  const ceil = b.mat("#0a0a0e");
  b.room("cs", [0, 0, 6.0], 6, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#000002"), { locked: true, interactive: false });
  b.register("seisan", b.box("seisan", [0.5, 1.4, 0.5], [-2.3, 0.7, 2.2], b.mat("#4a6a8a")));
  b.register("kuruma", b.box("kuruma", [1.6, 1.2, 3.4], [1.8, 0.6, 4.8], b.mat("#202830")));
  b.register("hashira", b.box("hashira", [0.6, 3.0, 0.6], [-1.0, 1.5, 7.2], b.mat("#8a8a8a")));
  b.register("shadanki", b.box("shadanki", [1.4, 0.1, 0.1], [1.5, 0.9, 9.2], b.mat("#e0c030")));
  b.sign("cs-s", ["駐車場", "出庫は　精算後　十五分以内"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#0a0a0e", fg: "#d8e0ff" });
  b.lamp("cs", [0, 2.8, 3.5999999999999996], "#d8e0ff", 0.09, 6, true);
  b.lamp("cs", [0, 2.8, 8.399999999999999], "#d8e0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("cs-hito", [0.0, 0, 10.4], { ...fig, cloth: "#010104", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("cs-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
