import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 病院屋上のヘリポートと塔屋（x=-3〜3, z=0〜12）。着陸灯 chakuriku, 吹き流し fukinagashi, 担架 tanka, 消火栓 shoka, 塔屋の階段 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#707478");
  const wall = b.mat("#505458");
  const ceil = b.mat("#0e1218");
  b.room("hl", [0, 0, 6.0], 6, 12, 4.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 4.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010208"), { locked: true, interactive: false });
  b.register("chakuriku", b.box("chakuriku", [0.4, 0.3, 0.4], [-2.4, 0.15, 3.0], b.mat("#ffb030")));
  b.register("fukinagashi", b.box("fukinagashi", [0.1, 2.0, 0.1], [2.4, 1.0, 5.0], b.mat("#e87030")));
  b.register("tanka", b.box("tanka", [0.7, 0.3, 1.8], [-1.4, 0.15, 7.4], b.mat("#c8c8c0")));
  b.register("shoka", b.box("shoka", [0.5, 1.0, 0.3], [2.4, 0.5, 9.0], b.mat("#b02020")));
  b.sign("hl-s", ["屋上", "ヘリ離着陸時は　立入禁止　夜間灯火　点灯中"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#0e1218", fg: "#ffd8a0" });
  b.lamp("hl", [0, 3.8, 3.5999999999999996], "#ffd8a0", 0.09, 6, true);
  b.lamp("hl", [0, 3.8, 8.399999999999999], "#ffd8a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hl-hito", [0.0, 0, 10.6], { ...fig, cloth: "#04050a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hl-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
