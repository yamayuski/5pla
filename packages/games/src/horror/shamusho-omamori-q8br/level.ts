import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 神社の社務所（x=-3〜3, z=0〜11）。授与所 juyo, お守りの棚 omamori, 絵馬 ema2, おみくじ箱 mikuji, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#7a5a3a");
  const wall = b.mat("#9a7a58");
  const ceil = b.mat("#4a3220");
  b.room("sm", [0, 0, 5.5], 6, 11, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#120a06"), { locked: true, interactive: false });
  b.register("juyo", b.box("juyo", [1.6, 0.9, 0.8], [0, 0.45, 3], b.mat("#6a4a2a")));
  b.register("omamori", b.box("omamori", [0.4, 1.6, 1.4], [2.8, 0.8, 6], b.mat("#8a6a4a")));
  b.register("ema2", b.box("ema2", [1.0, 0.7, 0.1], [-2.8, 1.5, 5], b.mat("#c0a060")));
  b.register("mikuji", b.box("mikuji", [0.4, 0.5, 0.4], [-2.3, 0.25, 8.5], b.mat("#a03020")));
  b.sign("sm-s", ["社務所", "夜間　授与は終了"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#8a3a20", fg: "#fff0d8" });
  b.lamp("sm", [0, 2.5999999999999996, 3.3], "#ffd0a0", 0.09, 6, true);
  b.lamp("sm", [0, 2.5999999999999996, 7.699999999999999], "#ffd0a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("miko", [1.4, 0, 9.0], { ...fig, cloth: "#d8d8d0", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("miko2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
