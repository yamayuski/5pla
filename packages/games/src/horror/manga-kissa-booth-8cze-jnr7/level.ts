import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** ビル三階の漫画喫茶（x=-3〜3, z=0〜12）。ブース booth, ドリンクバー drink, 会計用紙 kaikei, 本棚 hondana, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#38384a");
  const wall = b.mat("#48485a");
  const ceil = b.mat("#14141c");
  b.room("mk", [0, 0, 6.0], 6, 12, 2.7, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.7, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#04040a"), { locked: true, interactive: false });
  b.register("booth", b.box("booth", [1.0, 1.6, 0.9], [-2.0, 0.8, 3], b.mat("#403850")));
  b.register("drink", b.box("drink", [0.6, 1.2, 0.5], [2.4, 0.6, 5], b.mat("#c0c0c8")));
  b.register("kaikei", b.box("kaikei", [0.4, 0.04, 0.3], [-2.4, 0.85, 8], b.mat("#e8e8e0")));
  b.register("hondana", b.box("hondana", [0.4, 1.8, 1.4], [2.7, 0.9, 9.8], b.mat("#705840")));
  b.sign("mk-s", ["受付", "退店予定　未定"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#242434", fg: "#e0d8ff" });
  b.lamp("mk", [0, 2.5, 3.5999999999999996], "#c0b0ff", 0.09, 6, true);
  b.lamp("mk", [0, 2.5, 8.399999999999999], "#c0b0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("manga-hito", [-1.7, 0, 9.4], { ...fig, cloth: "#0c0c14", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("manga-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
