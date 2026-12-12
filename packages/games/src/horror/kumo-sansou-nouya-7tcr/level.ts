import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 山荘の納屋（x=-3〜3, z=0〜12）。農具 nogu2, 梁の繭 mayu, 古い箪笥 tansu, 蜘蛛の巣 kumonosu, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#383830");
  const wall = b.mat("#504e40");
  const ceil = b.mat("#1c1c14");
  b.room("km2", [0, 0, 6.0], 6, 12, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060604"), { locked: true, interactive: false });
  b.register("nogu2", b.box("nogu2", [0.4, 1.4, 0.3], [-2.6, 0.7, 3.5], b.mat("#585040")));
  b.register("mayu", b.box("mayu", [0.5, 0.9, 0.5], [2.4, 1.9, 5], b.mat("#d8d8c8")));
  b.register("tansu", b.box("tansu", [1.0, 1.4, 0.6], [-2.4, 0.7, 8], b.mat("#604830")));
  b.register("kumonosu", b.box("kumonosu", [1.2, 1.2, 0.05], [2.9, 1.5, 9], b.mat("#e0e0d0")));
  b.sign("km2-s", ["納屋", "蜘蛛に注意"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#506038", fg: "#f0f8e0" });
  b.lamp("km2", [0, 3.0, 3.5999999999999996], "#d0e0b0", 0.09, 6, true);
  b.lamp("km2", [0, 3.0, 8.399999999999999], "#d0e0b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kumo-h", [1.6, 0, 9.6], { ...fig, cloth: "#181810", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kumo-h2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
