import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 窓拭きゴンドラ（x=-1.6〜1.6, z=0〜3）と、ビルの外壁（z=3.2、ガラス窓の並び）。
 * 窓 w1〜w4 の内側に人影 in1〜in4。ゴンドラは壁面を上下するように見せるため、窓の看板 f1〜f4（階数）を切り替える。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const metal = b.mat("#5a5e62", { specular: 0.5 });
  const glass = b.mat("#101820", { alpha: 0.55, specular: 0.9 });
  b.box("deck", [3.4, 0.15, 3.2], [0, -0.075, 1.6], metal);
  b.box("rail-s", [3.4, 1.1, 0.08], [0, 0.55, 0.05], metal);
  b.box("rail-w", [0.08, 1.1, 3.2], [-1.7, 0.55, 1.6], metal);
  b.box("rail-e", [0.08, 1.1, 3.2], [1.7, 0.55, 1.6], metal);
  b.box("rail-n-l", [1.1, 1.1, 0.08], [-1.15, 0.55, 3.15], metal);
  b.box("rail-n-r", [1.1, 1.1, 0.08], [1.15, 0.55, 3.15], metal);
  b.box("wall", [14, 14, 0.4], [0, 4.5, 3.8], b.mat("#6a7078"));
  for (let i = 0; i < 4; i++) {
    const x = -2.4 + i * 1.6;
    b.box(`window-${i + 1}`, [1.3, 1.5, 0.08], [x, 1.4, 3.55], glass, { collide: false }).isPickable = false;
    b.box(`frame-${i + 1}`, [1.4, 1.6, 0.05], [x, 1.4, 3.6], b.mat("#202428"), { collide: false });
  }
  b.sign("floor", ["34F"], [0.5, 0.25], [-1.6, 2.4, 3.5], 0, { bg: "#101010", fg: "#ffa030", glow: 0.8 });
  b.sign("squeegee", ["窓を拭く"], [0.5, 0.2], [0, 1.0, 3.12], Math.PI * 0, { bg: "#204030", fg: "#c0ffd0", glow: 0.6 });
  b.sign("rope", ["ロープ　点検"], [0.5, 0.2], [1.62, 1.2, 1.5], -Math.PI / 2 + 0 + Math.PI, { bg: "#d8d8c0", fg: "#222", glow: 0.3 });
  b.box("sky", [80, 0.1, 60], [0, -40, 30], b.mat("#05080c"), { collide: false }).isPickable = false;
  b.lamp("lift", [0, 2.2, 1.5], "#ffe8c0", 0.4, 6, true);
  b.lamp("in", [0, 2.0, 5.2], "#fff4d8", 0.5, 8, true).light.setEnabled(false);
  const st = { skin: "#a8aaa6", cloth: "#28303a", hair: "#050505", eyes: "#000000", height: 1.0 };
  for (let i = 0; i < 4; i++) {
    const x = -2.4 + i * 1.6;
    b.figure(`in${i + 1}`, [x, 0.3, 4.6], { ...st, longHair: i % 2 === 0 }, false).rotation.y = 0;
  }
  b.figure("hand", [0.6, 0.2, 3.3], { ...st, cloth: "#d0d0c8", height: 1.05 }, false).rotation.y = 0;
  return {};
};
