import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 夜の製氷所の冷蔵庫。敷地は x=-6〜6, z=0〜16。南(z=0)が入口扉 entry-door。
 * 調べる対象 ice-block（z≈15）の背後に人影 figure（普段は非表示）、気配用の人影 behind。
 * フック：なし（すべて config のデータで駆動）。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#7a8a96");
  const wall = b.mat("#a0b0bc");
  const metal = b.mat("#8a9096", { specular: 0.6 });
  const accent = b.mat("#60c0f0");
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

  b.box("ice-a", [1.2, 1.4, 1.2], [-4, 0.7, 6], wall);
  b.box("ice-b", [1.0, 1.0, 1.0], [4, 0.5, 8], wall);
  b.box("cart", [1.6, 0.9, 0.8], [-3.5, 0.45, 11], metal);
  b.box("pipe", [0.3, 2.4, 0.3], [4.8, 1.2, 12], metal);

  // 調べる対象
  b.box("ice-body", [1.8, 2.0, 1.2], [0, 1.0, 15], b.mat("#c8e4f4", { specular: 0.8 }));
  const mach = b.box("ice-core", [0.8, 1.4, 0.3], [0, 1.0, 14.35], accent);
  b.register("ice-block", mach);

  // 壁の見えない境界
  b.box("edge", [12, 4, 0.2], [0, 2, -0.3], invisible).isVisible = false;

  // 人影
  b.figure("figure", [0, 0, 15.4], { skin: "#c8c8c0", cloth: "#4a2a20", hair: "#050505", eyes: "#000000", longHair: true }, false).rotation.y = Math.PI;
  b.figure("behind", [0, 0, 10], { skin: "#c8c8c0", cloth: "#4a2a20", hair: "#050505", eyes: "#000000", longHair: true }, false).rotation.y = 0;

  b.lamp("front", [0, 2.8, 3], "#e0f4ff", 0.7, 10, true);
  b.lamp("back", [0, 2.8, 11], "#e0f4ff", 0.7, 10, true);
  b.lamp("back", [3, 2.8, 14], "#e0f4ff", 0.5, 8, true);

  return {};
};
