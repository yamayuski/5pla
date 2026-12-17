import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 水門操作室と通路（x=-2〜2, z=0〜12）。操作盤 sousa, 水位計 suii, 無線機 musen2, 非常灯 hijou, 外階段の扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a7068");
  const wall = b.mat("#7a8078");
  const ceil = b.mat("#2a3028");
  b.room("ks", [0, 0, 6.0], 4, 12, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010201"), { locked: true, interactive: false });
  b.register("sousa", b.box("sousa", [1.4, 1.0, 0.6], [-1.4, 0.5, 3.0], b.mat("#406040")));
  b.register("suii", b.box("suii", [0.3, 1.6, 0.2], [1.7, 0.8, 5.0], b.mat("#c0c0a0")));
  b.register("musen2", b.box("musen2", [0.4, 0.3, 0.3], [-1.6, 1.1, 7.0], b.mat("#202020")));
  b.register("hijou", b.box("hijou", [0.3, 0.3, 0.2], [1.8, 2.2, 9.5], b.mat("#c02020")));
  b.sign("ks-s", ["水門", "増水時　無断放流　厳禁"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#a02020", fg: "#fff0f0" });
  b.lamp("ks", [0, 2.5999999999999996, 3.5999999999999996], "#c8e0d0", 0.09, 6, true);
  b.lamp("ks", [0, 2.5999999999999996, 8.399999999999999], "#c8e0d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ks-hito", [0.0, 0, 10.4], { ...fig, cloth: "#02060a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ks-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
