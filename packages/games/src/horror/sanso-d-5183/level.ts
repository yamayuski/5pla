import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 雪山の避難小屋（x=-2.5〜2.5, z=0〜12）。無線機 radio, 薪ストーブ stove, 登山届の箱 todoke, ザック zakku, 小屋の戸 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#908878");
  const wall = b.mat("#585040");
  const ceil = b.mat("#0a0a0e");
  b.room("ss", [0, 0, 6.0], 5, 12, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020204"), { locked: true, interactive: false });
  b.register("radio", b.box("radio", [0.8, 0.6, 0.5], [-1.8, 0.9, 2.6], b.mat("#404840")));
  b.register("stove", b.box("stove", [0.9, 1.0, 0.9], [1.8, 0.5, 5.0], b.mat("#303030")));
  b.register("todoke", b.box("todoke", [0.5, 0.5, 0.4], [-1.9, 0.9, 7.2], b.mat("#a06030")));
  b.register("zakku", b.box("zakku", [0.7, 0.9, 0.5], [1.8, 0.45, 9.0], b.mat("#2050a0")));
  b.sign("ss-s", ["小屋の壁", "吹雪　の　夜　は　戸　を　開け　ない　こと"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#0a0a0e", fg: "#ffe0b0" });
  b.lamp("ss", [0, 2.4, 3.5999999999999996], "#ffe0b0", 0.09, 6, true);
  b.lamp("ss", [0, 2.4, 8.399999999999999], "#ffe0b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ss-hito", [0.0, 0, 10.4], { ...fig, cloth: "#020204", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ss-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
