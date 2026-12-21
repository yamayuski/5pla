import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 古い鴨猟場の土手と引き堀（x=-2.5〜2.5, z=0〜12）。覗き穴 nozoki, 小堀 hori, 土手 dote, 網 ami, 小屋の戸 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#707868");
  const wall = b.mat("#505848");
  const ceil = b.mat("#06080a");
  b.room("km", [0, 0, 6.0], 5, 12, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#000204"), { locked: true, interactive: false });
  b.register("nozoki", b.box("nozoki", [1.2, 1.0, 0.2], [-1.2, 1.1, 2.6], b.mat("#5a4a30")));
  b.register("hori", b.box("hori", [1.4, 0.05, 5.0], [1.6, 0.02, 6.4], b.mat("#304858")));
  b.register("dote", b.box("dote", [5.0, 1.6, 0.6], [0, 0.8, 9.6], b.mat("#585848")));
  b.register("ami", b.box("ami", [1.8, 1.6, 0.1], [-1.6, 0.8, 7.4], b.mat("#706858")));
  b.sign("km-s", ["猟場", "狩猟　期間　夜明け　前　静粛　に"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#06080a", fg: "#c8d8e8" });
  b.lamp("km", [0, 2.5999999999999996, 3.5999999999999996], "#c8d8e8", 0.09, 6, true);
  b.lamp("km", [0, 2.5999999999999996, 8.399999999999999], "#c8d8e8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("km-hito", [0.0, 0, 10.8], { ...fig, cloth: "#010204", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("km-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
