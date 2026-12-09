import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 小型漁船の船内（x=-2〜2, z=0〜14）。船室 cabin（z=0〜6）、通路、機関室 engine（z=8〜14）へのハッチ hatch。
 * 窓 win は暗い海。霧笛 group horn。船長 captain は甲板（船室の外）。人影 crew は機関室。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a4a46");
  const wall = b.mat("#6a7a82");
  const ceil = b.mat("#5a666e");
  b.room("cabin", [0, 0, 3.5], 4, 7, 2.3, { floor, wall, ceiling: ceil }, ["n"]);
  b.wallWithGap("bulk", "x", [0, 0, 7], 4, 2.3, [0, 0.9, 1.8], wall);
  b.room("engine", [0, 0, 10.5], 4, 7, 2.3, { floor: b.mat("#2a2a28"), wall: b.mat("#4a4e50"), ceiling: ceil }, ["s"]);
  b.door("hatch", [-0.45, 0, 7], 0.9, 1.8, 0, b.mat("#8a4a2a"), { locked: true, interactive: false });
  b.box("window", [1.2, 0.8, 0.05], [-1.95, 1.4, 3], b.mat("#05080c", { alpha: 0.5 }), { collide: false }).isPickable = false;
  b.box("bunk", [0.9, 0.5, 1.9], [1.5, 0.3, 4.5], b.mat("#7a6a58"));
  b.box("table", [0.8, 0.7, 1.2], [-1.2, 0.35, 5.2], b.mat("#5a4a38"));
  b.box("engine-block", [1.6, 1.0, 2.4], [0, 0.5, 11.5], b.mat("#3a3a38"));
  b.sign("radio", ["無線機", "応答なし"], [0.5, 0.3], [-1.95, 1.7, 5.5], Math.PI / 2, { bg: "#101810", fg: "#60ff80", glow: 0.7 });
  b.sign("engine-sign", ["機関室", "立入注意"], [0.6, 0.25], [0, 2.0, 6.95], 0, { bg: "#f0c820", fg: "#222", glow: 0.45 });
  b.sign("gauge", ["エンジン　停止"], [0.7, 0.2], [1.4, 1.4, 7.5], Math.PI, { bg: "#200808", fg: "#ff6060", glow: 0.7 });
  b.lamp("cabin", [0, 2.1, 3.5], "#ffe0a8", 0.5, 6, true);
  b.lamp("engine", [0, 2.1, 10.5], "#ff7040", 0.5, 6, true).light.setEnabled(false);
  const st = { skin: "#98a0a0", cloth: "#d8a020", hair: "#050505", eyes: "#000000", height: 1.0 };
  b.figure("captain", [-2.0, 0, 3.0], st, false).rotation.y = Math.PI / 2 * 1;
  b.figure("crew", [0, 0, 13.0], { ...st, cloth: "#2a3a4a" }, false).rotation.y = Math.PI;
  return {};
};
