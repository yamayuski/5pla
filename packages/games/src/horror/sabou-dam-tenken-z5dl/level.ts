import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 砂防ダムの点検通路（x=-3〜3, z=0〜13）。水位計 suii2, 排水孔 haisui2, 点検灯 tenkentou, 手すり tesuri, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#585c5c");
  const wall = b.mat("#787c7c");
  const ceil = b.mat("#2c3030");
  b.room("sb", [0, 0, 6.5], 6, 13, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080a0a"), { locked: true, interactive: false });
  b.register("suii2", b.box("suii2", [0.4, 1.6, 0.2], [-2.7, 0.8, 3], b.mat("#807868")));
  b.register("haisui2", b.box("haisui2", [0.6, 0.6, 0.1], [2.9, 0.5, 5], b.mat("#202828")));
  b.register("tenkentou", b.box("tenkentou", [0.3, 0.3, 0.3], [-2.5, 2.2, 8], b.mat("#e0e0a0")));
  b.register("tesuri", b.box("tesuri", [0.1, 0.9, 3.0], [2.8, 0.9, 9], b.mat("#808888")));
  b.sign("sb-s", ["点検通路", "豪雨後　点検中"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#486068", fg: "#f0ffff" });
  b.lamp("sb", [0, 2.4, 3.9], "#c0e0e8", 0.09, 6, true);
  b.lamp("sb", [0, 2.4, 9.1], "#c0e0e8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("doro-h", [1.6, 0, 10.6], { ...fig, cloth: "#403830", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("doro-h2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
