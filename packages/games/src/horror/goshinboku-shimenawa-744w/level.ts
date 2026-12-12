import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 神社の拝殿脇の詰所（x=-3〜3, z=0〜12）。新しい縄 nawa, 脚立 kyatatsu, 古い縄の山 furunawa, 神酒 omiki, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a4438");
  const wall = b.mat("#5c5444");
  const ceil = b.mat("#241e14");
  b.room("gs", [0, 0, 6.0], 6, 12, 2.7, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.7, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080806"), { locked: true, interactive: false });
  b.register("nawa", b.box("nawa", [0.5, 0.4, 1.2], [-2.3, 0.2, 3], b.mat("#d8c890")));
  b.register("kyatatsu", b.box("kyatatsu", [0.8, 1.8, 0.1], [2.5, 0.9, 4.5], b.mat("#908070")));
  b.register("furunawa", b.box("furunawa", [1.0, 0.5, 1.0], [-2.2, 0.25, 8], b.mat("#8a7850")));
  b.register("omiki", b.box("omiki", [0.3, 0.5, 0.3], [2.5, 0.9, 9.5], b.mat("#c8c8c0")));
  b.sign("gs-s", ["詰所", "注連縄　掛け替え"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#504028", fg: "#fff0c8" });
  b.lamp("gs", [0, 2.5, 3.5999999999999996], "#e8d8a8", 0.09, 6, true);
  b.lamp("gs", [0, 2.5, 8.399999999999999], "#e8d8a8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("miki-hito", [1.5, 0, 9.4], { ...fig, cloth: "#101410", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("miki-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
