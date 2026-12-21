import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** ログハウスの貸別荘（x=-2.5〜2.5, z=0〜12）。薪ストーブ stove, 置き手紙 tegami, 階段 kaidan, 薪の山 maki, 玄関 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a6a48");
  const wall = b.mat("#6a4a30");
  const ceil = b.mat("#5a3c24");
  b.room("lg", [0, 0, 6.0], 5, 12, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030201"), { locked: true, interactive: false });
  b.register("stove", b.box("stove", [0.8, 1.0, 0.8], [-1.6, 0.5, 3], b.mat("#202020")));
  b.register("tegami", b.box("tegami", [0.5, 0.02, 0.4], [1.5, 0.8, 4.5], b.mat("#f0e8d0")));
  b.register("kaidan", b.box("kaidan", [1.2, 1.2, 2.0], [1.8, 0.6, 8], b.mat("#7a5a38")));
  b.register("maki", b.box("maki", [1.0, 0.8, 0.5], [-2.0, 0.4, 10], b.mat("#9a7040")));
  b.sign("lg-s", ["居間", "ご利用の手引き　二階は　ご利用になれません"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#503820", fg: "#ffe8c0" });
  b.lamp("lg", [0, 2.5999999999999996, 3.5999999999999996], "#ffb060", 0.09, 6, true);
  b.lamp("lg", [0, 2.5999999999999996, 8.399999999999999], "#ffb060", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("lg-hito", [0.0, 0, 10.6], { ...fig, cloth: "#0a0604", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("lg-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
