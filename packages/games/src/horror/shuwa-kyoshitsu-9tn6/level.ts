import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 公民館の和室兼教室（x=-5〜5, z=0〜13）。ホワイトボード board（register）、机 desk-0〜2、
 * 窓の外のテラス（人影 teacher は窓際）、出口 exit-door。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#b9a98a");
  const wall = b.mat("#e6e2d4");
  const ceil = b.mat("#efece2");
  b.room("kyoshitsu", [0, 0, 6.5], 10, 13, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 10, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#6a5a4a"), { locked: true, interactive: false });
  b.register("board", b.box("board", [3.2, 1.2, 0.08], [0, 1.6, 12.9], b.mat("#f4f4f0")));
  b.sign("board-text", ["今日の例文①", "「ありがとう」"], [3.0, 1.0], [0, 1.6, 12.84], Math.PI, { bg: "#f8f8f0", fg: "#222" });
  for (let i = 0; i < 3; i++) {
    b.box("desk-" + i, [2.4, 0.72, 0.6], [i === 1 ? 0 : (i - 1) * 3, 0.36, 5 + i * 2], b.mat("#8a7a5a"));
  }
  b.sign("notice", ["サークルの約束", "声は出さないこと"], [1.4, 0.5], [-4.95, 1.8, 6], Math.PI / 2, { bg: "#fff8d8", fg: "#222" });
  b.lamp("kyoshitsu", [0, 2.9, 4], "#fff8e8", 0.45, 9, true);
  b.lamp("kyoshitsu", [0, 2.9, 10], "#fff8e8", 0.45, 9, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("teacher", [4.2, 0, 8], { ...fig, cloth: "#e8e4dc", height: 1.05 }, false).rotation.y = -Math.PI / 2;
  b.figure("outer", [-4.2, 0, 11], { ...fig, cloth: "#202030" }, false).rotation.y = Math.PI / 2;
  return {};
};
