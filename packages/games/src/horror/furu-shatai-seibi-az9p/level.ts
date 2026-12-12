import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 整備工場の作業場（x=-3〜3, z=0〜12）。リフト lift, 工具箱 kogu, 廃タイヤ tire, 事務所の窓 jimusho, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a5a58");
  const wall = b.mat("#3a3a38");
  const ceil = b.mat("#2a2a28");
  b.room("sb", [0, 0, 6.0], 7, 12, 4.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 7, 4.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040404"), { locked: true, interactive: false });
  b.register("lift", b.box("lift", [1.8, 0.3, 3.0], [-1.0, 2.0, 4.5], b.mat("#c0a020")));
  b.register("kogu", b.box("kogu", [0.8, 0.9, 0.5], [2.6, 0.45, 4], b.mat("#c02020")));
  b.register("tire", b.box("tire", [0.8, 0.3, 0.8], [-2.6, 0.15, 8], b.mat("#1a1a1a")));
  b.register("jimusho", b.box("jimusho", [1.6, 1.0, 0.1], [2.4, 1.5, 11.4], b.mat("#6a8a9a")));
  b.sign("sb-s", ["整備工場", "車検　預かり車両"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#6a6a40", fg: "#ffffff" });
  b.lamp("sb", [0, 3.8, 3.5999999999999996], "#e0e0b0", 0.09, 6, true);
  b.lamp("sb", [0, 3.8, 8.399999999999999], "#e0e0b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("seibishi", [1.6, 0, 9.6], { ...fig, cloth: "#3a3a50", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("seibishi2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
