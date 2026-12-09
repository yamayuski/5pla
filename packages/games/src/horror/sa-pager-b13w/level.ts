import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * サービスエリアのフードコート（x=-5〜5, z=0〜14）。カウンター counter（奥）、
 * 呼出ベル pager（手前のテーブル）、テーブル席 tbl、案内 board、出口の自動ドア exit-door。
 * 人影 diner-1〜3 が席に座る、server がカウンターの中。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#b4aea0");
  const wall = b.mat("#dcd8cc");
  const ceil = b.mat("#eae6dc");
  b.room("court", [0, 0, 7], 10, 14, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 10, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#5a6a7a"), { locked: true, interactive: false });
  b.register("counter", b.box("counter", [6, 1.0, 0.8], [0, 0.5, 13], b.mat("#8a6a4a")));
  for (let i = 0; i < 3; i++) {
    b.box("tbl-" + i, [1.2, 0.75, 1.2], [-3 + i * 3, 0.38, 6 + (i % 2) * 2], b.mat("#e8e0d0"));
  }
  b.register("pager", b.box("pager", [0.2, 0.05, 0.2], [0, 0.78, 3.5], b.mat("#d82828"), { collide: false }));
  b.box("pager-table", [1.2, 0.75, 1.2], [0, 0.38, 3.5], b.mat("#e8e0d0"));
  b.sign("board", ["ただいまの呼出", "十一番"], [1.6, 0.6], [0, 2.4, 12.9], Math.PI, { bg: "#101010", fg: "#ffc83c", glow: 0.9 });
  b.sign("last", ["ラストオーダー終了", "営業は午前二時まで"], [1.2, 0.5], [-4.95, 1.6, 8], Math.PI / 2, { bg: "#f4f0d8", fg: "#222" });
  b.lamp("court", [-2, 2.8, 5], "#fff8e8", 0.5, 9, true);
  b.lamp("court", [2, 2.8, 9], "#fff8e8", 0.5, 9, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("diner-1", [-3, 0, 7.4], { ...fig, cloth: "#3a4a5a" }, false).rotation.y = Math.PI;
  b.figure("diner-2", [3, 0, 5.4], { ...fig, cloth: "#5a3a3a", longHair: true }, false).rotation.y = Math.PI / 2;
  b.figure("diner-3", [0, 0, 8.0], { ...fig, cloth: "#2a2a2a" }, false).rotation.y = Math.PI;
  b.figure("server", [0, 0, 13.8], { ...fig, cloth: "#e8e8e8", longHair: true }, false).rotation.y = Math.PI;
  return {};
};
