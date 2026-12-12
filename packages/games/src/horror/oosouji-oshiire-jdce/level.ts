import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 祖母の家の和室（x=-3〜3, z=0〜12）。押入れ oshiire, 段ボール danbo, 古い箪笥 tansu, 卓上カレンダー calendar2, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a5c48");
  const wall = b.mat("#807058");
  const ceil = b.mat("#38301e");
  b.room("os", [0, 0, 6.0], 6, 12, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0a0806"), { locked: true, interactive: false });
  b.register("oshiire", b.box("oshiire", [1.6, 1.8, 0.6], [-1.8, 0.9, 3], b.mat("#704c30")));
  b.register("danbo", b.box("danbo", [0.6, 0.5, 0.5], [2.4, 0.25, 4.5], b.mat("#b89060")));
  b.register("tansu", b.box("tansu", [0.5, 1.4, 1.0], [-2.7, 0.7, 8], b.mat("#4a2c1c")));
  b.register("calendar2", b.box("calendar2", [0.3, 0.4, 0.03], [2.8, 1.5, 9], b.mat("#e8e0c8")));
  b.sign("os-s", ["和室", "大掃除　十二月三十日"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#603828", fg: "#ffe8d0" });
  b.lamp("os", [0, 2.4, 3.5999999999999996], "#ffe0a8", 0.09, 6, true);
  b.lamp("os", [0, 2.4, 8.399999999999999], "#ffe0a8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("oshiire-kage", [1.5, 0, 9.8], { ...fig, cloth: "#181010", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("oshiire-kage2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
