import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 夜のロープウェイ山麓駅。敷地は x=-6〜6, z=0〜16。南(z=0)が入口扉 entry-door。
 * 調べる対象 ropeway-panel（z≈15）の背後に人影 figure（普段は非表示）、気配用の人影 behind。
 * フック：なし（すべて config のデータで駆動）。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#22282c");
  const wall = b.mat("#3a4854");
  const wood = b.mat("#2c3a44");
  const metal = b.mat("#8a9096", { specular: 0.6 });
  const accent = b.mat("#a0c8e0");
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

  b.box("ropewaypanel-a", [2.4, 1.4, 0.6], [-4.5, 0.7, 5], metal);
  b.box("ropewaypanel-b", [2.4, 1.4, 0.6], [4.5, 0.7, 8], metal);
  b.box("counter", [3.0, 0.9, 0.8], [-3, 0.45, 11], wood);
  b.box("box", [0.9, 0.6, 0.9], [4.5, 0.3, 12], wood);

  // 調べる対象
  b.box("ropeway-panel-base", [1.6, 0.8, 0.8], [0, 0.4, 15], b.mat("#503a2a"));
  const mach = b.box("ropeway-panel-top", [0.6, 0.3, 0.5], [0, 0.95, 15], accent);
  b.register("ropeway-panel", mach);

  // 壁の見えない境界
  b.box("edge", [12, 4, 0.2], [0, 2, -0.3], invisible).isVisible = false;

  // 人影
  b.figure("figure", [0, 0, 15.4], { skin: "#c8c8c0", cloth: "#4a2a20", hair: "#050505", eyes: "#000000", longHair: true }, false).rotation.y = Math.PI;
  b.figure("behind", [0, 0, 10], { skin: "#c8c8c0", cloth: "#4a2a20", hair: "#050505", eyes: "#000000", longHair: true }, false).rotation.y = 0;

  b.lamp("front", [0, 2.8, 3], "#f0faff", 0.7, 10, true);
  b.lamp("back", [0, 2.8, 11], "#f0faff", 0.7, 10, true);
  b.lamp("back", [3, 2.8, 14], "#f0faff", 0.5, 8, true);

  return {};
};
