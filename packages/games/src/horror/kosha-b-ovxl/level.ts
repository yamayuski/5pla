import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 団地の地下ポンプ室（x=-2〜2, z=0〜10）。給水ポンプ pump, 圧力計 atsu, 作業日誌 nisshi, 配管のバルブ valve, 階段室 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#7a7e7e");
  const wall = b.mat("#5a5e5e");
  const ceil = b.mat("#14181a");
  b.room("kb2", [0, 0, 5.0], 4, 10, 2.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010202"), { locked: true, interactive: false });
  b.register("pump", b.box("pump", [1.2, 0.9, 0.8], [-1.2, 0.45, 2.8], b.mat("#406070")));
  b.register("atsu", b.box("atsu", [0.3, 0.3, 0.15], [1.9, 1.4, 4.4], b.mat("#d0d0c0")));
  b.register("nisshi", b.box("nisshi", [0.5, 0.1, 0.4], [-1.7, 0.9, 6.4], b.mat("#d8d0b0")));
  b.register("valve", b.box("valve", [0.4, 0.4, 0.2], [1.8, 1.2, 8.2], b.mat("#a03020")));
  b.sign("kb2-s", ["ポンプ室", "断水時は　管理室へ連絡"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#14181a", fg: "#c8e8ff" });
  b.lamp("kb2", [0, 2.3, 3.0], "#c8e8ff", 0.09, 6, true);
  b.lamp("kb2", [0, 2.3, 7.0], "#c8e8ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kb2-hito", [0.0, 0, 8.4], { ...fig, cloth: "#020304", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kb2-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
