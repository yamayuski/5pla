import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 工場の配電室と通路（x=-2.5〜2.5, z=0〜12）。配電盤 haiden, 非常用発電機 hatsuden, 操作ハンドル handle, 作業日報 nippou, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a6058");
  const wall = b.mat("#6a7068");
  const ceil = b.mat("#222622");
  b.room("hd", [0, 0, 6.0], 5, 12, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020202"), { locked: true, interactive: false });
  b.register("haiden", b.box("haiden", [2.0, 2.2, 0.5], [-1.8, 1.1, 3], b.mat("#506050")));
  b.register("hatsuden", b.box("hatsuden", [1.4, 1.2, 1.4], [1.8, 0.6, 5.5], b.mat("#a0a030")));
  b.register("handle", b.box("handle", [0.3, 1.0, 0.3], [-2.3, 0.5, 8], b.mat("#a02020")));
  b.register("nippou", b.box("nippou", [0.6, 0.1, 0.4], [2.1, 0.9, 10], b.mat("#e0e0d0")));
  b.sign("hd-s", ["配電室", "高圧危険　感電注意"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#802020", fg: "#fff0e0" });
  b.lamp("hd", [0, 3.0, 3.5999999999999996], "#e0ffc0", 0.09, 6, true);
  b.lamp("hd", [0, 3.0, 8.399999999999999], "#e0ffc0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hd-hito", [0.0, 0, 10.6], { ...fig, cloth: "#060806", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hd-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
