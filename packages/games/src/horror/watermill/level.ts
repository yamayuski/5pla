import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 夜の水車小屋。敷地は x=-6〜6, z=0〜16。南(z=0)が入口扉 entry-door。
 * 調べる対象 mill-stone（z≈15）の背後に人影 figure（普段は非表示）、気配用の人影 behind。
 * フック：なし（すべて config のデータで駆動）。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#3a3830");
  const wall = b.mat("#585448");
  const wood = b.mat("#4a3a22");
  const accent = b.mat("#c0b090");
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

  b.box("sacks-a", [1.4, 1.0, 1.0], [-4, 0.5, 6], wood);
  b.box("sacks-b", [1.4, 1.4, 1.0], [4, 0.7, 9], wood);
  b.box("bench", [2.0, 0.6, 0.8], [-3.5, 0.3, 11], wood);
  b.box("beam", [0.4, 2.6, 0.4], [4.8, 1.3, 12], wood);

  // 調べる対象
  b.box("mill-base", [1.6, 0.8, 1.6], [0, 0.4, 15], b.mat("#808078"));
  const mach = b.box("mill-top", [1.4, 0.3, 1.4], [0, 0.95, 15], accent);
  b.register("mill-stone", mach);

  // 壁の見えない境界
  b.box("edge", [12, 4, 0.2], [0, 2, -0.3], invisible).isVisible = false;

  // 人影
  b.figure("figure", [0, 0, 15.4], { skin: "#c8c8c0", cloth: "#4a2a20", hair: "#050505", eyes: "#000000", longHair: true }, false).rotation.y = Math.PI;
  b.figure("behind", [0, 0, 10], { skin: "#c8c8c0", cloth: "#4a2a20", hair: "#050505", eyes: "#000000", longHair: true }, false).rotation.y = 0;

  b.lamp("front", [0, 2.8, 3], "#fff4dc", 0.7, 10, true);
  b.lamp("back", [0, 2.8, 11], "#fff4dc", 0.7, 10, true);
  b.lamp("back", [3, 2.8, 14], "#fff4dc", 0.5, 8, true);

  return {};
};
