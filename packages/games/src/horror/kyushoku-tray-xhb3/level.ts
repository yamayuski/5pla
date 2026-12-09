import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 学校の給食室（x=-4〜4, z=0〜12）。配膳台 table（長いテーブル）、トレイ tray-1〜4、
 * 大鍋 pot（register）、献立表 menu、冷蔵庫 fridge、出口 exit-door。人影 cook は鍋の陰、kid は台の端。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a8aca8");
  const wall = b.mat("#e4e8e0");
  const ceil = b.mat("#f0f2ec");
  b.room("kitchen", [0, 0, 6], 8, 12, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 8, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#5a7a8a"), { locked: true, interactive: false });
  b.box("table", [5, 0.8, 1.0], [0, 0.4, 6], b.mat("#c8ccc8"));
  for (let i = 0; i < 4; i++) {
    b.register("tray-" + (i + 1), b.box("tray-" + (i + 1), [0.6, 0.04, 0.4], [-1.8 + i * 1.2, 0.82, 6], b.mat("#e8a830"), { collide: false }));
  }
  b.register("pot", b.cylinder("pot", 0.9, 1.0, [3, 0.45, 10], b.mat("#8a8a90")));
  b.register("fridge", b.box("fridge", [1.0, 1.8, 0.8], [-3.3, 0.9, 11.5], b.mat("#c8d0d4")));
  b.sign("menu", ["今日の献立", "カレー　牛乳　（欠席　0）"], [1.4, 0.6], [-3.95, 1.6, 5], Math.PI / 2, { bg: "#f8f4e0", fg: "#222" });
  b.sign("count", ["配膳　三十一名分"], [1.0, 0.3], [0, 2.3, 11.9], Math.PI, { bg: "#f0f0e0", fg: "#222" });
  b.lamp("kitchen", [0, 2.6, 4], "#f4fff4", 0.5, 8, true);
  b.lamp("kitchen", [0, 2.6, 9], "#f4fff4", 0.5, 8, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("cook", [3, 0, 10.8], { ...fig, cloth: "#f0f0f0", height: 1.1 }, false).rotation.y = Math.PI;
  b.figure("kid", [2.8, 0, 7], { ...fig, cloth: "#a0c0e0", height: 0.7 }, false).rotation.y = -Math.PI / 2;
  return {};
};
