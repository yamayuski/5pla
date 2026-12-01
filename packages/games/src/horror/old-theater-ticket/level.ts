import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 閉館した映画館の映写室。敷地は x=-6〜6, z=0〜16。南(z=0)が入口扉 entry-door。
 * 調べる対象 projector（z≈15）の背後に人影 figure（普段は非表示）、気配用の人影 behind。
 * フック：なし（すべて config のデータで駆動）。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#2a2428");
  const wall = b.mat("#3a3438");
  const wood = b.mat("#4a2a2a");
  const metal = b.mat("#8a9096", { specular: 0.6 });
  const dark = b.mat("#1a1a1c");
  const accent = b.mat("#e0c040");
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

  b.box("reel-a", [0.8, 1.4, 0.8], [-4, 0.7, 7], dark);
  b.box("shelf", [2.4, 1.8, 0.5], [4.5, 0.9, 9], wood);
  b.box("desk", [2.0, 0.9, 1.0], [-3.5, 0.45, 12], wood);
  b.box("cans", [1.0, 0.6, 1.0], [3.5, 0.3, 5], metal);

  // 調べる対象
  b.box("proj-body", [2.0, 1.2, 1.2], [0, 0.6, 15], b.mat("#8a9096", { specular: 0.6 }));
  const mach = b.box("proj-lens", [0.6, 0.6, 0.6], [0, 1.3, 14.4], accent);
  b.register("projector", mach);

  // 壁の見えない境界
  b.box("edge", [12, 4, 0.2], [0, 2, -0.3], invisible).isVisible = false;

  // 人影
  b.figure("figure", [0, 0, 15.4], { skin: "#c8c8c0", cloth: "#4a2a20", hair: "#050505", eyes: "#000000", longHair: true }, false).rotation.y = Math.PI;
  b.figure("behind", [0, 0, 10], { skin: "#c8c8c0", cloth: "#4a2a20", hair: "#050505", eyes: "#000000", longHair: true }, false).rotation.y = 0;

  b.lamp("front", [0, 2.8, 3], "#fff0c0", 0.7, 10, true);
  b.lamp("back", [0, 2.8, 11], "#fff0c0", 0.7, 10, true);
  b.lamp("back", [3, 2.8, 14], "#fff0c0", 0.5, 8, true);

  return {};
};
