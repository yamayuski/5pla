import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 古い商店街の路地と公衆電話ボックス（x=-2〜2, z=0〜12）。公衆電話 denwa, シャッター shatter, 電話帳 chou, 街路灯 gairo, 路地の奥 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a5a54");
  const wall = b.mat("#3a3a34");
  const ceil = b.mat("#0c0c10");
  b.room("hk", [0, 0, 6.0], 4, 12, 4.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 4.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#000004"), { locked: true, interactive: false });
  b.register("denwa", b.box("denwa", [0.6, 1.6, 0.6], [-1.6, 0.8, 2.6], b.mat("#308a50")));
  b.register("shatter", b.box("shatter", [1.8, 2.2, 0.2], [1.2, 1.1, 5.0], b.mat("#6a6a70")));
  b.register("chou", b.box("chou", [0.3, 0.1, 0.4], [-1.5, 0.95, 7.0], b.mat("#c0b060")));
  b.register("gairo", b.box("gairo", [0.2, 3.4, 0.2], [1.7, 1.7, 8.8], b.mat("#303030")));
  b.sign("hk-s", ["商店街", "公衆電話　テレホンカード　使えます"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#0c0c10", fg: "#d0e0ff" });
  b.lamp("hk", [0, 3.8, 3.5999999999999996], "#d0e0ff", 0.09, 6, true);
  b.lamp("hk", [0, 3.8, 8.399999999999999], "#d0e0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hk-hito", [0.0, 0, 10.4], { ...fig, cloth: "#020206", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hk-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
