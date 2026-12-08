import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 河口の水門管理室（x=-3〜3, z=0〜10）と操作盤。窓の外（z=10の向こう）は黒い川面。
 * 水位計 lv0〜lv3 は切り替え表示。操作盤 gatectl（interact）。外の人影 outside は窓の外の足場に立つ。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a5e5c");
  const wall = b.mat("#8a9490");
  const ceil = b.mat("#6a726e");
  b.room("ctl", [0, 0, 5], 6, 10, 2.8, { floor, wall, ceiling: ceil }, ["n"]);
  b.wallWithGap("window-wall", "x", [0, 0, 10], 6, 2.8, [0, 4.2, 1.2], wall);
  b.box("river", [40, 0.2, 40], [0, -2.5, 25], b.mat("#04080c", { specular: 0.9 }), { collide: false }).isPickable = false;
  b.box("sill", [4.2, 0.1, 1.4], [0, 0.0, 10.7], b.mat("#444"));
  b.box("desk", [4, 0.9, 0.9], [0, 0.45, 9.0], b.mat("#3a3e40"));
  const lv = (n: string, lines: string[], col: string, on: boolean) => { const s = b.sign(n, lines, [0.9, 0.4], [-1.6, 1.35, 8.52], 0, { bg: "#080c10", fg: col, glow: 0.9 }); s.setEnabled(on); };
  lv("lv0", ["水位　2.10 m", "警戒水位まで 0.9m"], "#60ff90", true);
  lv("lv1", ["水位　1.40 m", "↓ 低下中"], "#60ff90", false);
  lv("lv2", ["水位　0.30 m", "↓ 異常低下"], "#ffd040", false);
  lv("lv3", ["水位　―― m", "センサー応答なし"], "#ff3030", false);
  b.sign("gatectl", ["水門　閉鎖"], [0.7, 0.3], [1.6, 1.35, 8.52], 0, { bg: "#102030", fg: "#80c0ff", glow: 0.7 });
  b.sign("log", ["巡視記録", "前任者　不明"], [0.8, 0.4], [-2.95, 1.5, 4], Math.PI / 2 * -1 + Math.PI, { bg: "#e8e0c8", fg: "#222", glow: 0.15 });
  b.lamp("ctl", [0, 2.6, 4], "#e8f0d8", 0.5, 8, true);
  b.lamp("ctl", [0, 2.6, 8], "#e8f0d8", 0.4, 6, true);
  b.lamp("alarm", [0, 2.6, 6], "#ff2010", 0.8, 9, true).light.setEnabled(false);
  const st = { skin: "#98a09e", cloth: "#d8c040", hair: "#050505", eyes: "#000000", height: 1.0 };
  b.figure("outside", [0, 0, 11.0], st, false).rotation.y = Math.PI;
  b.figure("inside", [-1.0, 0, 6.2], { ...st, cloth: "#c8c8c0", longHair: true }, false).rotation.y = Math.PI;
  return {};
};
