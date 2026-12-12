import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 夜の住宅街の路地（x=-3〜3, z=0〜12）。電柱 denchu2, 掲示板 keiji, 自販機 jihanki2, 回覧板 kairan, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#3a3a40");
  const wall = b.mat("#4a4a4a");
  const ceil = b.mat("#2a2a2c");
  b.room("hg", [0, 0, 6.0], 6, 12, 4.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 4.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#04040a"), { locked: true, interactive: false });
  b.register("denchu2", b.box("denchu2", [0.4, 4.0, 0.4], [-2.2, 2.0, 3.5], b.mat("#5a4a3a")));
  b.register("keiji", b.box("keiji", [1.4, 1.0, 0.1], [2.8, 1.6, 5.5], b.mat("#8a6a40")));
  b.register("jihanki2", b.box("jihanki2", [0.8, 1.8, 0.8], [-2.2, 0.9, 8], b.mat("#4a6a8a")));
  b.register("kairan", b.box("kairan", [0.3, 0.05, 0.2], [2.3, 0.95, 9], b.mat("#d0c8a0")));
  b.sign("hg-s", ["路地", "尋ね人　情報求む"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#8a8a60", fg: "#202020" });
  b.lamp("hg", [0, 4.3, 3.5999999999999996], "#d0e0b0", 0.09, 6, true);
  b.lamp("hg", [0, 4.3, 8.399999999999999], "#d0e0b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sagashi", [1.6, 0, 9.4], { ...fig, cloth: "#2a2a2a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sagashi2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
