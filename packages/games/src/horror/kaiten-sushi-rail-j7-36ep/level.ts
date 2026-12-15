import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 回転寿司店の客席フロア（x=-3.5〜3.5, z=0〜12）。レーン rein, 厨房の暖簾 noren, 皿の返却口 hen, タッチパネル panel, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#d8c8a8");
  const wall = b.mat("#e8d8b8");
  const ceil = b.mat("#6a5a3a");
  b.room("kr", [0, 0, 6.0], 7, 12, 2.7, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 7, 2.7, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#050403"), { locked: true, interactive: false });
  b.register("rein", b.box("rein", [5.0, 0.8, 0.8], [0, 0.4, 5], b.mat("#a04030")));
  b.register("noren", b.box("noren", [1.4, 0.8, 0.05], [2.6, 1.5, 11.4], b.mat("#202040")));
  b.register("hen", b.box("hen", [0.6, 0.5, 0.4], [-3.0, 0.9, 8], b.mat("#808080")));
  b.register("panel", b.box("panel", [0.5, 0.4, 0.1], [-1.0, 1.0, 2.2], b.mat("#202830")));
  b.sign("kr-s", ["店内", "本日の営業は　終了しました"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#604830", fg: "#fff0d0" });
  b.lamp("kr", [0, 2.5, 3.5999999999999996], "#fff0c8", 0.09, 6, true);
  b.lamp("kr", [0, 2.5, 8.399999999999999], "#fff0c8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kr-hito", [0.0, 0, 10.0], { ...fig, cloth: "#0a0806", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kr-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
