import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 模型室（x=-5〜5, z=0〜13）。ジオラマ台 layout（register）、コントローラー controller（register）、
 * ミニチュアの駅 station（register）、レール、出口 exit-door。人影 doll は台の奥、uncle は壁際の椅子。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#7a6a50");
  const wall = b.mat("#8a8470");
  const ceil = b.mat("#5a5240");
  b.room("moke", [0, 0, 6.5], 10, 13, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 10, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#4a3a2a"), { locked: true, interactive: false });
  b.register("layout", b.box("layout", [4.0, 0.12, 2.6], [0, 0.9, 7], b.mat("#3a6a3a")));
  b.box("layout-leg", [3.6, 0.85, 2.2], [0, 0.43, 7], b.mat("#5a4a3a"));
  b.register("controller", b.box("controller", [0.4, 0.2, 0.3], [-2.4, 1.05, 5.4], b.mat("#222228")));
  b.register("station", b.box("station", [0.6, 0.3, 0.4], [0.8, 1.1, 7], b.mat("#c8b890")));
  b.box("track", [3.4, 0.03, 0.12], [0, 0.97, 7.6], b.mat("#8a8a8a"));
  b.sign("timetable", ["時刻表", "最終　発　00:00"], [1.0, 0.5], [-4.95, 1.8, 6], Math.PI / 2, { bg: "#f4f0d8", fg: "#222" });
  b.lamp("moke", [0, 2.7, 4], "#ffe8c0", 0.3, 8, true);
  b.lamp("moke", [0, 2.7, 10], "#ffe8c0", 0.25, 8, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("doll", [0, 0, 9.4], { ...fig, cloth: "#2a4a8a", height: 0.8 }, false).rotation.y = Math.PI;
  b.figure("uncle", [4.2, 0, 10.5], { ...fig, cloth: "#6a5a4a", height: 0.95 }, false).rotation.y = -Math.PI / 2;
  return {};
};
