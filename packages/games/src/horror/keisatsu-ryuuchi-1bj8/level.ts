import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 交番の内部（x=-2〜2, z=0〜9）。通報メモ memo2、拾得物の棚 shutoku、無線 musen12、巡回表 junkai2、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#586070");
  const wall = b.mat("#788090");
  const ceil = b.mat("#383e4c");
  b.room("kr3", [0, 0, 4.5], 4, 9, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#10121a"), { locked: true, interactive: false });
  b.register("memo2", b.box("memo2", [0.4, 0.04, 0.3], [-1.4, 0.95, 3], b.mat("#f0f0e0")));
  b.register("shutoku", b.box("shutoku", [1.6, 1.6, 0.4], [1.7, 0.8, 5], b.mat("#706040")));
  b.register("musen12", b.box("musen12", [0.4, 0.3, 0.2], [-1.8, 1.2, 6], b.mat("#303030")));
  b.register("junkai2", b.box("junkai2", [0.5, 0.6, 0.04], [1.9, 1.6, 8], b.mat("#e0d8c0")));
  b.sign("kr3-s", ["交番", "パトロール中"], [0.9, 0.45], [0, 2.3, 8.9], Math.PI, { bg: "#2040a0", fg: "#ffffff" });
  b.lamp("kr3", [0, 2.4, 2.6999999999999997], "#c0d0f0", 0.09, 6, true);
  b.lamp("kr3", [0, 2.4, 6.3], "#c0d0f0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hitokage", [0.0, 0, 7.4], { ...fig, cloth: "#202830", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hitokage2", [0, 0, 8.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
