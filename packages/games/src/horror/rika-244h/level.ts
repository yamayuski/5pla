import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 理科準備室（x=-3.5〜3.5, z=0〜10）。標本棚 shelf（interact：数える）、瓶 jar1〜jar3（look）、人体模型 model。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  b.room("lab", [0, 0, 5], 7, 10, 2.7, { floor: b.mat("#8a8068"), wall: b.mat("#c8c4b0"), ceiling: b.mat("#a8a490") }, []);
  b.box("table", [2.4, 0.8, 1.0], [-1.5, 0.4, 3], b.mat("#5a4a38"));
  b.box("shelfbox", [3.0, 2.0, 0.5], [0, 1.0, 9.6], b.mat("#4a3a2a"));
  b.sign("shelf", ["標本棚", "標本　数える"], [0.9, 0.3], [0, 1.5, 9.32], Math.PI, { bg: "#d8d0b8", fg: "#221", glow: 0.35 });
  b.sign("count", ["標本　12本"], [0.6, 0.2], [-1.0, 1.0, 9.32], Math.PI, { bg: "#e8e0c0", fg: "#221", glow: 0.3 });
  [-1.0, 0.0, 1.0].forEach((x, i) => {
    b.sign(`jar${i + 1}`, ["ラベル"], [0.3, 0.45], [x, 1.9, 9.32], Math.PI, { bg: "#a8c8a0", fg: "#223", glow: 0.35 });
  });
  b.sign("note", ["実験記録　ご自由に"], [0.7, 0.3], [3.45, 1.4, 4], -Math.PI / 2, { bg: "#e8e8e0", fg: "#222", glow: 0.3 });
  b.lamp("lab", [0, 2.5, 3], "#e0f0e0", 0.5, 8, true);
  b.lamp("lab", [0, 2.5, 7], "#e0f0e0", 0.4, 7, true);
  b.lamp("jar", [0, 2.0, 9], "#60ff90", 0.8, 5, true).light.setEnabled(false);
  const st = { skin: "#9ea29a", cloth: "#2a2a30", hair: "#050505", eyes: "#000000", height: 1.0, longHair: true };
  b.figure("model", [-3.0, 0, 8.5], { ...st, skin: "#d8b8a0", cloth: "#d8b8a0", hair: "#d8b8a0", longHair: false }, false).rotation.y = Math.PI;
  b.figure("teacher", [1.5, 0, 5.0], { ...st, cloth: "#e8e8e0" }, false).rotation.y = 0;
  return {};
};
