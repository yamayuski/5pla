import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 小学校の給食室（x=-3.5〜3.5, z=0〜12）。大鍋 onabe, ホワイトボード board, 冷蔵庫 reizoko, 配膳ワゴン wagon, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#c8d0c8");
  const wall = b.mat("#d8e0d8");
  const ceil = b.mat("#788078");
  b.room("kk", [0, 0, 6.0], 7, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 7, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040504"), { locked: true, interactive: false });
  b.register("onabe", b.box("onabe", [1.2, 1.0, 1.2], [-2.4, 0.5, 3.0], b.mat("#a0a8a8")));
  b.register("board", b.box("board", [1.6, 1.0, 0.1], [2.2, 1.6, 0.2], b.mat("#e8e8e0")));
  b.register("reizoko", b.box("reizoko", [1.0, 2.0, 0.8], [3.0, 1.0, 6], b.mat("#c0c8c8")));
  b.register("wagon", b.box("wagon", [1.0, 0.9, 0.6], [-2.3, 0.45, 8.5], b.mat("#909898")));
  b.sign("kk-s", ["給食室", "明日の献立　確認後　施錠のこと"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#305040", fg: "#f0fff0" });
  b.lamp("kk", [0, 2.8, 3.5999999999999996], "#f0fff0", 0.09, 6, true);
  b.lamp("kk", [0, 2.8, 8.399999999999999], "#f0fff0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kk-hito", [0.0, 0, 10.5], { ...fig, cloth: "#0a0c0a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kk-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
