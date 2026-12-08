import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 祭り前の神輿蔵。敷地は x=-6〜6, z=0〜16。南(z=0)が入口扉 entry-door。
 * 調べる対象 mikoshi-door（z≈15）の背後に人影 figure（普段は非表示）、気配用の人影 behind。
 * フック：なし（すべて config のデータで駆動）。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#2e2a28");
  const wall = b.mat("#46403a");
  const wood = b.mat("#4a3220");
  const accent = b.mat("#d0a030");
  const invisible = b.mat("#000000");

  b.box("ground", [12, 0.2, 16], [0, -0.1, 8], floor);
  b.box("ceiling", [12, 0.2, 16], [0, 3.1, 8], wall, { collide: false });
  b.box("wall-w", [0.2, 3, 16], [-6, 1.5, 8], wall);
  b.box("wall-e", [0.2, 3, 16], [6, 1.5, 8], wall);
  b.box("wall-s-l", [4.9, 3, 0.2], [-3.55, 1.5, 0], wall);
  b.box("wall-s-r", [4.9, 3, 0.2], [3.55, 1.5, 0], wall);
  b.box("wall-n", [12, 3, 0.2], [0, 1.5, 16], wall);

  b.door("entry-door", [-1.1, 0, 0], 2.2, 2.4, Math.PI / 2, b.mat("#4a4a52"), {
    open: true,
    interactive: false,
  });

  b.box("pole-a", [3.0, 0.2, 0.2], [-3, 0.3, 6], wood);
  b.box("pole-b", [3.0, 0.2, 0.2], [3, 0.3, 8], wood);
  b.box("drum", [1.2, 1.2, 1.2], [-4, 0.6, 11], wood);
  b.box("crate", [0.9, 0.7, 0.9], [4.5, 0.35, 12], wood);

  // 調べる対象
  b.box("mikoshi-body", [1.8, 1.4, 1.8], [0, 0.7, 15], b.mat("#c0a030", { specular: 0.6 }));
  const mach = b.box("mikoshi-gate", [0.8, 0.9, 0.1], [0, 1.0, 14.05], accent);
  b.register("mikoshi-door", mach);

  // 壁の見えない境界
  b.box("edge", [12, 4, 0.2], [0, 2, -0.3], invisible).isVisible = false;

  // 人影
  b.figure("figure", [0, 0, 15.4], { skin: "#c8c8c0", cloth: "#4a2a20", hair: "#050505", eyes: "#000000", longHair: true }, false).rotation.y = Math.PI;
  b.figure("behind", [0, 0, 10], { skin: "#c8c8c0", cloth: "#4a2a20", hair: "#050505", eyes: "#000000", longHair: true }, false).rotation.y = 0;

  b.lamp("front", [0, 2.8, 3], "#ffe8c0", 0.7, 10, true);
  b.lamp("back", [0, 2.8, 11], "#ffe8c0", 0.7, 10, true);
  b.lamp("back", [3, 2.8, 14], "#ffe8c0", 0.5, 8, true);

  return {};
};
