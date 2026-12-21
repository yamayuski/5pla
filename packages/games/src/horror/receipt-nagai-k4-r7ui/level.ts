import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 無人時間帯の小さなドラッグストア（x=-3〜3, z=0〜11）。レジ reji, レシート receipt, 防犯ミラー bomirror, 陳列棚 tana, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#d8d8c8");
  const wall = b.mat("#e8e8d8");
  const ceil = b.mat("#a8a898");
  b.room("rc", [0, 0, 5.5], 6, 11, 2.7, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.7, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0a0a08"), { locked: true, interactive: false });
  b.register("reji", b.box("reji", [1.4, 1.0, 0.7], [1.6, 0.5, 2.5], b.mat("#c0c0b0")));
  b.register("receipt", b.box("receipt", [0.08, 0.05, 1.0], [1.6, 0.9, 2.2], b.mat("#fafafa")));
  b.register("bomirror", b.box("bomirror", [0.6, 0.4, 0.05], [-2.0, 2.2, 9], b.mat("#a0b0c0")));
  b.register("tana", b.box("tana", [0.5, 1.6, 3.0], [-2.5, 0.8, 6], b.mat("#c8c8b8")));
  b.sign("rc-s", ["ドラッグストア", "夜間　レジ　一名体制"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#a0a090", fg: "#202018" });
  b.lamp("rc", [0, 2.5, 3.3], "#f8fff0", 0.09, 6, true);
  b.lamp("rc", [0, 2.5, 7.699999999999999], "#f8fff0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("rc-hito", [2.0, 0, 8.4], { ...fig, cloth: "#14140e", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("rc-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
