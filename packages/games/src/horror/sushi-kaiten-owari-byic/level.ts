import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 回転寿司店の客席とレーン（x=-3〜3, z=0〜12）。レーン lane, 醤油差し shoyu, 注文タブレット tablet, 水槽 suisou, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a5a40");
  const wall = b.mat("#b07a58");
  const ceil = b.mat("#5a3a28");
  b.room("ks", [0, 0, 6.0], 6, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#14100c"), { locked: true, interactive: false });
  b.register("lane", b.box("lane", [0.6, 0.9, 6.0], [0, 0.45, 6], b.mat("#808890")));
  b.register("shoyu", b.box("shoyu", [0.2, 0.3, 0.2], [-2.2, 0.9, 4], b.mat("#302018")));
  b.register("tablet", b.box("tablet", [0.5, 0.05, 0.4], [2.3, 0.95, 5], b.mat("#202830")));
  b.register("suisou", b.box("suisou", [1.2, 1.0, 0.5], [-2.5, 0.5, 9], b.mat("#4a7a8a")));
  b.sign("ks-s", ["回転寿司", "本日の営業は終了しました"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#a03020", fg: "#ffffff" });
  b.lamp("ks", [0, 2.8, 3.5999999999999996], "#ffd8a0", 0.09, 6, true);
  b.lamp("ks", [0, 2.8, 8.399999999999999], "#ffd8a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("itamae", [1.8, 0, 9.8], { ...fig, cloth: "#e8e8e8", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("itamae2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
