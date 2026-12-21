import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 旅館の非常階段と廊下（x=-2.5〜2.5, z=0〜12）。非常口の誘導灯 hijouguchi, 消火栓 shoukasen, 客室の戸 kyakushitsu, 自販機 jihanki4, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a5a48");
  const wall = b.mat("#4a3a28");
  const ceil = b.mat("#5a4a38");
  b.room("tr", [0, 0, 6.0], 5, 12, 2.7, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.7, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040404"), { locked: true, interactive: false });
  b.register("hijouguchi", b.box("hijouguchi", [0.8, 0.3, 0.1], [0.0, 2.4, 6], b.mat("#30c060")));
  b.register("shoukasen", b.box("shoukasen", [0.6, 0.8, 0.3], [-2.2, 1.0, 4], b.mat("#c02020")));
  b.register("kyakushitsu", b.box("kyakushitsu", [1.0, 2.0, 0.1], [2.0, 1.0, 8], b.mat("#5a3a20")));
  b.register("jihanki4", b.box("jihanki4", [0.8, 1.8, 0.6], [-2.0, 0.9, 9], b.mat("#4a7a9a")));
  b.sign("tr-s", ["旅館の廊下", "非常口　こちら"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#2a8a4a", fg: "#ffffff" });
  b.lamp("tr", [0, 2.5, 3.5999999999999996], "#60e080", 0.09, 6, true);
  b.lamp("tr", [0, 2.5, 8.399999999999999], "#60e080", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kyaku9", [0, 0, 9.6], { ...fig, cloth: "#c0b8a8", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kyaku10", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
