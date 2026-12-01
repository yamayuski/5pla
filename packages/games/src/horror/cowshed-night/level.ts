import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 夜の古い牛舎。敷地は x=-6〜6, z=0〜16。南(z=0)が入口扉 entry-door。
 * 調べる対象 straw-pile（z≈15）の背後に人影 figure（普段は非表示）、気配用の人影 behind。
 * フック：なし（すべて config のデータで駆動）。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a4a30");
  const wall = b.mat("#6a5a40");
  const wood = b.mat("#3a2c18");
  const accent = b.mat("#c8a858");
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

  b.box("stall-l", [0.3, 1.4, 4], [-3, 0.7, 6], wood);
  b.box("stall-r", [0.3, 1.4, 4], [3, 0.7, 6], wood);
  b.box("trough", [3, 0.5, 0.8], [0, 0.25, 10], wood);
  b.box("bale", [1.2, 0.8, 1.2], [-4.5, 0.4, 12], accent);

  // 調べる対象
  b.box("straw-body", [3.2, 1.2, 2], [0, 0.6, 15], b.mat("#b89848"));
  const mach = b.box("straw-heap", [1.8, 1.0, 0.6], [0, 0.7, 13.9], b.mat("#c8a858"));
  b.register("straw-pile", mach);

  // 壁の見えない境界
  b.box("edge", [12, 4, 0.2], [0, 2, -0.3], invisible).isVisible = false;

  // 人影
  b.figure("figure", [0, 0, 15.4], { skin: "#c8c8c0", cloth: "#4a2a20", hair: "#050505", eyes: "#000000", longHair: true }, false).rotation.y = Math.PI;
  b.figure("behind", [0, 0, 10], { skin: "#c8c8c0", cloth: "#4a2a20", hair: "#050505", eyes: "#000000", longHair: true }, false).rotation.y = 0;

  b.lamp("front", [0, 2.8, 3], "#ffe0a0", 0.7, 10, true);
  b.lamp("back", [0, 2.8, 11], "#ffe0a0", 0.7, 10, true);
  b.lamp("back", [3, 2.8, 14], "#ffe0a0", 0.5, 8, true);

  return {};
};
