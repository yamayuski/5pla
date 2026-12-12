import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 観覧車の乗り場（x=-3〜3, z=0〜12）。ゴンドラ gondola, 操作盤 sousa, 係員小屋 kakari, 安全バー bar, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#383458");
  const wall = b.mat("#504a78");
  const ceil = b.mat("#1c1830");
  b.room("kg", [0, 0, 6.0], 6, 12, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060410"), { locked: true, interactive: false });
  b.register("gondola", b.box("gondola", [1.2, 1.6, 1.2], [-2.0, 0.8, 3.5], b.mat("#c04080")));
  b.register("sousa", b.box("sousa", [0.7, 1.1, 0.5], [2.5, 0.55, 4.5], b.mat("#707080")));
  b.register("kakari", b.box("kakari", [1.0, 1.8, 1.0], [-2.4, 0.9, 8], b.mat("#505068")));
  b.register("bar", b.box("bar", [1.6, 0.1, 0.1], [2.0, 0.9, 9.5], b.mat("#a0a0a0")));
  b.sign("kg-s", ["観覧車", "最終周　点検中"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#8040c0", fg: "#f0e0ff" });
  b.lamp("kg", [0, 3.0, 3.5999999999999996], "#c8a8ff", 0.09, 6, true);
  b.lamp("kg", [0, 3.0, 8.399999999999999], "#c8a8ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("gondola-h", [1.6, 0, 9.4], { ...fig, cloth: "#a080c0", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("gondola-h2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
