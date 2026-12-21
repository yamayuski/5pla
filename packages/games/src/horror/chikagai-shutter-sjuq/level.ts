import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 地下街の通路（x=-3〜3, z=0〜12）。防火シャッター shutter2, 案内図 annai, 噴水 funsui, ベンチ bench5, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a8478");
  const wall = b.mat("#aaa498");
  const ceil = b.mat("#5a5448");
  b.room("cs2", [0, 0, 6.0], 6, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#12100c"), { locked: true, interactive: false });
  b.register("shutter2", b.box("shutter2", [2.4, 2.4, 0.15], [0, 1.2, 3.5], b.mat("#808078")));
  b.register("annai", b.box("annai", [1.0, 1.2, 0.1], [2.8, 1.4, 5.5], b.mat("#2a4a7a")));
  b.register("funsui", b.box("funsui", [1.2, 0.5, 1.2], [-1.8, 0.25, 7], b.mat("#a0a0a0")));
  b.register("bench5", b.box("bench5", [1.4, 0.5, 0.5], [2.2, 0.25, 8.5], b.mat("#6a5a40")));
  b.sign("cs2-s", ["地下街", "閉店　防火シャッター作動試験中"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#a05020", fg: "#fff0d8" });
  b.lamp("cs2", [0, 2.8, 3.5999999999999996], "#f0e8c8", 0.09, 6, true);
  b.lamp("cs2", [0, 2.8, 8.399999999999999], "#f0e8c8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hito10", [0, 0, 9.4], { ...fig, cloth: "#383430", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hito11", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
