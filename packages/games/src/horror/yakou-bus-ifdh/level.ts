import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 深夜バス車内（x=-1.3〜1.3, z=0〜14 の細長い車両）。運転席 cab（z=0）、後部の降車ボタン btn-1〜3、
 * 行先表示 dest、前扉 front-door（運転席横）。人影 rider は最後尾座席。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a4a48");
  const wall = b.mat("#8a9a98");
  const ceil = b.mat("#b4b8b4");
  const seat = b.mat("#3a5a7a");
  b.room("bus", [0, 0, 7], 2.8, 14, 2.3, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("front", "x", [0, 0, 0], 2.8, 2.3, [0.5, 0.9, 2.0], wall);
  b.door("front-door", [0.05, 0, 0], 0.9, 2.0, 0, b.mat("#6a7a8a"), { locked: true, interactive: false });
  for (let i = 0; i < 5; i++) {
    b.box("seat-l" + i, [0.5, 0.5, 0.5], [-0.9, 0.3, 3 + i * 2], seat, { collide: false });
    b.box("seat-r" + i, [0.5, 0.5, 0.5], [0.9, 0.3, 3 + i * 2], seat, { collide: false });
  }
  for (let i = 0; i < 3; i++) {
    b.sign("btn-" + (i + 1), ["とまります"], [0.3, 0.15], [-1.35, 1.3, 5 + i * 3], Math.PI / 2, { bg: "#e83030", fg: "#fff", glow: 0.3 });
  }
  b.sign("dest", ["次は　終点　行先　不明"], [1.0, 0.2], [0, 2.1, 13.9], Math.PI, { bg: "#101010", fg: "#ff9a3c", glow: 0.9 });
  b.sign("fare", ["運賃表", "整理券　０番"], [0.6, 0.3], [1.35, 1.6, 4], -Math.PI / 2, { bg: "#f0f0e0", fg: "#222" });
  b.lamp("bus", [0, 2.1, 4], "#f4f4d8", 0.5, 7, true);
  b.lamp("bus", [0, 2.1, 10], "#f4f4d8", 0.5, 7, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("rider", [0, 0, 13.0], { ...fig, cloth: "#2a2830", longHair: true }, false).rotation.y = Math.PI;
  return {};
};
