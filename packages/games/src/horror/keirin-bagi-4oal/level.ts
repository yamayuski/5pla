import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 競輪場のバンクと整備ピット（x=-3〜3, z=0〜13）。ゴール線 goal, 自転車ラック rack3, 整備台 seibi, 掲示板 keiji2, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a6058");
  const wall = b.mat("#7a8078");
  const ceil = b.mat("#3a403a");
  b.room("kr", [0, 0, 6.5], 7, 13, 3.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 7, 3.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080a08"), { locked: true, interactive: false });
  b.register("goal", b.box("goal", [5.0, 0.02, 0.3], [0, 0.01, 4], b.mat("#f0f0f0")));
  b.register("rack3", b.box("rack3", [1.6, 0.9, 0.4], [-2.2, 0.45, 6], b.mat("#8a8a90")));
  b.register("seibi", b.box("seibi", [1.0, 0.8, 0.6], [2.4, 0.4, 6.5], b.mat("#6a6a70")));
  b.register("keiji2", b.box("keiji2", [1.4, 0.8, 0.1], [0, 1.8, 12.8], b.mat("#202428")));
  b.sign("kr-s", ["競輪場", "本日の開催は終了しました"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#3a6a3a", fg: "#ffffff" });
  b.lamp("kr", [0, 3.4, 3.9], "#e8f0e0", 0.09, 6, true);
  b.lamp("kr", [0, 3.4, 9.1], "#e8f0e0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("senshu", [1.6, 0, 10.4], { ...fig, cloth: "#202028", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("senshu2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
