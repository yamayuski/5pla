import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 遊園地の観覧車乗り場（x=-3〜3, z=0〜12）。操作盤 sousa, ゴンドラの扉 gondola, チケット窓口 madoguchi2, ベンチ bench4, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a3a5a");
  const wall = b.mat("#6a5a7a");
  const ceil = b.mat("#2a2a38");
  b.room("ks", [0, 0, 6.0], 6, 12, 4.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 4.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#06040a"), { locked: true, interactive: false });
  b.register("sousa", b.box("sousa", [0.8, 1.0, 0.5], [-2.2, 0.5, 3.5], b.mat("#5a5a6a")));
  b.register("gondola", b.box("gondola", [1.4, 1.6, 1.4], [2.0, 0.8, 5], b.mat("#c04060")));
  b.register("madoguchi2", b.box("madoguchi2", [1.4, 1.4, 0.6], [-2.0, 0.7, 7.5], b.mat("#7a5a3a")));
  b.register("bench4", b.box("bench4", [1.4, 0.4, 0.5], [2.2, 0.2, 9], b.mat("#5a4a3a")));
  b.sign("ks-s", ["乗り場", "最終搭乗　二十時"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#6a3a8a", fg: "#ffffff" });
  b.lamp("ks", [0, 3.8, 3.5999999999999996], "#e0c0f0", 0.09, 6, true);
  b.lamp("ks", [0, 3.8, 8.399999999999999], "#e0c0f0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ojou", [-1.6, 0, 9.6], { ...fig, cloth: "#e0a0b0", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ojou2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
