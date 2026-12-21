import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 街角（x=-3〜3, z=0〜12）。ポスト post, 郵便バイク bike, 街灯 gaitou, 掲示板 keiji, 路地の戸 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#404048");
  const wall = b.mat("#505058");
  const ceil = b.mat("#202028");
  b.room("yb", [0, 0, 6.0], 6, 12, 5.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 5.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010103"), { locked: true, interactive: false });
  b.register("post", b.box("post", [0.6, 1.4, 0.6], [-2.0, 0.7, 3.5], b.mat("#c02020")));
  b.register("bike", b.box("bike", [0.5, 1.0, 1.4], [2.4, 0.5, 5.0], b.mat("#c03030")));
  b.register("gaitou", b.box("gaitou", [0.2, 3.4, 0.2], [-2.5, 1.7, 8.0], b.mat("#404040")));
  b.register("keiji", b.box("keiji", [1.0, 0.8, 0.05], [2.9, 1.6, 9.5], b.mat("#c0c0b0")));
  b.sign("yb-s", ["集荷", "最終集荷　二十三時　三十分"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#a02020", fg: "#fff0e0" });
  b.lamp("yb", [0, 4.8, 3.5999999999999996], "#e0e0a0", 0.09, 6, true);
  b.lamp("yb", [0, 4.8, 8.399999999999999], "#e0e0a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("yb-hito", [0.0, 0, 10.4], { ...fig, cloth: "#06060a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("yb-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
