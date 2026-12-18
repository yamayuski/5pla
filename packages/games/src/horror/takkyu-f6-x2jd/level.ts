import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 公民館の卓球室（x=-3〜3, z=0〜12）。卓球台 taikyu, スコア板 score, ラケット racket, ボール籠 kago。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#b0b4a0");
  const wall = b.mat("#a8ac98");
  const ceil = b.mat("#505c48");
  b.room("tk", [0, 0, 6.0], 6, 12, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010101"), { locked: true, interactive: false });
  b.register("taikyu", b.box("taikyu", [1.5, 0.8, 2.7], [0, 0.4, 4], b.mat("#2c5c48")));
  b.register("score", b.box("score", [0.1, 0.7, 0.9], [-2.95, 1.8, 6], b.mat("#303030")));
  b.register("racket", b.box("racket", [0.1, 0.3, 0.2], [2.0, 0.9, 8], b.mat("#c04040")));
  b.register("kago", b.box("kago", [0.5, 0.4, 0.5], [-2.2, 0.2, 9.5], b.mat("#a0a0a0")));
  b.sign("tk-s", ["卓球室", "勝敗は　持ち帰らないこと"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#384030", fg: "#f0f0d8" });
  b.lamp("tk", [0, 3.0, 3.5999999999999996], "#f0f0d0", 0.09, 6, true);
  b.lamp("tk", [0, 3.0, 8.399999999999999], "#f0f0d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("tk-hito", [0.0, 0, 10.4], { ...fig, cloth: "#060804", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("tk-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
