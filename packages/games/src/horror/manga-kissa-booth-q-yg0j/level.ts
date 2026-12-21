import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 漫画喫茶のブース通路（x=-3〜3, z=0〜12）。本棚 hondana, ドリンクバー drink, 受付 uketsuke, ブース扉 booth, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#3a3a4c");
  const wall = b.mat("#4a4a5c");
  const ceil = b.mat("#181820");
  b.room("mk", [0, 0, 6.0], 6, 12, 2.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#04040a"), { locked: true, interactive: false });
  b.register("hondana", b.box("hondana", [0.4, 1.8, 1.6], [-2.7, 0.9, 3.5], b.mat("#504048")));
  b.register("drink", b.box("drink", [0.6, 1.2, 0.5], [2.6, 0.6, 5], b.mat("#a0a0b0")));
  b.register("uketsuke", b.box("uketsuke", [1.2, 0.9, 0.5], [-2.0, 0.45, 8], b.mat("#605050")));
  b.register("booth", b.box("booth", [0.9, 1.8, 0.1], [2.4, 0.9, 9.6], b.mat("#403840")));
  b.sign("mk-s", ["通路", "終夜パック　ブース　十二室"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#282838", fg: "#e8e0ff" });
  b.lamp("mk", [0, 2.3, 3.5999999999999996], "#c0b0ff", 0.09, 6, true);
  b.lamp("mk", [0, 2.3, 8.399999999999999], "#c0b0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("manga-kage", [1.6, 0, 9.8], { ...fig, cloth: "#0c0c14", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("manga-kage2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
