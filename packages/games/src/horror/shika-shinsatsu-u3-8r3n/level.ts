import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 街の歯科医院の診察室（x=-3〜3, z=0〜10）。治療台 chiryodai, 器具トレイ torei, レントゲン写真 rentogen, 吸引器 kyuinki, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#c8d4d4");
  const wall = b.mat("#dce6e6");
  const ceil = b.mat("#8a9a9a");
  b.room("sk", [0, 0, 5.0], 6, 10, 2.7, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.7, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#050606"), { locked: true, interactive: false });
  b.register("chiryodai", b.box("chiryodai", [0.8, 0.8, 1.8], [0, 0.4, 5], b.mat("#506870")));
  b.register("torei", b.box("torei", [0.6, 0.9, 0.4], [-2.2, 0.45, 3], b.mat("#c0c8c8")));
  b.register("rentogen", b.box("rentogen", [0.8, 0.6, 0.05], [2.9, 1.5, 4], b.mat("#101820")));
  b.register("kyuinki", b.box("kyuinki", [0.3, 1.0, 0.3], [2.4, 0.5, 7], b.mat("#a0a8a8")));
  b.sign("sk-s", ["診察室", "本日の診察は終了しました"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#306068", fg: "#e0ffff" });
  b.lamp("sk", [0, 2.5, 3.0], "#f0ffff", 0.09, 6, true);
  b.lamp("sk", [0, 2.5, 7.0], "#f0ffff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sk-hito", [0.0, 0, 8.8], { ...fig, cloth: "#0a0c0c", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sk-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
