import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 閉店後の百貨店の迷子センター。敷地は x=-6〜6, z=0〜16。南(z=0)が入口扉 entry-door。
 * 調べる対象 pa-desk（z≈15）の背後に人影 figure（普段は非表示）、気配用の人影 behind。
 * フック：なし（すべて config のデータで駆動）。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#d8c8a8");
  const wall = b.mat("#e8d8c0");
  const wood = b.mat("#a07848");
  const accent = b.mat("#e05060");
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

  b.box("toybox", [1.4, 0.8, 1.0], [-3, 0.4, 6], accent);
  b.box("sofa", [2.4, 0.8, 1.0], [3, 0.4, 8], accent);
  b.box("shelf", [2.0, 1.6, 0.5], [-4.5, 0.8, 11], wood);
  b.box("slide", [1.0, 0.8, 1.6], [4, 0.4, 12], accent);

  // 調べる対象
  b.box("desk-body", [3.0, 1.0, 1.6], [0, 0.5, 15], b.mat("#e8c060"));
  const mach = b.box("pa-desk-mic", [1.0, 0.5, 0.5], [0, 1.1, 14.5], accent);
  b.register("pa-desk", mach);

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
