import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 駅の多目的トイレ前の通路（x=-3〜3, z=0〜12）。使用中ランプ lamp3, 手洗い場 tearai, 清掃用具 seisou, 非常ボタン hijou2, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#c8d0d0");
  const wall = b.mat("#a0a8a8");
  const ceil = b.mat("#b0b8b8");
  b.room("kt", [0, 0, 6.0], 5, 12, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#050506"), { locked: true, interactive: false });
  b.register("lamp3", b.box("lamp3", [0.3, 0.15, 0.05], [-0.5, 2.1, 5], b.mat("#e03020")));
  b.register("tearai", b.box("tearai", [1.2, 0.9, 0.5], [-2.0, 0.45, 3.5], b.mat("#e8e8e8")));
  b.register("seisou", b.box("seisou", [0.5, 1.6, 0.5], [2.0, 0.8, 3.5], b.mat("#8a8a8a")));
  b.register("hijou2", b.box("hijou2", [0.3, 0.3, 0.1], [0.9, 1.2, 5], b.mat("#e02020")));
  b.sign("kt-s", ["駅構内", "多目的トイレ　点検中"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#4a7a6a", fg: "#ffffff" });
  b.lamp("kt", [0, 2.5999999999999996, 3.5999999999999996], "#e0f0e8", 0.09, 6, true);
  b.lamp("kt", [0, 2.5999999999999996, 8.399999999999999], "#e0f0e8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("riyousha", [0, 0, 9.4], { ...fig, cloth: "#1a1a1a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("riyousha2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
