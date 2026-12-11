import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 洞窟の舟乗り場（x=-3〜3, z=0〜12）。小舟 kobune, 桟橋 sanbashi, 鍾乳石 shonyu, 係留杭 kuiy, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#404c54");
  const wall = b.mat("#607078");
  const ceil = b.mat("#202c34");
  b.room("df", [0, 0, 6.0], 6, 12, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060a0e"), { locked: true, interactive: false });
  b.register("kobune", b.box("kobune", [1.0, 0.4, 2.4], [-1.6, 0.2, 5], b.mat("#6a5a40")));
  b.register("sanbashi", b.box("sanbashi", [1.4, 0.2, 4.0], [2.0, 0.1, 4], b.mat("#7a6a50")));
  b.register("shonyu", b.box("shonyu", [0.4, 1.6, 0.4], [-2.6, 1.8, 9], b.mat("#a0a898")));
  b.register("kuiy", b.box("kuiy", [0.2, 0.8, 0.2], [2.6, 0.4, 9], b.mat("#5a4a30")));
  b.sign("df-s", ["乗り場", "遊覧船　最終便は終了"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#2a6a8a", fg: "#ffffff" });
  b.lamp("df", [0, 3.1999999999999997, 3.5999999999999996], "#a0d8f0", 0.09, 6, true);
  b.lamp("df", [0, 3.1999999999999997, 8.399999999999999], "#a0d8f0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sendo", [-1.6, 0, 9.4], { ...fig, cloth: "#202c30", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sendo2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
