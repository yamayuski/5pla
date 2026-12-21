import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 学校の給食室（x=-3〜3, z=0〜12）。大鍋 oonabe, 白衣のハンガー hakui, 配膳台 haizen, 冷蔵庫 reizouko4, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#d8d8d0");
  const wall = b.mat("#a8a8a0");
  const ceil = b.mat("#c8c8c0");
  b.room("ky2", [0, 0, 6.0], 6, 12, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#06060a"), { locked: true, interactive: false });
  b.register("oonabe", b.box("oonabe", [1.2, 0.9, 1.2], [-2.0, 0.45, 4], b.mat("#a0a0a0")));
  b.register("hakui", b.box("hakui", [1.6, 1.6, 0.2], [2.6, 1.2, 5], b.mat("#f0f0f0")));
  b.register("haizen", b.box("haizen", [1.8, 0.9, 0.8], [-1.5, 0.45, 8], b.mat("#b8b8b0")));
  b.register("reizouko4", b.box("reizouko4", [0.9, 1.8, 0.8], [2.4, 0.9, 9], b.mat("#e0e0e0")));
  b.sign("ky2-s", ["給食室", "明日の献立　カレー"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#6a8a6a", fg: "#ffffff" });
  b.lamp("ky2", [0, 3.0, 3.5999999999999996], "#f0f0e0", 0.09, 6, true);
  b.lamp("ky2", [0, 3.0, 8.399999999999999], "#f0f0e0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("chourishi", [1.6, 0, 9.8], { ...fig, cloth: "#f0f0f0", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("chourishi2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
