import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 植物園の大温室（x=-3〜3, z=0〜13）。ウツボカズラ utsubo, 散水栓 sansui, 温湿度計 ondo2, 熱帯の鉢 hachi, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#2a4a2a");
  const wall = b.mat("#3a6a3a");
  const ceil = b.mat("#1a321a");
  b.room("sb2", [0, 0, 6.5], 7, 13, 4.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 7, 4.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040a04"), { locked: true, interactive: false });
  b.register("utsubo", b.box("utsubo", [0.8, 1.8, 0.8], [-2.2, 0.9, 4], b.mat("#4a7a3a")));
  b.register("sansui", b.box("sansui", [0.3, 0.5, 0.3], [2.6, 0.25, 3.5], b.mat("#6a8a9a")));
  b.register("ondo2", b.box("ondo2", [0.3, 0.5, 0.1], [2.8, 1.4, 7], b.mat("#c0c8a0")));
  b.register("hachi", b.box("hachi", [1.0, 0.8, 1.0], [-2.4, 0.4, 8.5], b.mat("#8a6a40")));
  b.sign("sb2-s", ["温室", "食虫植物　お手を触れないで"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#2a7a3a", fg: "#ffffff" });
  b.lamp("sb2", [0, 3.8, 3.9], "#c0ffc0", 0.09, 6, true);
  b.lamp("sb2", [0, 3.8, 9.1], "#c0ffc0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ueki", [1.8, 0, 10.4], { ...fig, cloth: "#304a28", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ueki2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
