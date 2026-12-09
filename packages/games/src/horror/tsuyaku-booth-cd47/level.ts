import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 通訳ブース（x=-2〜2, z=0〜4）と会議場ホール（x=-8〜8, z=4〜20）。ブースとホールの間は窓ガラス（isPickable=false）。
 * 操作卓 console（register）、チャンネル表示 channel、壇上 podium、客席 seat-0〜3、出口 exit-door（ブース側面）。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a4a52");
  const wall = b.mat("#2e2e36");
  const ceil = b.mat("#1e1e26");
  b.room("booth", [0, 0, 2], 4, 4, 2.6, { floor, wall, ceiling: ceil }, ["s", "n"]);
  b.wallWithGap("bentr", "x", [0, 0, 0], 4, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#5a5a64"), { locked: true, interactive: false });
  b.room("hall", [0, 0, 12], 16, 16, 5.0, { floor: b.mat("#5a2a2a"), wall: b.mat("#3a3238"), ceiling: b.mat("#26222a") }, ["s"]);
  const glass = b.box("glass", [4, 1.4, 0.05], [0, 1.6, 4], b.mat("#aaccdd"));
  glass.isPickable = false;
  b.register("console", b.box("console", [1.4, 0.2, 0.5], [0, 0.95, 1.2], b.mat("#222228")));
  b.sign("channel", ["チャンネル　1", "日本語 → 英語"], [0.8, 0.3], [0, 1.2, 1.4], Math.PI, { bg: "#101010", fg: "#58e0a8", glow: 0.7 });
  b.register("podium", b.box("podium", [1.0, 1.1, 0.6], [0, 0.55, 18], b.mat("#6a4a3a")));
  for (let i = 0; i < 4; i++) {
    b.box("seat-" + i, [1.0, 0.9, 0.9], [-5 + i * 3.3, 0.45, 9 + (i % 2) * 2], b.mat("#7a2a3a"));
  }
  b.sign("screen", ["本日の議題", "ご出席の皆さま"], [4, 1.8], [0, 3.0, 19.9], Math.PI, { bg: "#f0f0f0", fg: "#222" });
  b.lamp("hall", [0, 4.8, 10], "#ffe8c0", 0.3, 14, true);
  b.lamp("hall", [0, 4.8, 16], "#ffe8c0", 0.3, 14, true);
  b.lamp("booth", [0, 2.5, 2], "#a0c0ff", 0.4, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("speaker", [0, 0, 18.8], { ...fig, cloth: "#f0f0f0", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("listener", [-1.8, 0, 11], { ...fig, cloth: "#202028" }, false).rotation.y = 0;
  return {};
};
