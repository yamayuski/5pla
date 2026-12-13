import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** マンション屋上の、貯水槽の陰（x=-3〜3, z=0〜12）。望遠鏡 scope, 貯水槽 chosuiso, 避雷針 hirai, 観測ノート obs, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#383838");
  const wall = b.mat("#505050");
  const ceil = b.mat("#181818");
  b.room("gs", [0, 0, 6.0], 6, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020204"), { locked: true, interactive: false });
  b.register("scope", b.box("scope", [0.3, 1.2, 0.3], [-1.8, 0.6, 3], b.mat("#202020")));
  b.register("chosuiso", b.box("chosuiso", [1.4, 1.8, 1.4], [2.2, 0.9, 5], b.mat("#808890")));
  b.register("hirai", b.box("hirai", [0.1, 2.8, 0.1], [-2.6, 1.4, 8], b.mat("#b0b0b0")));
  b.register("obs", b.box("obs", [0.4, 0.05, 0.3], [2.5, 0.95, 9.5], b.mat("#d8d0b0")));
  b.sign("gs-s", ["屋上", "皆既月食　皆既　午前二時"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#303030", fg: "#f0e0d0" });
  b.lamp("gs", [0, 2.8, 3.5999999999999996], "#d0a080", 0.09, 6, true);
  b.lamp("gs", [0, 2.8, 8.399999999999999], "#d0a080", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("gessho-hito", [1.6, 0, 9.8], { ...fig, cloth: "#101010", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("gessho-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
