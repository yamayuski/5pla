import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 図書館のカウンターと書庫の入口（x=-3〜3, z=0〜12）。返却ポスト post, 貸出端末 tanmatsu, 書架 shoka, 閲覧机 etsuran, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a5a48");
  const wall = b.mat("#5a4a38");
  const ceil = b.mat("#7a6a58");
  b.room("to", [0, 0, 6.0], 6, 12, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060504"), { locked: true, interactive: false });
  b.register("post", b.box("post", [0.8, 1.0, 0.6], [-2.2, 0.5, 3.5], b.mat("#3a5a3a")));
  b.register("tanmatsu", b.box("tanmatsu", [0.5, 0.3, 0.4], [2.2, 0.95, 5], b.mat("#4a4a5a")));
  b.register("shoka", b.box("shoka", [0.4, 2.2, 2.4], [-2.7, 1.1, 8], b.mat("#5a3a20")));
  b.register("etsuran", b.box("etsuran", [1.4, 0.8, 0.8], [2.0, 0.4, 8.5], b.mat("#8a6a40")));
  b.sign("to-s", ["図書館", "返却ポスト　二十四時間"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#3a5a3a", fg: "#ffffff" });
  b.lamp("to", [0, 3.0, 3.5999999999999996], "#f0e0b0", 0.09, 6, true);
  b.lamp("to", [0, 3.0, 8.399999999999999], "#f0e0b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("shisho", [1.6, 0, 9.8], { ...fig, cloth: "#2a2a30", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("shisho2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
