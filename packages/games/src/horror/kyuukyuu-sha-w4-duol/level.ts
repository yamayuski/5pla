import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 救急車の車内（x=-1.2〜1.2, z=0〜6）。ストレッチャー sutore, 医療器具棚 iryou, 無線機 musen, 酸素ボンベ sanso, 後部ドア exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#d8d8d8");
  const wall = b.mat("#e0e0e0");
  const ceil = b.mat("#808080");
  b.room("ky", [0, 0, 3.0], 2.4, 6, 2.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 2.4, 2.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030304"), { locked: true, interactive: false });
  b.register("sutore", b.box("sutore", [0.7, 0.4, 1.9], [0.0, 0.4, 2.5], b.mat("#d0d0d0")));
  b.register("iryou", b.box("iryou", [0.3, 1.2, 1.0], [-1.0, 0.8, 1.5], b.mat("#e0e0e0")));
  b.register("musen", b.box("musen", [0.3, 0.3, 0.2], [1.0, 1.2, 4.0], b.mat("#303030")));
  b.register("sanso", b.box("sanso", [0.2, 0.8, 0.2], [-1.0, 0.4, 4.5], b.mat("#2060a0")));
  b.sign("ky-s", ["車内", "搬送中　シートベルトを　お締めください"], [0.9, 0.45], [0, 2.3, 5.9], Math.PI, { bg: "#a02020", fg: "#fff0f0" });
  b.lamp("ky", [0, 1.8, 1.7999999999999998], "#f0f8ff", 0.09, 6, true);
  b.lamp("ky", [0, 1.8, 4.199999999999999], "#f0f8ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ky-hito", [0.0, 0, 4.9], { ...fig, cloth: "#0a0000", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ky-hito2", [0, 0, 5.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
