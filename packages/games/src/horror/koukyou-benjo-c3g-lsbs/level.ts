import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 駅前の公衆トイレ（x=-2〜2, z=0〜9）。多目的トイレの扉 tobira, 手洗い場 arai, ハンドドライヤー dryer, 非常ボタン button, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a0aaa0");
  const wall = b.mat("#b0baB0");
  const ceil = b.mat("#505a50");
  b.room("bj", [0, 0, 4.5], 4, 9, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040504"), { locked: true, interactive: false });
  b.register("tobira", b.box("tobira", [1.2, 2.0, 0.1], [-1.5, 1.0, 2.5], b.mat("#e0e8e0")));
  b.register("arai", b.box("arai", [1.2, 0.9, 0.5], [1.5, 0.45, 4], b.mat("#c0c8c0")));
  b.register("dryer", b.box("dryer", [0.3, 0.4, 0.2], [1.8, 1.2, 6], b.mat("#d0d0d0")));
  b.register("button", b.box("button", [0.15, 0.15, 0.05], [-1.9, 1.0, 7], b.mat("#c02020")));
  b.sign("bj-s", ["多目的トイレ", "使用中　（内鍵　かかっています）"], [0.9, 0.45], [0, 2.3, 8.9], Math.PI, { bg: "#405040", fg: "#e0ffe8" });
  b.lamp("bj", [0, 2.4, 2.6999999999999997], "#e8fff0", 0.09, 6, true);
  b.lamp("bj", [0, 2.4, 6.3], "#e8fff0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("bj-hito", [0.0, 0, 7.8], { ...fig, cloth: "#060806", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("bj-hito2", [0, 0, 8.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
