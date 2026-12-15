import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 田んぼ脇の防災無線塔（x=-3.5〜3.5, z=0〜14）。スピーカー塔 tou, 制御箱 seigyo, 長靴 nagagutsu, 案山子 kakashi, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a7a58");
  const wall = b.mat("#4a5a70");
  const ceil = b.mat("#3a4a28");
  b.room("bs", [0, 0, 7.0], 7, 14, 5.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 7, 5.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030304"), { locked: true, interactive: false });
  b.register("tou", b.box("tou", [0.4, 4.0, 0.4], [0, 2.0, 5], b.mat("#707880")));
  b.register("seigyo", b.box("seigyo", [0.6, 1.0, 0.4], [-2.5, 0.5, 3], b.mat("#606a70")));
  b.register("nagagutsu", b.box("nagagutsu", [0.3, 0.4, 0.2], [2.4, 0.2, 8], b.mat("#403828")));
  b.register("kakashi", b.box("kakashi", [0.2, 1.6, 0.2], [-2.8, 0.8, 10], b.mat("#8a7040")));
  b.sign("bs-s", ["あぜ道", "防災行政無線　試験放送"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#504020", fg: "#ffe0b0" });
  b.lamp("bs", [0, 4.8, 4.2], "#ffc890", 0.09, 6, true);
  b.lamp("bs", [0, 4.8, 9.799999999999999], "#ffc890", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("bs-hito", [0.0, 0, 12.4], { ...fig, cloth: "#060606", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("bs-hito2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
