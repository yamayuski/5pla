import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 夜の将棋会所。敷地は x=-6〜6, z=0〜16。南(z=0)が入口扉 entry-door。
 * 調べる対象 shogi-board（z≈15）の背後に人影 figure（普段は非表示）、気配用の人影 behind。
 * フック：なし（すべて config のデータで駆動）。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#38342c");
  const wall = b.mat("#544c3c");
  const wood = b.mat("#5a4228");
  const metal = b.mat("#8a9096", { specular: 0.6 });
  const accent = b.mat("#c09040");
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

  b.box("shelf", [2.4, 1.6, 0.5], [-4.5, 0.8, 5], wood);
  b.box("table-a", [1.4, 0.4, 1.4], [3.5, 0.2, 7], wood);
  b.box("table-b", [1.4, 0.4, 1.4], [-3, 0.2, 10], wood);
  b.box("heater", [0.7, 0.9, 0.6], [4.5, 0.45, 12], metal);

  // 調べる対象
  b.box("board-stand", [1.0, 0.4, 1.0], [0, 0.2, 15], b.mat("#a07840"));
  const mach = b.box("board-top", [0.9, 0.15, 1.0], [0, 0.48, 15], accent);
  b.register("shogi-board", mach);

  // 壁の見えない境界
  b.box("edge", [12, 4, 0.2], [0, 2, -0.3], invisible).isVisible = false;

  // 人影
  b.figure("figure", [0, 0, 15.4], { skin: "#c8c8c0", cloth: "#4a2a20", hair: "#050505", eyes: "#000000", longHair: true }, false).rotation.y = Math.PI;
  b.figure("behind", [0, 0, 10], { skin: "#c8c8c0", cloth: "#4a2a20", hair: "#050505", eyes: "#000000", longHair: true }, false).rotation.y = 0;

  b.lamp("front", [0, 2.8, 3], "#fff0d0", 0.7, 10, true);
  b.lamp("back", [0, 2.8, 11], "#fff0d0", 0.7, 10, true);
  b.lamp("back", [3, 2.8, 14], "#fff0d0", 0.5, 8, true);

  return {};
};
