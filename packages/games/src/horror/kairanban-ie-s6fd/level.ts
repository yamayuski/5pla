import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 自宅の玄関と居間（x=-4〜4, z=0〜12）。回覧板 board（register）、玄関のドア front（register）、
 * 居間のテーブル table（register）、固定電話 phone（register）、出口 exit-door（勝手口）。
 * 人影 neighbor は玄関の外、wife は居間の奥。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a08868");
  const wall = b.mat("#e0d8c0");
  const ceil = b.mat("#ece4d0");
  b.room("ie", [0, 0, 6.0], 8, 12, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 8, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#5a3a2a"), { locked: true, interactive: false });
  b.register("board", b.box("board", [0.4, 0.05, 0.3], [0, 0.85, 3], b.mat("#6a8a6a")));
  b.box("shoebox", [1.2, 0.8, 0.5], [0, 0.4, 3], b.mat("#8a6a4a"));
  b.register("front", b.box("front", [0.9, 2.0, 0.1], [-3.0, 1.0, 0.1], b.mat("#6a4a2a")));
  b.register("table", b.box("table", [1.6, 0.4, 1.0], [0, 0.2, 8], b.mat("#8a6a3a")));
  b.register("phone", b.box("phone", [0.3, 0.2, 0.3], [3.5, 0.9, 6], b.mat("#e8e0d0")));
  b.box("phone-desk", [0.8, 0.8, 0.6], [3.5, 0.4, 6], b.mat("#6a4a2a"));
  b.sign("order", ["回覧順", "…→ 田中 → 佐藤 → 自宅"], [1.4, 0.4], [-3.95, 1.5, 7], Math.PI / 2, { bg: "#f4f0d8", fg: "#222" });
  b.lamp("ie", [0, 2.5, 3], "#ffe8b8", 0.3, 8, true);
  b.lamp("ie", [0, 2.5, 8.5], "#ffe0a8", 0.25, 8, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("neighbor", [-3.0, 0, 1.2], { ...fig, cloth: "#506050", height: 1.0 }, false);
  b.figure("wife", [0, 0, 11.0], { ...fig, cloth: "#a08090", height: 0.95 }, false).rotation.y = Math.PI;
  return {};
};
