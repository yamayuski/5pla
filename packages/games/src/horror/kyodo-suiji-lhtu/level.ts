import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 共同炊事場（x=-3〜3, z=0〜8）。コンロ stove-1〜4（奥壁側の台 counter）、火 flame-1〜4（光る小サイン）。
 * 元栓 valve（右壁）、入口 exit-door。人影 cook。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a665e");
  const wall = b.mat("#a8a498");
  const ceil = b.mat("#c8c4b8");
  b.room("kit", [0, 0, 4], 6, 8, 2.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#5a5048"), { locked: true, interactive: false });
  b.box("counter", [5, 0.85, 0.8], [0, 0.43, 7.5], b.mat("#8a8a88"));
  for (let i = 0; i < 4; i++) {
    b.sign("stove-" + (i + 1), [String(i + 1) + "番", ""], [0.4, 0.25], [-1.8 + i * 1.2, 1.2, 7.1], 0, { bg: "#3a3a3a", fg: "#e0e0e0" });
    b.sign("flame-" + (i + 1), ["", ""], [0.3, 0.2], [-1.8 + i * 1.2, 0.95, 7.1], 0, { bg: "#3a7aff", fg: "#3a7aff", glow: 1.0 });
  }
  b.sign("valve", ["ガス元栓", "使用後は必ず閉める"], [0.8, 0.5], [2.95, 1.4, 4], Math.PI / 2, { bg: "#f0e8c8", fg: "#a02020" });
  b.sign("memo", ["火の消し忘れ 今月3回", "炊事当番表 ―― 4番目は空欄"], [1.4, 0.6], [-2.95, 1.6, 4], -Math.PI / 2, { bg: "#f4f0e0", fg: "#222" });
  b.lamp("kit", [0, 2.3, 3], "#ffe8c0", 0.5, 7, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("cook", [0, 0, 6.6], { ...fig, cloth: "#d8d0c0" }, false).rotation.y = Math.PI;
  return {};
};
