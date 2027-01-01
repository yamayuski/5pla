import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 漁船の甲板と操舵室（x=-2.5〜2.5, z=0〜12）。網 ami, ウインチ winch, 氷箱 koori, 無線機 musen, 船室扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#3a4a50");
  const wall = b.mat("#607078");
  const ceil = b.mat("#101418");
  b.room("gk", [0, 0, 6.0], 5, 12, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010101"), { locked: true, interactive: false });
  b.register("ami", b.box("ami", [1.6, 0.4, 1.6], [0.0, 0.2, 5.0], b.mat("#607058")));
  b.register("winch", b.box("winch", [0.8, 1.0, 0.8], [-1.8, 0.5, 7.0], b.mat("#a08040")));
  b.register("koori", b.box("koori", [1.2, 0.6, 0.8], [1.8, 0.3, 3.0], b.mat("#c8d8e0")));
  b.register("musen", b.box("musen", [0.5, 0.4, 0.3], [1.8, 1.2, 10.5], b.mat("#202830")));
  b.sign("gk-s", ["船", "三番　網　揚げ　用意"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#101418", fg: "#d8f0ff" });
  b.lamp("gk", [0, 2.5999999999999996, 3.5999999999999996], "#d8f0ff", 0.09, 6, true);
  b.lamp("gk", [0, 2.5999999999999996, 8.399999999999999], "#d8f0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("gk-hito", [0.0, 0, 10.0], { ...fig, cloth: "#030405", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("gk-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
