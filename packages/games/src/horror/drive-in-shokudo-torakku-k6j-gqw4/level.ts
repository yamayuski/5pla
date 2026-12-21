import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 国道沿いのドライブイン食堂（x=-3〜3, z=0〜12）。食券機 shokken, テーブル table, 窓 mado, 厨房の暖簾 noren, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a7a60");
  const wall = b.mat("#a09070");
  const ceil = b.mat("#504838");
  b.room("dn", [0, 0, 6.0], 6, 12, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0a0806"), { locked: true, interactive: false });
  b.register("shokken", b.box("shokken", [0.6, 1.4, 0.4], [2.4, 0.7, 1.5], b.mat("#c0c0c8")));
  b.register("table", b.box("table", [1.6, 0.75, 0.9], [-1.5, 0.38, 4], b.mat("#806040")));
  b.register("mado", b.box("mado", [2.0, 1.2, 0.05], [2.9, 1.4, 6], b.mat("#202830")));
  b.register("noren", b.box("noren", [1.2, 0.8, 0.05], [0, 1.6, 11.8], b.mat("#c04040")));
  b.sign("dn-s", ["食堂", "営業中　二十四時間"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#504838", fg: "#fff0c0" });
  b.lamp("dn", [0, 2.5999999999999996, 3.5999999999999996], "#ffe0a0", 0.09, 6, true);
  b.lamp("dn", [0, 2.5999999999999996, 8.399999999999999], "#ffe0a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("dn-hito", [1.5, 0, 9.0], { ...fig, cloth: "#14100c", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("dn-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
