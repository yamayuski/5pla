import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 団地の子供部屋（x=-2.5〜2.5, z=0〜9）。二段ベッド nidan, 学習机 gakushu, 押入れ oshiire, 豆電球 mamedenkyu, ふすま exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a89870");
  const wall = b.mat("#b8a880");
  const ceil = b.mat("#706040");
  b.room("ks", [0, 0, 4.5], 5, 9, 2.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#050403"), { locked: true, interactive: false });
  b.register("nidan", b.box("nidan", [1.0, 1.6, 2.0], [-1.5, 0.8, 5.5], b.mat("#704830")));
  b.register("gakushu", b.box("gakushu", [1.2, 0.7, 0.6], [1.6, 0.35, 2.5], b.mat("#a08050")));
  b.register("oshiire", b.box("oshiire", [1.6, 1.8, 0.3], [1.2, 0.9, 8.6], b.mat("#807050")));
  b.register("mamedenkyu", b.box("mamedenkyu", [0.1, 0.1, 0.1], [-2.3, 2.0, 2], b.mat("#ff9020")));
  b.sign("ks-s", ["子供部屋", "弟の　ぶん　かたづけ　しない　こと"], [0.9, 0.45], [0, 2.3, 8.9], Math.PI, { bg: "#806040", fg: "#fff0d0" });
  b.lamp("ks", [0, 2.1999999999999997, 2.6999999999999997], "#ffd890", 0.09, 6, true);
  b.lamp("ks", [0, 2.1999999999999997, 6.3], "#ffd890", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ks-hito", [0.0, 0, 7.8], { ...fig, cloth: "#0a0806", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ks-hito2", [0, 0, 8.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
