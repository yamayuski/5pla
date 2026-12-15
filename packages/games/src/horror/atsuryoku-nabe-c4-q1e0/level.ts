import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 古い団地の台所（x=-2〜2, z=0〜8）。圧力鍋 nabe, ガスコンロ konro, 冷蔵庫 reizo, 食器棚 tansu, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#c8c0a0");
  const wall = b.mat("#d8d0b0");
  const ceil = b.mat("#7a7058");
  b.room("an", [0, 0, 4.0], 4, 8, 2.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#050503"), { locked: true, interactive: false });
  b.register("nabe", b.box("nabe", [0.5, 0.4, 0.5], [0, 1.0, 3], b.mat("#808890")));
  b.register("konro", b.box("konro", [0.7, 0.9, 0.5], [0, 0.45, 3], b.mat("#303030")));
  b.register("reizo", b.box("reizo", [0.8, 1.8, 0.7], [-1.5, 0.9, 5], b.mat("#e0e0e0")));
  b.register("tansu", b.box("tansu", [0.9, 1.4, 0.4], [1.5, 0.7, 6.5], b.mat("#6a4a2a")));
  b.sign("an-s", ["台所", "お鍋は　火を　つけたまま　離れないで"], [0.9, 0.45], [0, 2.3, 7.9], Math.PI, { bg: "#806040", fg: "#fff0d0" });
  b.lamp("an", [0, 2.1999999999999997, 2.4], "#fff0c0", 0.09, 6, true);
  b.lamp("an", [0, 2.1999999999999997, 5.6], "#fff0c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("an-hito", [0.0, 0, 6.8], { ...fig, cloth: "#0a0806", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("an-hito2", [0, 0, 7.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
